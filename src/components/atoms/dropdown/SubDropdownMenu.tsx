import { caretRightIcon, checkIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';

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

    return (
        <div className="sub-dropdown-container" onMouseEnter={onOpen} onMouseLeave={onClose}>
            <div className={`sub-dropdown-trigger ${isAnySelected ? 'sub-dropdown-trigger-selected' : ''}`}>
                <div className="dropdown-menu-item-content">
                    <Icon icon={checkIcon} className={`dropdown-menu-check ${isAnySelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                    <span className="dropdown-menu-item-text-medium">{label}</span>
                </div>

                <Icon icon={caretRightIcon} className="sub-dropdown-caret" />
            </div>

            {isOpen && (
                <div className="sub-dropdown-panel">
                    {options.map((option) => {
                        const isSelected = currentValue === option;

                        return (
                            <button key={option} onClick={() => onSelect(option)} className={`sub-dropdown-item ${isSelected ? 'sub-dropdown-item-selected' : ''}`}>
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
