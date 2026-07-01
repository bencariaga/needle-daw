import { SubDropdownMenu } from '@/components/atoms/dropdown';
import { checkIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';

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

    const handleSelect = (value: string) => {
        onSelect(value);
        onClose();
    };

    return (
        <div className="dropdown-menu">
            {options.map((option) => {
                const isSelected = currentValue === option;

                return (
                    <button key={option} onClick={() => handleSelect(option)} className={`dropdown-menu-item ${isSelected ? 'dropdown-menu-item-selected' : ''}`}>
                        <div className="flex w-full items-center gap-1.5">
                            <Icon icon={checkIcon} className={`dropdown-menu-check h-3.5 w-3.5 shrink-0 transition-opacity duration-75 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                            <span className="text-[14px] leading-none font-semibold">{option}</span>
                        </div>
                    </button>
                );
            })}

            {type === 'snapping' && (
                <>
                    <div className="dropdown-menu-divider" />
                    {SUB_DROPDOWN_MENUS.map(([label, subOptions]) => (
                        <SubDropdownMenu key={label} label={label} options={subOptions} onSelect={handleSelect} currentValue={currentValue} />
                    ))}
                </>
            )}
        </div>
    );
}
