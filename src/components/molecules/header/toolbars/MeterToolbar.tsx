import { microphoneIcon, microphoneOffIcon, volumeHighIcon, volumeOffIcon } from '@/ts/icons';
import { meterManager } from '@/ts/main-page/header/meter-toolbar';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useEffect, useId, useRef, useState, type Dispatch, type RefObject, type SetStateAction } from 'react';

interface UseMeterProps {
    isActive: boolean;
    meterFillsRef: RefObject<(HTMLDivElement | null)[]>;
    meterPeaksRef: RefObject<(HTMLDivElement | null)[]>;
    isPlayback?: boolean;
    startMeter: (callback: (levels: { rms: number; peakHold: number }) => void) => void;
    stopMeter: () => void;
}

function useMeter({ isActive, meterFillsRef, meterPeaksRef, isPlayback = false, startMeter, stopMeter }: UseMeterProps) {
    useEffect(() => {
        const fills = isPlayback ? [meterFillsRef.current?.[2], meterFillsRef.current?.[3]] : meterFillsRef.current || [];
        const peaks = isPlayback ? [meterPeaksRef.current?.[2], meterPeaksRef.current?.[3]] : meterPeaksRef.current || [];

        if (!isActive) {
            stopMeter();
            fills.forEach((fill) => fill && (fill.style.left = '0%'));
            peaks.forEach((peak) => peak && (peak.style.left = '0%'));
            return;
        }

        startMeter((levels) => {
            fills.forEach((fill) => fill && (fill.style.left = `${levels.rms * 100}%`));
            peaks.forEach((peak) => peak && (peak.style.left = `${levels.peakHold * 100}%`));
        });

        return () => stopMeter();
    }, [isActive, meterFillsRef, meterPeaksRef, isPlayback, startMeter, stopMeter]);
}

export default function MeterToolbar() {
    const [isRecordingOn, setIsRecordingOn] = useState(false);
    const [isPlaybackOn, setIsPlaybackOn] = useState(false);
    const [inputVolume, setInputVolume] = useState(state.inputVolumeDb);
    const [outputVolume, setOutputVolume] = useState(state.outputVolumeDb);

    const baseId = useId();

    const meterFillsRef = useRef<(HTMLDivElement | null)[]>([]);
    const meterPeaksRef = useRef<(HTMLDivElement | null)[]>([]);

    useMeter({ isActive: isRecordingOn, meterFillsRef, meterPeaksRef, startMeter: meterManager.startInput.bind(meterManager), stopMeter: meterManager.stopInput.bind(meterManager) });
    useMeter({ isActive: isPlaybackOn, meterFillsRef, meterPeaksRef, isPlayback: true, startMeter: meterManager.startOutput.bind(meterManager), stopMeter: meterManager.stopOutput.bind(meterManager) });

    const createMeter = (isOn: boolean, toggleFn: Dispatch<SetStateAction<boolean>>, iconOn: IconifyIcon, iconOff: IconifyIcon, textOn: string, textOff: string) => ({ isOn, toggle: () => toggleFn(!isOn), iconOn, iconOff, title: isOn ? textOn : textOff });
    const meters = [createMeter(isRecordingOn, setIsRecordingOn, microphoneIcon, microphoneOffIcon, 'Turn off sound level reception.', 'Turn on sound level reception.'), createMeter(isPlaybackOn, setIsPlaybackOn, volumeHighIcon, volumeOffIcon, 'Mute the DAW.', 'Unmute the DAW.')];

    const dbTicks = [-60, -57, -54, -51, -48, -45, -42, -39, -36, -33, -30, -27, -24, -21, -18, -15, -12, -9, -6, -3, 0];
    const channels = ['L', 'R'];

    const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
        const input = e.currentTarget.querySelector('input[type="range"]') as HTMLInputElement;
        if (!input) return;
        const step = 3;
        const currentValue = parseFloat(input.value);
        const nextValue = e.deltaY < 0 ? Math.ceil((currentValue + 0.1) / step) * step : Math.floor((currentValue - 0.1) / step) * step;
        input.value = Math.min(parseFloat(input.max), Math.max(parseFloat(input.min), nextValue)).toString();
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    const handleSliderChange = (meterIdx: number, val: number) => {
        if (meterIdx === 0) {
            setInputVolume(val);
            state.setInputVolumeDb(val);
            meterManager.updateInputVolume(val);
        } else {
            setOutputVolume(val);
            state.setOutputVolumeDb(val);
        }
    };

    const meterConfigs = [
        [meterFillsRef, 'meter-level-fill left-[0%]'],
        [meterPeaksRef, 'meter-level-peak left-[0%]'],
    ] as const;

    return (
        <div className="meter-toolbar-container">
            {meters.map(({ title, toggle, isOn, iconOn, iconOff }, meterIdx) => {
                const inputId = `${baseId}-${meterIdx}`;
                const isInputMeter = meterIdx === 0;
                const labelText = isInputMeter ? 'Input Level Range' : 'Output Level Range';
                const inputName = isInputMeter ? 'input-level' : 'output-level';
                const currentVal = isInputMeter ? inputVolume : outputVolume;

                return (
                    <div key={meterIdx} className="meter-row">
                        <button title={title} className="meter-btn" onClick={toggle}>
                            <Icon icon={isOn ? iconOn : iconOff} className="meter-btn-icon" />
                        </button>

                        <div className="meter-channel-labels">
                            {channels.map((channel, index) => (
                                <span key={index}>{channel}</span>
                            ))}
                        </div>

                        <div className="meter-ticks-bg" onWheel={handleWheel}>
                            <div className="meter-level-container">
                                {Array.from({ length: 2 }).map((_, channelIdx) => {
                                    const refIdx = meterIdx * 2 + channelIdx;

                                    return (
                                        <div key={channelIdx} className="meter-level-bar">
                                            {meterConfigs.map(([refCollection, className], index) => (
                                                <div key={index} ref={(el) => void (refCollection.current[refIdx] = el)} className={className} />
                                            ))}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="meter-center-line"></div>

                            <div className="meter-slider-container">
                                <label htmlFor={inputId} className="sr-only">
                                    {labelText}
                                </label>

                                <input id={inputId} name={inputName} type="range" min="-60" max="0" value={currentVal} onChange={(e) => handleSliderChange(meterIdx, Number(e.target.value))} step="1" className="meter-slider" />
                            </div>

                            <div className="meter-ticks-container">
                                {dbTicks.map((tick) => {
                                    const pct = ((tick + 60) / 60) * 100;

                                    return (
                                        <div key={tick} style={{ left: `${pct}%` }} className="meter-tick-wrapper">
                                            <span className="meter-tick-text">{tick === 0 ? '0' : tick}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
