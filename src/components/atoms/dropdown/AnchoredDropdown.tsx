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
            const left = align === 'end' ? anchorRect.right - dropdownRect.width : anchorRect.left;
            const clampedLeft = Math.min(Math.max(edgePadding, left), Math.max(edgePadding, viewportWidth - dropdownRect.width - edgePadding));

            setPosition((previous) => {
                const next = {
                    left: clampedLeft,
                    top: openAbove ? anchorRect.top - height - gap : anchorRect.bottom + gap,
                    maxHeight: availableHeight,
                };
                return previous && previous.left === next.left && previous.top === next.top && previous.maxHeight === next.maxHeight ? previous : next;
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
            if (target instanceof Node && !anchor.contains(target) && !dropdown.contains(target)) onClose();
        };
        document.addEventListener('mousedown', handleOutsidePointerDown);

        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
            document.removeEventListener('mousedown', handleOutsidePointerDown);
            resizeObserver.disconnect();
        };
    }, [align, anchorRef, onClose]);

    const style: CSSProperties = {
        left: position?.left,
        top: position?.top,
        maxHeight: position?.maxHeight,
        visibility: position ? 'visible' : 'hidden',
    };

    return createPortal(
        <div ref={dropdownRef} className={`anchored-dropdown ${className}`} style={style}>
            {children}
        </div>,
        document.body,
    );
}
