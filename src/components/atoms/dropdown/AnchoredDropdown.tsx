import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';

interface AnchoredDropdownProps {
    anchorRef: RefObject<HTMLElement | null>;
    align?: 'start' | 'end';
    children: ReactNode;
    className: string;
    onClose: () => void;
}

interface DropdownPosition {
    left: number;
    top: number;
    maxHeight: number;
    minWidth: number;
}

export default function AnchoredDropdown({ anchorRef, align = 'start', children, className, onClose }: AnchoredDropdownProps) {
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState<DropdownPosition | null>(null);

    useLayoutEffect(() => {
        const anchor = anchorRef.current;
        const dropdown = dropdownRef.current;
        if (!anchor || !dropdown) return;

        const updatePosition = () => {
            const anchorRect = anchor.getBoundingClientRect();
            const dropdownRect = dropdown.getBoundingClientRect();
            const edgePadding = 8;
            const gap = 4;
            const spaceAbove = Math.max(0, anchorRect.top - gap - edgePadding);
            const spaceBelow = Math.max(0, window.innerHeight - anchorRect.bottom - gap - edgePadding);
            const openAbove = spaceAbove >= dropdownRect.height || (spaceBelow < dropdownRect.height && spaceAbove > spaceBelow);
            const availableHeight = openAbove ? spaceAbove : spaceBelow;
            const height = Math.min(dropdownRect.height, availableHeight);
            const viewportWidth = window.innerWidth;
            const computedMinWidth = Number.parseFloat(window.getComputedStyle(dropdown).minWidth) || 0;
            const minWidth = Math.min(Math.max(anchorRect.width, computedMinWidth), viewportWidth - edgePadding * 2);
            const menuWidth = Math.max(dropdownRect.width, minWidth);
            const left = align === 'end' ? anchorRect.right - menuWidth : anchorRect.left;
            const clampedLeft = Math.min(Math.max(edgePadding, left), Math.max(edgePadding, viewportWidth - menuWidth - edgePadding));

            setPosition((previous) => {
                const next = {
                    left: clampedLeft,
                    top: openAbove ? anchorRect.top - height - gap : anchorRect.bottom + gap,
                    maxHeight: availableHeight,
                    minWidth,
                };
                return previous && previous.left === next.left && previous.top === next.top && previous.maxHeight === next.maxHeight && previous.minWidth === next.minWidth ? previous : next;
            });
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);

        const resizeObserver = new ResizeObserver(updatePosition);
        resizeObserver.observe(anchor);
        resizeObserver.observe(dropdown);

        const handleOutsidePointerDown = (event: MouseEvent) => {
            const target = event.target;
            if (
                target instanceof Node
                && !anchor.contains(target)
                && !dropdown.contains(target)
                && !(target instanceof Element && target.closest('.sub-dropdown-panel'))
            ) {
                onClose();
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        document.addEventListener('mousedown', handleOutsidePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
            document.removeEventListener('mousedown', handleOutsidePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
            resizeObserver.disconnect();
        };
    }, [align, anchorRef, onClose]);

    const style: CSSProperties = {
        left: position?.left,
        top: position?.top,
        maxHeight: position?.maxHeight,
        minWidth: position?.minWidth,
        visibility: position ? 'visible' : 'hidden',
    };

    return createPortal(
        <div ref={dropdownRef} className={`anchored-dropdown ${className}`} style={style}>
            {children}
        </div>,
        document.body,
    );
}
