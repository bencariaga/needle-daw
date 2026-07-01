import { DropdownMenu } from '@/components/atoms/dropdown/';
import { caretDownIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

interface DropdownButtonProps {
    value: string;
    widthClass: string;
    type: 'time-signature' | 'pitch' | 'formant' | 'musical-scale' | 'snapping';
    onValueChange?: (newValue: string) => void;
}

export default function DropdownButton({ value, widthClass, type, onValueChange }: DropdownButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (newValue: string) => {
        setCurrentValue(newValue);
        onValueChange?.(newValue);
    };

    return (
        <div ref={containerRef} className="relative inline-block text-left">
            <button onClick={() => setIsOpen(!isOpen)} className={`dropdown-btn ${widthClass}`}>
                <span className="dropdown-btn-text">{currentValue}</span>
                <Icon icon={caretDownIcon} className="dropdown-btn-icon" />
            </button>

            {isOpen && <DropdownMenu type={type} currentValue={currentValue} onSelect={handleSelect} onClose={() => setIsOpen(false)} />}
        </div>
    );
}
