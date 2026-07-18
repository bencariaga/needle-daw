import { SubDropdownMenu } from '@/components/atoms/dropdown';
import { checkIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

interface DropdownMenuProps {
    type: 'time-signature' | 'pitch' | 'formant' | 'musical-scale' | 'snapping';
    currentValue: string;
    onSelect: (value: string) => void;
    onClose: () => void;
}

const OPTIONS_MAP: Record<string, string[]> = {
    'time-signature': ['64', '32', '16', '8', '4', '2', '1'],
    pitch: ['12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'],
    formant: ['12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'],
    'musical-scale': ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'],
    snapping: ['Bar', '1/2', '1/4', '1/8', '1/16', '1/32', '1/64', '1/128', '1/2 (triplets)', '1/4 (triplets)', '1/8 (triplets)', '1/16 (triplets)', '1/32 (triplets)', '1/64 (triplets)', '1/128 (triplets)'],
};

const SUB_DROPDOWN_MENUS: [string, string[]][] = [
    ['Seconds and Samples', ['Seconds', 'Deciseconds', 'Centiseconds', 'Milliseconds', 'Samples']],
    ['Video Frames', ['Film Frames (24 fps)', 'NTSC Frames (29.97 fps)', 'NTSC Frames (30 fps)', 'PAL Frames (25 fps)']],
    ['CD Frames', ['CDDA Frames (75 fps)']],
];

export default function DropdownMenu({ type, currentValue, onSelect, onClose }: DropdownMenuProps) {
    const options = OPTIONS_MAP[type] ?? [];
    const menuRef = useRef<HTMLDivElement | null>(null);
    const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);

    const handleSelect = (value: string) => {
        onSelect(value);
        onClose();
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) onClose();
        };

        const timer = setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 0);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    return (
        <div ref={menuRef} className="dropdown-menu">
            {options.map((option) => {
                const isSelected = currentValue === option;

                return (
                    <button key={option} onClick={() => handleSelect(option)} onMouseEnter={() => setActiveSubMenu(null)} className={`dropdown-menu-item ${isSelected ? 'dropdown-menu-item-selected' : ''}`}>
                        <div className="dropdown-menu-item-content">
                            <Icon icon={checkIcon} className={`dropdown-menu-check ${isSelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                            <span className="dropdown-menu-item-text">{option}</span>
                        </div>
                    </button>
                );
            })}

            {type === 'snapping' && (
                <>
                    <div className="dropdown-menu-divider" />
                    {SUB_DROPDOWN_MENUS.map(([label, subOptions]) => (
                        <SubDropdownMenu key={label} label={label} options={subOptions} onSelect={handleSelect} currentValue={currentValue} isOpen={activeSubMenu === label} onOpen={() => setActiveSubMenu(label)} onClose={() => setActiveSubMenu(null)} />
                    ))}
                </>
            )}
        </div>
    );
}
