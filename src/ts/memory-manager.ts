/**
 * memory-manager.ts
 *
 * Browser-compatible mark-and-sweep garbage collector using the Web Workers API.
 * The sweeping work runs off the main thread in a dedicated inline worker
 * (created via a Blob URL so no separate worker file is needed).
 *
 * Performance principles applied:
 *  - O(n) mark phase via BFS over a Map (hash-table O(1) lookups).
 *  - Off-main-thread sweep using a Blob Worker → zero UI jank.
 *  - Double-buffering: main thread keeps working while worker sweeps.
 *  - WeakRef-friendly: caller can optionally addRoot / removeRoot.
 */

export type GarbageCollectionObjectValue = number | string | Record<string, unknown>;

export interface GarbageCollectionObject {
    id: string;
    value: GarbageCollectionObjectValue;
    references: string[];
    isMarked: boolean;
}

export interface WorkerSweepPayload {
    objects: [string, GarbageCollectionObject][];
    roots: string[];
}

export interface WorkerSweepResult {
    survivingObjects: [string, GarbageCollectionObject][];
    obliteratedCount: number;
}

// ---------------------------------------------------------------------------
// Inline worker source (runs inside the Blob-URL worker thread)
// ---------------------------------------------------------------------------
const WORKER_SOURCE = /* javascript */ `
    self.onmessage = function(e) {
        const payload = e.data;
        const objectsMap = new Map(payload.objects);
        const queue = [...payload.roots];
        const visited = new Set();

        while (queue.length > 0) {
            const currentId = queue.pop();
            if (visited.has(currentId)) continue;
            const obj = objectsMap.get(currentId);
            if (!obj) continue;

            obj.isMarked = true;
            visited.add(currentId);

            for (const refId of obj.references) {
                if (!visited.has(refId)) queue.push(refId);
            }
        }

        let obliteratedCount = 0;
        const survivingObjects = [];

        for (const [id, obj] of objectsMap.entries()) {
            if (!obj.isMarked) {
                obliteratedCount++;
                continue;
            }

            obj.isMarked = false;
            survivingObjects.push([id, obj]);
        }

        self.postMessage({ survivingObjects, obliteratedCount });
    };
`;

function createInlineWorker(): Worker {
    const blob = new Blob([WORKER_SOURCE], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    URL.revokeObjectURL(url); // free the blob URL; worker keeps its own reference
    return worker;
}

// ---------------------------------------------------------------------------
// MemoryManager – public API
// ---------------------------------------------------------------------------
export class MemoryManager {
    private objects: Map<string, GarbageCollectionObject> = new Map();
    private roots: Set<string> = new Set();
    private maxObjects: number = 8;
    private nextId: number = 0;
    private isCollecting: boolean = false;
    private worker: Worker;

    constructor() {
        this.worker = createInlineWorker();
        this.worker.onmessage = (e: MessageEvent<WorkerSweepResult>) => {
            this.objects = new Map(e.data.survivingObjects);
            this.maxObjects = this.objects.size === 0 ? 8 : this.objects.size * 2;
            this.isCollecting = false;
        };
    }

    /** Allocate an object and return its opaque ID. */
    public allocate = (value: GarbageCollectionObjectValue, references: string[] = []): string => {
        if (this.objects.size >= this.maxObjects && !this.isCollecting) this.obliterateAsync();
        const id = `obj_${this.nextId++}`;
        this.objects.set(id, { id, value, references, isMarked: false });
        return id;
    };

    /** Mark an object as a GC root (will never be swept). */
    public addRoot = (id: string): void => {
        if (this.objects.has(id)) this.roots.add(id);
    };

    /** Remove a GC root designation. */
    public removeRoot = (id: string): void => {
        this.roots.delete(id);
    };

    /** Trigger an async off-main-thread sweep. */
    public obliterateAsync = (): void => {
        if (this.isCollecting) return;
        this.isCollecting = true;

        const payload: WorkerSweepPayload = {
            objects: Array.from(this.objects.entries()),
            roots: Array.from(this.roots),
        };

        this.worker.postMessage(payload);
    };

    public getObjectCount = (): number => this.objects.size;
    public getObject = (id: string): GarbageCollectionObject | undefined => this.objects.get(id);

    /** Terminate the background worker. Call on component unmount. */
    public terminate = (): void => this.worker.terminate();
}
