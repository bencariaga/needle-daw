import { caretRightIcon, checkIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';
import { useRef, useState } from 'react';

interface SubDropdownMenuProps {
    label: string;
    options: string[];
    onSelect: (value: string) => void;
    currentValue: string;
}

export default function SubDropdownMenu({ label, options, onSelect, currentValue }: SubDropdownMenuProps) {
    const isAnySelected = options.includes(currentValue);
    const [isOpen, setIsOpen] = useState(false);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const cancelClose = () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };

    const scheduleClose = () => {
        closeTimerRef.current = setTimeout(() => setIsOpen(false), 150);
    };

    return (
        <div
            className="sub-dropdown-container"
            onMouseEnter={() => { cancelClose(); setIsOpen(true); }}
            onMouseLeave={scheduleClose}
        >
            <div className={`sub-dropdown-trigger ${isAnySelected ? 'sub-dropdown-trigger-selected' : ''}`}>
                <div className="dropdown-menu-item-content">
                    <Icon icon={checkIcon} className={`dropdown-menu-check ${isAnySelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                    <span className="dropdown-menu-item-text-medium">{label}</span>
                </div>

                <Icon icon={caretRightIcon} className="sub-dropdown-caret" />
            </div>

            {isOpen && (
                <div
                    className="sub-dropdown-panel"
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                >
                    {options.map((option) => {
                        const isSelected = currentValue === option;

                        return (
                            <button key={option} onClick={() => { onSelect(option); setIsOpen(false); }} className={`sub-dropdown-item ${isSelected ? 'sub-dropdown-item-selected' : ''}`}>
                                <div className="dropdown-menu-item-content">
                                    <Icon icon={checkIcon} className={`dropdown-menu-check ${isSelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                                    <span className="dropdown-menu-item-text-medium">{option}</span>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

