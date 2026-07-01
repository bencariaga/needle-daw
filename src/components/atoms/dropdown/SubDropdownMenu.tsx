import { caretRightIcon, checkIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';

interface SubDropdownMenuProps {
    label: string;
    options: string[];
    onSelect: (value: string) => void;
    currentValue: string;
}

export default function SubDropdownMenu({ label, options, onSelect, currentValue }: SubDropdownMenuProps) {
    const isAnySelected = options.includes(currentValue);

    return (
        <div className="group/sub relative">
            <div className={`sub-dropdown-trigger ${isAnySelected ? 'font-semibold' : ''}`}>
                <div className="flex w-full items-center gap-1.5">
                    <Icon icon={checkIcon} className={`dropdown-menu-check h-3.5 w-3.5 shrink-0 transition-opacity duration-75 ${isAnySelected ? 'opacity-100' : 'opacity-0'}`} />
                    <span className="text-[14px] leading-none font-[500]">{label}</span>
                </div>

                <Icon icon={caretRightIcon} className="sub-dropdown-caret" />
            </div>

            <div className="sub-dropdown-panel">
                {options.map((option) => {
                    const isSelected = currentValue === option;

                    return (
                        <button key={option} onClick={() => onSelect(option)} className={`sub-dropdown-item ${isSelected ? 'bg-slate-50 font-semibold' : ''}`}>
                            <div className="flex w-full items-center gap-1.5">
                                <Icon icon={checkIcon} className={`dropdown-menu-check h-3.5 w-3.5 shrink-0 transition-opacity duration-75 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                                <span className="text-[14px] leading-none font-[500]">{option}</span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
