import { checkIcon, cogIcon } from '@/ts/icons';
import * as state from '@/ts/main-page/track-waveform/state';
import { STORAGE_KEYS, readStorage, writeStorage } from '@/ts/storage';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

// ─── Tick helpers ──────────────────────────────────────────────────────────

const getDecimalPlaces = (val: number) => {
    if (val >= 1) return 1;
    const str = val.toString();
    const dotIdx = str.indexOf('.');
    if (dotIdx === -1) return 1;
    if (!str.includes('e')) return str.length - dotIdx - 1;
    const parts = str.split('e-');
    if (!parts[1]) return 1;
    return parseInt(parts[1], 10);
};

const SECONDS_IN_HOUR = 3600;
const SECONDS_IN_MINUTE = 60;

const formatTickTime = (time: number, step: number) => {
    if (time < 0) return '0.0';

    const decimalPlaces = getDecimalPlaces(step);
    const floor = Math.floor;

    const hrs = floor(time / SECONDS_IN_HOUR);
    const mins = floor((time % SECONDS_IN_HOUR) / SECONDS_IN_MINUTE);
    const secs = floor(time % SECONDS_IN_MINUTE);

    if (step < 1 && time >= SECONDS_IN_MINUTE) {
        const subSecs = time % SECONDS_IN_MINUTE;
        const paddedLength = 2 + (decimalPlaces > 0 ? decimalPlaces + 1 : 0);
        return `${mins}:${subSecs.toFixed(decimalPlaces).padStart(paddedLength, '0')}`;
    }

    if (step < 1) return time.toFixed(decimalPlaces);

    const formatZeroPad = (value: number) => String(value).padStart(2, '0');

    if (time >= SECONDS_IN_HOUR) return `${hrs}:${formatZeroPad(mins)}:${formatZeroPad(secs)}`;
    if (time >= SECONDS_IN_MINUTE) return `${mins}:${formatZeroPad(secs)}`;

    return time.toFixed(1);
};

const calculateStep = (visibleDuration: number, niceSteps: number[]): number => {
    if (visibleDuration / niceSteps[0] > 15 && visibleDuration / niceSteps[niceSteps.length - 1] <= 15) {
        for (const step of niceSteps) if (visibleDuration / step <= 15) return step;
        return 1;
    }

    const exponent = Math.floor(Math.log10(visibleDuration / 10));
    const powerOf10 = Math.pow(10, exponent);
    const candidates = [powerOf10, 2 * powerOf10, 5 * powerOf10, 10 * powerOf10];

    for (const cand of candidates) if (visibleDuration / cand <= 15) return cand;
    if (visibleDuration / niceSteps[niceSteps.length - 1] > 15) return powerOf10 * 10;

    return 1;
};

// ─── Sub-tick ──────────────────────────────────────────────────────────────

interface SubTickProps {
    multiplier: number;
    tickDistance: number;
}

function SubTick({ multiplier, tickDistance }: SubTickProps) {
    const isCenter = multiplier === 0.5;
    return <div style={{ left: `${tickDistance * multiplier}px` }} className={`timeline-subtick ${isCenter ? 'timeline-subtick-center' : 'timeline-subtick-side'}`} />;
}

// ─── Timeline tick ─────────────────────────────────────────────────────────

interface TimelineTickProps {
    tick: number;
    duration: number;
    totalVirtualWidth: number;
    scrollOffset: number;
    step: number;
}

function TimelineTick({ tick, duration, totalVirtualWidth, scrollOffset, step }: TimelineTickProps) {
    const screenPixel = (tick / duration) * totalVirtualWidth - scrollOffset;
    const tickDistance = (step / duration) * totalVirtualWidth;
    const multipliers = tickDistance > 30 ? [0.25, 0.5, 0.75] : [];

    return (
        <div style={{ left: `${screenPixel}px` }} className="timeline-tick">
            <span className="timeline-tick-label">{formatTickTime(tick, step)}</span>
            <div className="timeline-tick-line" />

            {multipliers.map((multiplier) => (
                <SubTick key={multiplier} multiplier={multiplier} tickDistance={tickDistance} />
            ))}
        </div>
    );
}

// ─── Timeline options dropdown ─────────────────────────────────────────────

type TimeFormat = 'minutes-seconds' | 'beats-measures';

interface TimelineDropdownProps {
    onClose: () => void;
    timeFormat: TimeFormat;
    loopMakesSelection: boolean;
    enableLooping: boolean;
    scrollToPlayhead: boolean;
    continuousScrolling: boolean;
    onTimeFormatChange: (f: TimeFormat) => void;
    onToggleLoopMakesSelection: () => void;
    onToggleEnableLooping: () => void;
    onClearLoop: () => void;
    onSetLoopToSelection: () => void;
    onToggleScrollToPlayhead: () => void;
    onToggleContinuousScrolling: () => void;
}

interface RadioItemProps {
    label: string;
    value: TimeFormat;
    currentValue: TimeFormat;
    onSelect: (value: TimeFormat) => void;
}

function RadioItem({ label, value, currentValue, onSelect }: RadioItemProps) {
    const isSelected = currentValue === value;
    return (
        <button className="timeline-dropdown-item-radio" onClick={() => onSelect(value)}>
            <span className="timeline-dropdown-check inline-flex items-center justify-center">
                {isSelected && <span className="inline-block h-[7px] w-[7px] rounded-full bg-current" />}
            </span>
            {label}
        </button>
    );
}

interface CheckItemProps {
    label: string;
    checked: boolean;
    onClick: () => void;
}

function CheckItem({ label, checked, onClick }: CheckItemProps) {
    return (
        <button className="timeline-dropdown-item" onClick={onClick}>
            <Icon icon={checkIcon} className={`timeline-dropdown-check transition-opacity duration-75 ${checked ? 'opacity-100' : 'opacity-0'}`} />
            {label}
        </button>
    );
}

interface ActionItemProps {
    label: string;
    onClick: () => void;
}

function ActionItem({ label, onClick }: ActionItemProps) {
    return (
        <button className="timeline-dropdown-item" onClick={onClick}>
            <span className="timeline-dropdown-check" />
            {label}
        </button>
    );
}

function TimelineDropdown({ onClose, timeFormat, loopMakesSelection, enableLooping, scrollToPlayhead, continuousScrolling, onTimeFormatChange, onToggleLoopMakesSelection, onToggleEnableLooping, onClearLoop, onSetLoopToSelection, onToggleScrollToPlayhead, onToggleContinuousScrolling }: TimelineDropdownProps) {
    const handleRadioSelect = (value: TimeFormat) => {
        onTimeFormatChange(value);
        onClose();
    };

    const handleActionClick = (action: () => void) => {
        action();
        onClose();
    };

    return (
        <div className="timeline-options-dropdown absolute top-full left-0 z-20 mt-2">
            {/* Time format radio group */}
            <RadioItem label="Minutes and Seconds" value="minutes-seconds" currentValue={timeFormat} onSelect={handleRadioSelect} />
            <RadioItem label="Beats and Measures" value="beats-measures" currentValue={timeFormat} onSelect={handleRadioSelect} />

            <div className="timeline-dropdown-divider" />

            {/* Loop settings */}
            <CheckItem label="Setting a loop region also makes an audio selection" checked={loopMakesSelection} onClick={onToggleLoopMakesSelection} />
            <CheckItem label="Enable Looping" checked={enableLooping} onClick={onToggleEnableLooping} />
            <ActionItem label="Clear Loop" onClick={() => handleActionClick(onClearLoop)} />
            <ActionItem label="Set Loop To Selection" onClick={() => handleActionClick(onSetLoopToSelection)} />

            <div className="timeline-dropdown-divider" />

            {/* Scroll settings */}
            <CheckItem label="Scroll view to playhead" checked={scrollToPlayhead} onClick={onToggleScrollToPlayhead} />
            <CheckItem label="Continuous scrolling" checked={continuousScrolling} onClick={onToggleContinuousScrolling} />
        </div>
    );
}

// ─── Main component ────────────────────────────────────────────────────────

export default function TimelineToolbar() {
    const [, setTick] = useState(0);

    // Timeline options state — all persisted in localStorage
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [timeFormat, setTimeFormat] = useState<TimeFormat>(() => readStorage(STORAGE_KEYS.TIMELINE_TIME_FORMAT, 'minutes-seconds'));
    const [loopMakesSelection, setLoopMakesSelection] = useState(() => readStorage(STORAGE_KEYS.TIMELINE_LOOP_MAKES_SELECTION, true));
    const [enableLooping, setEnableLooping] = useState(() => readStorage(STORAGE_KEYS.TIMELINE_ENABLE_LOOPING, true));
    const [scrollToPlayhead, setScrollToPlayhead] = useState(() => readStorage(STORAGE_KEYS.TIMELINE_SCROLL_TO_PLAYHEAD, true));
    const [continuousScrolling, setContinuousScrolling] = useState(() => readStorage(STORAGE_KEYS.TIMELINE_CONTINUOUS_SCROLLING, true));

    // Persist each option to localStorage on change
    useEffect(() => writeStorage(STORAGE_KEYS.TIMELINE_TIME_FORMAT, timeFormat), [timeFormat]);
    useEffect(() => writeStorage(STORAGE_KEYS.TIMELINE_LOOP_MAKES_SELECTION, loopMakesSelection), [loopMakesSelection]);
    useEffect(() => writeStorage(STORAGE_KEYS.TIMELINE_ENABLE_LOOPING, enableLooping), [enableLooping]);
    useEffect(() => writeStorage(STORAGE_KEYS.TIMELINE_SCROLL_TO_PLAYHEAD, scrollToPlayhead), [scrollToPlayhead]);
    useEffect(() => writeStorage(STORAGE_KEYS.TIMELINE_CONTINUOUS_SCROLLING, continuousScrolling), [continuousScrolling]);

    // Click-outside to close dropdown
    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!isDropdownOpen) return;
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isDropdownOpen]);

    // Waveform tick listener
    useEffect(() => {
        const handler = () => setTick((t) => t + 1);
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    const handleCogClick = () => {
        setIsDropdownOpen((o) => !o);
    };

    const duration = state.audioBuffer?.duration || 15;
    const canvasWidth = state.canvasInstance?.width || window.innerWidth - 193;
    const zoomLevel = state.zoomLevel || 1.0;
    const scrollOffset = state.scrollOffset || 0;
    const totalVirtualWidth = canvasWidth * zoomLevel;
    const visibleDuration = duration / zoomLevel;

    const niceSteps = [0.00001, 0.00002, 0.00005, 0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1200, 1800, 3600, 7200, 14400, 28800];

    const step = calculateStep(visibleDuration, niceSteps);

    const tickStart = (scrollOffset / totalVirtualWidth) * duration;
    const tickEnd = tickStart + visibleDuration;

    const firstTick = Math.ceil(tickStart / step) * step;
    const lastTick = Math.floor(tickEnd / step) * step;

    const ticks: number[] = [];
    for (let tick = firstTick; tick <= lastTick + 0.0001; tick += step) ticks.push(tick);

    const dropdownProps = {
        onClose: () => setIsDropdownOpen(false),
        timeFormat,
        loopMakesSelection,
        enableLooping,
        scrollToPlayhead,
        continuousScrolling,
        onTimeFormatChange: setTimeFormat,
        onToggleLoopMakesSelection: () => setLoopMakesSelection((v) => !v),
        onToggleEnableLooping: () => {
            const next = !enableLooping;
            setEnableLooping(next);
            state.setIsLooping(next);
        },
        onClearLoop: () => {
            state.setSelectionStart(0);
            state.setSelectionEnd(0);
            window.dispatchEvent(new CustomEvent('waveform-update'));
        },
        onSetLoopToSelection: () => {
            if (state.selectionStart !== state.selectionEnd) {
                window.dispatchEvent(new CustomEvent('waveform-update'));
            }
        },
        onToggleScrollToPlayhead: () => setScrollToPlayhead((v) => !v),
        onToggleContinuousScrolling: () => setContinuousScrolling((v) => !v),
    };

    return (
        <div className="timeline-toolbar">
            <div ref={containerRef} className="relative flex">
                <button title="Timeline Options" className="timeline-options-btn" onClick={handleCogClick}>
                    <Icon icon={cogIcon} className="icon-base" />
                </button>

                {isDropdownOpen && <TimelineDropdown {...dropdownProps} />}
            </div>

            <div className="timeline-ticks-container-wrapper">
                {ticks.map((tick) => {
                    const tickProps = { tick, duration, totalVirtualWidth, scrollOffset, step };
                    return <TimelineTick key={tick} {...tickProps} />;
                })}
            </div>
        </div>
    );
}
