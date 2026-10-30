import { caretRightIcon, checkIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';

interface SubDropdownMenuProps {
    label: string;
    options: string[];
    onSelect: (value: string) => void;
    currentValue: string;
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

export default function SubDropdownMenu({ label, options, onSelect, currentValue, isOpen, onOpen, onClose }: SubDropdownMenuProps) {
    const isAnySelected = options.includes(currentValue);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const focusOnOpenRef = useRef(false);
    const [panelPosition, setPanelPosition] = useState<{ left: number; top: number } | null>(null);
    const closeTimerRef = useRef<number | null>(null);

    const cancelClose = () => {
        if (closeTimerRef.current !== null) {
            window.clearTimeout(closeTimerRef.current);
            closeTimerRef.current = null;
        }
    };

    const scheduleClose = () => {
        cancelClose();
        closeTimerRef.current = window.setTimeout(() => {
            closeTimerRef.current = null;
            onClose();
        }, 120);
    };

    const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
        if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'ArrowDown' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        cancelClose();
        if (isOpen && panelPosition) {
            panelRef.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
            return;
        }
        focusOnOpenRef.current = true;
        onOpen();
    };

    const handlePanelKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (!panelRef.current) return;
        const options = Array.from(panelRef.current.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'));
        if (options.length === 0) return;
        const currentIndex = options.indexOf(document.activeElement as HTMLButtonElement);
        let nextIndex: number | null = null;

        switch (event.key) {
            case 'ArrowDown':
                nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % options.length;
                break;
            case 'ArrowUp':
                nextIndex = currentIndex < 0 ? options.length - 1 : (currentIndex - 1 + options.length) % options.length;
                break;
            case 'ArrowLeft':
                event.preventDefault();
                event.stopPropagation();
                cancelClose();
                onClose();
                triggerRef.current?.focus();
                return;
            case 'Home':
                nextIndex = 0;
                break;
            case 'End':
                nextIndex = options.length - 1;
                break;
            case 'Escape':
                event.preventDefault();
                event.stopPropagation();
                cancelClose();
                onClose();
                triggerRef.current?.focus();
                return;
            default:
                return;
        }

        event.preventDefault();
        options[nextIndex]?.focus();
    };

    useEffect(() => () => cancelClose(), []);

    useLayoutEffect(() => {
        if (!isOpen) {
            focusOnOpenRef.current = false;
            return;
        }
        if (!panelPosition || !focusOnOpenRef.current) return;

        focusOnOpenRef.current = false;
        panelRef.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
    }, [isOpen, panelPosition]);

    useLayoutEffect(() => {
        const trigger = triggerRef.current;
        const panel = panelRef.current;
        if (!isOpen || !trigger || !panel) return;

        const updatePosition = () => {
            const triggerRect = trigger.getBoundingClientRect();
            const panelRect = panel.getBoundingClientRect();
            const edgePadding = 8;
            const spaceRight = window.innerWidth - triggerRect.right;
            const spaceLeft = triggerRect.left;
            const openRight = spaceRight >= panelRect.width || spaceRight >= spaceLeft;
            const left = openRight
                ? Math.min(triggerRect.right, window.innerWidth - panelRect.width - edgePadding)
                : Math.max(edgePadding, triggerRect.left - panelRect.width);
            const top = Math.min(Math.max(edgePadding, triggerRect.top), Math.max(edgePadding, window.innerHeight - panelRect.height - edgePadding));

            setPanelPosition((previous) => (previous?.left === left && previous.top === top ? previous : { left, top }));
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);

        const resizeObserver = new ResizeObserver(updatePosition);
        resizeObserver.observe(trigger);
        resizeObserver.observe(panel);

        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
            resizeObserver.disconnect();
        };
    }, [isOpen]);

    const panelStyle: CSSProperties = {
        left: panelPosition?.left,
        top: panelPosition?.top,
        visibility: panelPosition ? 'visible' : 'hidden',
    };

    return (
        <div className="sub-dropdown-container">
            <button
                type="button"
                ref={triggerRef}
                className={`sub-dropdown-trigger ${isAnySelected ? 'sub-dropdown-trigger-selected' : ''}`}
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => {
                    cancelClose();
                    onOpen();
                }}
                onKeyDown={handleTriggerKeyDown}
                onMouseEnter={() => {
                    cancelClose();
                    onOpen();
                }}
                onMouseLeave={scheduleClose}
            >
                <div className="dropdown-menu-item-content">
                    <Icon icon={checkIcon} className={`dropdown-menu-check ${isAnySelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                    <span className="dropdown-menu-item-text-medium">{label}</span>
                </div>

                <Icon icon={caretRightIcon} className="sub-dropdown-caret" />
            </button>

            {isOpen && createPortal(
                <div
                    ref={panelRef}
                    className="sub-dropdown-panel"
                    style={panelStyle}
                    role="menu"
                    aria-label={label}
                    onKeyDown={handlePanelKeyDown}
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                >
                    {options.map((option) => {
                        const isSelected = currentValue === option;

                        return (
                            <button
                                key={option}
                                type="button"
                                role="menuitemradio"
                                aria-checked={isSelected}
                                onClick={() => onSelect(option)}
                                className={`sub-dropdown-item ${isSelected ? 'sub-dropdown-item-selected' : ''}`}
                            >
                                <div className="dropdown-menu-item-content">
                                    <Icon icon={checkIcon} className={`dropdown-menu-check ${isSelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                                    <span className="dropdown-menu-item-text-medium">{option}</span>
                                </div>
                            </button>
                        );
                    })}
                </div>,
                document.body,
            )}
        </div>
    );
}
