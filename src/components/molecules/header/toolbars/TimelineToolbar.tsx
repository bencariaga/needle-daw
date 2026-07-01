import { cogIcon } from '@/ts/icons';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon } from '@iconify/react/offline';
import { useEffect, useState } from 'react';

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

interface SubTickProps {
    multiplier: number;
    tickDistance: number;
}

function SubTick({ multiplier, tickDistance }: SubTickProps) {
    const isCenter = multiplier === 0.5;
    return <div style={{ left: `${tickDistance * multiplier}px` }} className={`timeline-subtick ${isCenter ? 'timeline-subtick-center' : 'timeline-subtick-side'}`} />;
}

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

export default function TimelineToolbar() {
    const [, setTick] = useState(0);

    useEffect(() => {
        const handler = () => setTick((tick) => tick + 1);
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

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

    return (
        <div className="timeline-toolbar">
            <button title="Timeline Options" className="timeline-options-btn">
                <Icon icon={cogIcon} className="icon-base" />
            </button>

            <div className="timeline-ticks-container-wrapper">
                {ticks.map((tick) => {
                    const tickProps = { tick, duration, totalVirtualWidth, scrollOffset, step };
                    return <TimelineTick key={tick} {...tickProps} />;
                })}
            </div>
        </div>
    );
}
