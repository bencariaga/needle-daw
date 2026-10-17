export interface SelectionDragHandlers {
    onStart: (event: MouseEvent) => boolean;
    onMove: (event: MouseEvent, hasMoved: boolean) => void;
    onFinish: (event: MouseEvent, hasMoved: boolean) => void;
    onLeave: (event: MouseEvent) => void;
}

export interface SelectionDragBinding {
    readonly isSelecting: boolean;
    dispose: () => void;
}

export function bindSelectionDragEvents(
    container: EventTarget,
    windowTarget: EventTarget,
    handlers: SelectionDragHandlers,
): SelectionDragBinding {
    let selecting = false;
    let startX = 0;
    let hasMoved = false;

    const handleMouseDown = (event: Event) => {
        const mouseEvent = event as MouseEvent;
        if (selecting || !handlers.onStart(mouseEvent)) return;
        selecting = true;
        startX = mouseEvent.clientX;
        hasMoved = false;
    };

    const handleMouseMove = (event: Event) => {
        if (!selecting) return;
        const mouseEvent = event as MouseEvent;
        if (Math.abs(mouseEvent.clientX - startX) > 3) hasMoved = true;
        handlers.onMove(mouseEvent, hasMoved);
    };

    const handleMouseUp = (event: Event) => {
        if (!selecting) return;
        selecting = false;
        handlers.onFinish(event as MouseEvent, hasMoved);
    };

    const handleMouseLeave = (event: Event) => handlers.onLeave(event as MouseEvent);

    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseleave', handleMouseLeave);
    windowTarget.addEventListener('mousemove', handleMouseMove);
    windowTarget.addEventListener('mouseup', handleMouseUp);

    return {
        get isSelecting() {
            return selecting;
        },
        dispose() {
            container.removeEventListener('mousedown', handleMouseDown);
            container.removeEventListener('mouseleave', handleMouseLeave);
            windowTarget.removeEventListener('mousemove', handleMouseMove);
            windowTarget.removeEventListener('mouseup', handleMouseUp);
        },
    };
}
