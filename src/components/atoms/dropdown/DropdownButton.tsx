import { DropdownMenu } from '@/components/atoms/dropdown/';
import { caretDownIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';
import { useCallback, useRef, useState } from 'react';

interface DropdownButtonProps {
    value: string;
    widthClass: string;
    type: 'time-signature' | 'pitch' | 'formant' | 'musical-scale' | 'snapping';
    onValueChange?: (newValue: string) => void;
}

export default function DropdownButton({ value, widthClass, type, onValueChange }: DropdownButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);
    const anchorRef = useRef<HTMLButtonElement>(null);
    const closeMenu = useCallback(() => setIsOpen(false), []);

    const handleSelect = (newValue: string) => {
        setCurrentValue(newValue);
        onValueChange?.(newValue);
    };

    return (
        <div className="relative inline-block text-left">
            <button ref={anchorRef} onClick={() => setIsOpen(!isOpen)} className={`dropdown-btn ${widthClass}`}>
                <span className="dropdown-btn-text">{currentValue}</span>
                <Icon icon={caretDownIcon} className="dropdown-btn-icon" />
            </button>

            {isOpen && <DropdownMenu anchorRef={anchorRef} type={type} currentValue={currentValue} onSelect={handleSelect} onClose={closeMenu} />}
        </div>
    );
}
