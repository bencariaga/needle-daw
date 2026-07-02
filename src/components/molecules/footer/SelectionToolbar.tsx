import { TimeDisplay } from '@/components/atoms';
import { checkIcon, cogIcon } from '@/ts/icons';
import { getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

const TIME_FORMATS = ['seconds', 'seconds + milliseconds', 'hh:mm:ss', 'dd:hh:mm:ss', 'hh:mm:ss + hundredths', 'hh:mm:ss + milliseconds', 'hh:mm:ss + samples', 'samples', 'hh:mm:ss + film frames (24 fps)', 'film frames (24 fps)', 'hh:mm:ss + NTSC drop frames', 'hh:mm:ss + NTSC non-drop frames', 'NTSC frames', 'hh:mm:ss + PAL frames (25 fps)', 'PAL frames (25 fps)', 'hh:mm:ss + CDDA frames (75 fps)', 'CDDA frames (75 fps)', 'bar:beat', 'bar:beat:tick'] as const;

type TimeFormat = (typeof TIME_FORMATS)[number];
type SelectionMode = 'StartEnd' | 'StartLength' | 'LengthEnd' | 'LengthCenter';
type SelectionModeTuple = [value: SelectionMode, label: string];

const SELECTION_MODES: SelectionModeTuple[] = [
    ['StartEnd', 'Start and End of Selection'],
    ['StartLength', 'Start and Length of Selection'],
    ['LengthEnd', 'Length and End of Selection'],
    ['LengthCenter', 'Length and Center of Selection'],
];

function formatTimeToCells(time: number, format: TimeFormat, sampleRate = 44100, bpm = 120): [string, string][] {
    const pad = (n: number, width = 2) => Math.floor(n).toString().padStart(width, '0');

    const d = Math.floor(time / 86400);
    const h = Math.floor((time % 86400) / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = Math.floor(time % 60);

    const fraction = time % 1;
    const beats = time * (bpm / 60);
    const bar = Math.floor(beats / 4) + 1;
    const beat = Math.floor(beats % 4) + 1;

    const hour = Math.floor(time / 3600);
    const centisecond = Math.floor(time * 100) % 100;
    const millisecond = Math.floor(time * 1000) % 1000;
    const tick = Math.floor((beats % 1) * 480);
    const frame24 = Math.floor(time * 24);
    const frameNTD = Math.floor(time * 30);
    const frameNTC = Math.floor(time * 29.97);
    const framePAL = Math.floor(time * 25);
    const frameCDDA = Math.floor(time * 75);

    switch (format) {
        case 'seconds':
            return [[time.toFixed(3), 's']];

        case 'seconds + milliseconds':
            return [
                [Math.floor(time).toString(), 's'],
                [pad(Math.round(fraction * 1000), 3), 'ms'],
            ];

        case 'hh:mm:ss':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
            ];

        case 'dd:hh:mm:ss':
            return [
                [pad(d), 'd'],
                [pad(h), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
            ];

        case 'hh:mm:ss + hundredths':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(centisecond), 'cs'],
            ];

        case 'hh:mm:ss + milliseconds':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(millisecond), 'ms'],
            ];

        case 'hh:mm:ss + samples':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(Math.round(fraction * sampleRate), 5), 'samples'],
            ];

        case 'samples':
            return [[Math.round(time * sampleRate).toString(), 'samples']];

        case 'bar:beat':
            return [
                [bar.toString(), 'bar'],
                [beat.toString(), 'beat'],
            ];

        case 'bar:beat:tick':
            return [
                [bar.toString(), 'bar'],
                [beat.toString(), 'beat'],
                [pad(tick), 'tick'],
            ];

        case 'hh:mm:ss + film frames (24 fps)':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(frame24), 'frames'],
            ];

        case 'film frames (24 fps)':
            return [[Math.round(time * 24).toString(), 'frames']];

        case 'hh:mm:ss + NTSC drop frames':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(frameNTC), 'frames'],
            ];

        case 'hh:mm:ss + NTSC non-drop frames':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(frameNTD), 'frames'],
            ];

        case 'NTSC frames':
            return [[frameNTD.toString(), 'frames']];

        case 'hh:mm:ss + PAL frames (25 fps)':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(framePAL), 'frames'],
            ];

        case 'PAL frames (25 fps)':
            return [[framePAL.toString(), 'frames']];

        case 'hh:mm:ss + CDDA frames (75 fps)':
            return [
                [pad(hour), 'h'],
                [pad(m), 'm'],
                [pad(s), 's'],
                [pad(frameCDDA), 'frames'],
            ];

        case 'CDDA frames (75 fps)':
            return [[frameCDDA.toString(), 'frames']];

        default:
            return [[time.toFixed(3), 's']];
    }
}

export default function SelectionToolbar() {
    const [format, setFormat] = useState<TimeFormat>('hh:mm:ss + milliseconds');
    const [selectionMode, setSelectionMode] = useState<SelectionMode>('StartEnd');
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [, setTick] = useState(0);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsOpen(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const handler = () => setTick((t) => t + 1);
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    const sampleRate = state.audioBuffer?.sampleRate ?? 44100;
    const playheadTime = getCurrentTime();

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

    const playheadCells = formatTimeToCells(playheadTime, format, sampleRate);
    const cells1 = formatTimeToCells(val1, format, sampleRate);
    const cells2 = formatTimeToCells(val2, format, sampleRate);

    const selectionRows = [
        { label: label1, cells: cells1 },
        { label: label2, cells: cells2 },
    ];

    const renderMenuItem = (value: any, label: string, currentValue: any, onSelect: (val: any) => void) => {
        const isSelected = value === currentValue;

        const handleSelect = (e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            onSelect(value);
            setIsOpen(false);
        };

        return (
            <button key={value} onClick={handleSelect} className={`dropdown-menu-item ${isSelected ? 'dropdown-menu-item-selected' : ''}`}>
                <div className="flex w-full items-center gap-1.5">
                    <Icon icon={checkIcon} className={`dropdown-menu-check h-3.5 w-3.5 shrink-0 transition-opacity duration-75 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
                    <span className="text-[14px] leading-none font-semibold">{label}</span>
                </div>
            </button>
        );
    };

    return (
        <div className="selection-toolbar">
            <div ref={dropdownRef} className="time-format-dropdown-wrapper self-end">
                {isOpen && (
                    <div className="dropdown-menu !right-auto !-mb-1 !max-h-[37rem] !min-w-[calc(100%+290px)] scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200 overflow-y-scroll">
                        <div className="dropdown-menu-header">Selection Mode</div>
                        {SELECTION_MODES.map(([value, label]) => renderMenuItem(value, label, selectionMode, setSelectionMode))}
                        <div className="dropdown-menu-divider" />
                        <div className="dropdown-menu-header">Time Format</div>
                        {TIME_FORMATS.map((f) => renderMenuItem(f, f, format, setFormat))}
                    </div>
                )}
            </div>

            <div className="selection-col">
                <span className="selection-label">Selection Position</span>
                <TimeDisplay cells={playheadCells} />
            </div>

            <button title="Selection Setup" onClick={() => setIsOpen((prev) => !prev)} className="selection-gear-btn">
                <Icon icon={cogIcon} className="icon-lg" />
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
