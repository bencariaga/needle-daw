export class SelectionDragLifecycle {
    private selecting = false;

    get isSelecting(): boolean {
        return this.selecting;
    }

    start(): void {
        this.selecting = true;
    }

    move(onMove: () => void): boolean {
        if (!this.selecting) return false;
        onMove();
        return true;
    }

    pointerLeave(): void {
        // Window-level mouse events continue the drag until mouse-up.
    }

    finish(): boolean {
        const wasSelecting = this.selecting;
        this.selecting = false;
        return wasSelecting;
    }
}
