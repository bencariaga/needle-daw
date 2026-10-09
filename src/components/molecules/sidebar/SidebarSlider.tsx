import { minusIcon, plusIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';
import { useCallback, useEffect, useId, useRef } from 'react';

interface SidebarSliderProps {
    value: number;
    onChange: (value: number | ((prev: number) => number)) => void;
    min?: number;
    max?: number;
    step?: number;
    type?: 'volume' | 'panning';
}

export default function SidebarSlider({ value, onChange, min, max, step = 1, type = 'volume' }: SidebarSliderProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const inputId = useId();
    const isPanning = type === 'panning';
    const limit = isPanning ? 100 : 36;
    const actualMin = min ?? -limit;
    const actualMax = max ?? limit;

    const snapToCenter = (val: number): number => (Math.abs(val) <= 1 ? 0 : val);

    const handleStep = useCallback(
        (changeAmount: number, isWheel: boolean = false) => {
            onChange((prev) => {
                const newValue = Math.max(actualMin, Math.min(actualMax, prev + changeAmount));
                return isWheel ? newValue : snapToCenter(newValue);
            });
        },
        [onChange, actualMin, actualMax],
    );

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleWheel = (e: WheelEvent) => {
            if (e.deltaY === 0) return;
            e.preventDefault();
            handleStep(e.deltaY < 0 ? step : -step, true);
        };

        container.addEventListener('wheel', handleWheel, { passive: false });
        return () => container.removeEventListener('wheel', handleWheel);
    }, [handleStep, step]);

    const ticksCount = isPanning ? 201 : 73;
    const majorInterval = isPanning ? 100 : 36;
    const minorInterval = isPanning ? 20 : 6;

    const ticksArray = Array.from({ length: ticksCount }, (_, i) => {
        if (i === 0 || i === majorInterval || i === ticksCount - 1) return 'tick-h-major';
        if (i % minorInterval === 0) return 'tick-h-minor';
        return 'tick-h-none';
    });

    const getTitle = () => {
        if (!isPanning) return `Gain: ${value} dB`;
        if (value === 0) return 'Pan: Center';

        const fifty = 50;
        const half = value / 2;
        const left = fifty - half;
        const right = fifty + half;

        return `Pan: ${left}% Left, ${right}% Right`;
    };

    const headerButtons = [[-step, 'L', minusIcon] as const, [step, 'R', plusIcon] as const].map(([val, label, icon], index) => [val, isPanning ? label : <Icon key={index} icon={icon} />]) as [number, string | React.JSX.Element][];

    return (
        <div ref={containerRef}>
            <div className="track-slider-header">
                {headerButtons.map(([direction, label], index) => (
                    <button key={index} onClick={() => handleStep(direction)} className="track-slider-icon-btn">
                        {label}
                    </button>
                ))}
            </div>

            <div className="track-slider-track-container">
                <div className="track-slider-bar"></div>
                <div className="track-slider-center-indicator"></div>

                <div className="track-slider-ticks-wrapper">
                    {ticksArray.map((height, index) => (
                        <span key={index} className={`track-slider-tick ${height}`}></span>
                    ))}
                </div>

                <label htmlFor={inputId} className="sr-only">
                    {type === 'volume' ? 'Volume level' : 'Panning position'}
                </label>
                <input id={inputId} name={type} type="range" min={actualMin} max={actualMax} step={step} value={value} title={getTitle()} onChange={(e) => onChange(snapToCenter(parseFloat(e.target.value)))} className="track-slider-input" />
            </div>
        </div>
    );
}
