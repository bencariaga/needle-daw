import { TimeDisplay } from '@/components/atoms';
import { AnchoredDropdown } from '@/components/atoms/dropdown';
import SubDropdownMenu from '@/components/atoms/dropdown/SubDropdownMenu';
import { checkIcon, cogIcon } from '@/ts/icons';
import { getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations';
import * as state from '@/ts/main-page/track-waveform/state';
import { getProject } from '@/ts/project';
import { isSelectionTimeFormat, formatTimeToCells, type SelectionTimeFormat } from '@/ts/main-page/footer/selection-time-format';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/ts/storage';
import { Icon } from '@iconify/react/offline';
import { useCallback, useEffect, useRef, useState } from 'react';

type SelectionMode = 'StartEnd' | 'StartLength' | 'LengthEnd' | 'LengthCenter';
type SelectionModeTuple = [value: SelectionMode, label: string];

const DEFAULT_TIME_FORMAT: SelectionTimeFormat = 'hh:mm:ss + milliseconds';

const BASIC_TIME_FORMATS: SelectionTimeFormat[] = [
    'seconds',
    'seconds + milliseconds',
    'hh:mm:ss',
    'dd:hh:mm:ss',
    'hh:mm:ss + hundredths',
    'hh:mm:ss + milliseconds',
    'hh:mm:ss + samples',
    'samples',
    'bar:beat',
    'bar:beat:tick',
];

const FRAME_TIME_FORMATS: { label: string; options: SelectionTimeFormat[] }[] = [
    { label: 'Film Frames (24 fps)', options: ['hh:mm:ss + film frames (24 fps)', 'film frames (24 fps)'] },
    { label: 'NTSC Frames (29.97 fps)', options: ['hh:mm:ss + NTSC drop frames', 'NTSC frames (29.97 fps)'] },
    { label: 'NTSC Frames (30 fps)', options: ['hh:mm:ss + NTSC non-drop frames', 'NTSC frames (30 fps)'] },
    { label: 'PAL Frames (25 fps)', options: ['hh:mm:ss + PAL frames (25 fps)', 'PAL frames (25 fps)'] },
    { label: 'CD Frames (75 fps)', options: ['hh:mm:ss + CDDA frames (75 fps)', 'CDDA frames (75 fps)'] },
];

const SELECTION_MODES: SelectionModeTuple[] = [
    ['StartEnd', 'Start and End of Selection'],
    ['StartLength', 'Start and Length of Selection'],
    ['LengthEnd', 'Length and End of Selection'],
    ['LengthCenter', 'Length and Center of Selection'],
];

export default function SelectionToolbar() {
    const [format, setFormat] = useState<SelectionTimeFormat>(() => {
        const savedFormat = readStorage<unknown>(STORAGE_KEYS.SELECTION_TIME_FORMAT, DEFAULT_TIME_FORMAT);
        return isSelectionTimeFormat(savedFormat) ? savedFormat : DEFAULT_TIME_FORMAT;
    });
    const [selectionMode, setSelectionMode] = useState<SelectionMode>('StartEnd');
    const [isOpen, setIsOpen] = useState(false);
    const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
    const dropdownAnchorRef = useRef<HTMLButtonElement>(null);
    const [, setTick] = useState(0);
    const closeMenu = useCallback(() => {
        setIsOpen(false);
        setActiveSubMenu(null);
    }, []);

    useEffect(() => {
        const handler = () => setTick((t) => t + 1);
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    useEffect(() => {
        const handleProjectActivated = () => {
            const savedFormat = readStorage<unknown>(STORAGE_KEYS.SELECTION_TIME_FORMAT, DEFAULT_TIME_FORMAT);
            setFormat(isSelectionTimeFormat(savedFormat) ? savedFormat : DEFAULT_TIME_FORMAT);
            closeMenu();
        };
        window.addEventListener('project-activated', handleProjectActivated);
        return () => window.removeEventListener('project-activated', handleProjectActivated);
    }, [closeMenu]);

    const sampleRate = state.audioBuffer?.sampleRate ?? 44100;
    const playheadTime = getCurrentTime();
    const project = getProject();
    const [timeSignatureNumerator, timeSignatureDenominator] = project.timeSignature;

    const getSelectionValues = () => {
        const start = state.selectionStart;
        const end = state.selectionEnd;
        const length = Math.max(0, end - start);
        const center = (start + end) / 2;

        switch (selectionMode) {
            case 'StartEnd':
                return { val1: start, val2: end, label1: 'Start', label2: 'End' };
            case 'StartLength':
                return { val1: start, val2: length, label1: 'Start', label2: 'Length' };
            case 'LengthEnd':
                return { val1: length, val2: end, label1: 'Length', label2: 'End' };
            case 'LengthCenter':
                return { val1: length, val2: center, label1: 'Length', label2: 'Center' };
        }
    };

    const { val1, val2, label1, label2 } = getSelectionValues();

    const formatCells = (time: number) => formatTimeToCells(time, format, sampleRate, project.tempo, timeSignatureNumerator, timeSignatureDenominator);
    const playheadCells = formatCells(playheadTime);
    const cells1 = formatCells(val1);
    const cells2 = formatCells(val2);

    const handleFormatChange = (nextFormat: SelectionTimeFormat) => {
        setFormat(nextFormat);
        writeStorage(STORAGE_KEYS.SELECTION_TIME_FORMAT, nextFormat);
    };

    const selectionRows = [
        { label: label1, cells: cells1 },
        { label: label2, cells: cells2 },
    ];

    const renderMenuItem = <T extends string>(value: T, label: string, currentValue: T, onSelect: (val: T) => void) => {
        const isSelected = value === currentValue;

        const handleSelect = (e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            onSelect(value);
            closeMenu();
        };

        return (
            <button key={value} role="menuitemradio" aria-checked={isSelected} onClick={handleSelect} className={`dropdown-menu-item ${isSelected ? 'dropdown-menu-item-selected' : ''}`}>
                <div className="dropdown-menu-item-content">
                    <Icon icon={checkIcon} className={`dropdown-menu-check ${isSelected ? 'dropdown-menu-check-visible' : 'dropdown-menu-check-hidden'}`} />
                    <span className="dropdown-menu-item-text">{label}</span>
                </div>
            </button>
        );
    };

    return (
        <div className="selection-toolbar">
            {isOpen && (
                <AnchoredDropdown anchorRef={dropdownAnchorRef} align="end" className="selection-toolbar-dropdown" onClose={closeMenu}>
                    <div role="menu" aria-label="Selection setup">
                        <div className="dropdown-menu-header">Selection Mode</div>
                        {SELECTION_MODES.map(([value, label]) => renderMenuItem<SelectionMode>(value, label, selectionMode, setSelectionMode))}
                        <div className="dropdown-menu-divider" />
                        <div className="dropdown-menu-header">Time Format</div>
                        <div className="dropdown-menu-header">Time and Samples</div>
                        {BASIC_TIME_FORMATS.slice(0, 8).map((value) => renderMenuItem<SelectionTimeFormat>(value, value, format, handleFormatChange))}
                        <div className="dropdown-menu-header">Frame Formats</div>
                        {FRAME_TIME_FORMATS.map(({ label, options }) => (
                            <SubDropdownMenu
                                key={label}
                                label={label}
                                options={options}
                                currentValue={format}
                                isOpen={activeSubMenu === label}
                                onOpen={() => setActiveSubMenu(label)}
                                onClose={() => setActiveSubMenu((current) => (current === label ? null : current))}
                                onSelect={(value) => {
                                    if (isSelectionTimeFormat(value)) handleFormatChange(value);
                                    closeMenu();
                                }}
                            />
                        ))}
                        <div className="dropdown-menu-header">Musical Time</div>
                        {BASIC_TIME_FORMATS.slice(8).map((value) => renderMenuItem<SelectionTimeFormat>(value, value, format, handleFormatChange))}
                    </div>
                </AnchoredDropdown>
            )}

            <div className="selection-col">
                <span className="selection-label">Selection Position</span>
                <TimeDisplay cells={playheadCells} />
            </div>

            <button
                ref={dropdownAnchorRef}
                type="button"
                title="Selection Setup"
                aria-label="Selection Setup"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                className="selection-gear-btn"
            >
                <Icon icon={cogIcon} className="icon-base" />
            </button>

            <div className="selection-grid">
                {selectionRows.map((row, rowIndex) => (
                    <div key={rowIndex} className="contents">
                        <span className="selection-sublabel">{row.label}</span>
                        <TimeDisplay cells={row.cells} />
                    </div>
                ))}
            </div>
        </div>
    );
}
