import { microphoneIcon, microphoneOffIcon, volumeHighIcon, volumeOffIcon } from '@/ts/icons';
import { meterManager } from '@/ts/main-page/header/meter-toolbar';
import * as state from '@/ts/main-page/track-waveform/state';
import { STORAGE_KEYS, readStorage, writeStorage } from '@/ts/storage';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useEffect, useId, useRef, useState, type Dispatch, type RefObject, type SetStateAction } from 'react';

// ─── Per-channel refs: [recordL, recordR, playbackL, playbackR] ────────────

interface UseMeterProps {
    isActive: boolean;
    meterFillsRef: RefObject<(HTMLDivElement | null)[]>;
    meterPeaksRef: RefObject<(HTMLDivElement | null)[]>;
    isPlayback?: boolean;
    startMeter: (callback: (levels: { rms: { L: number; R: number }; peakHold: { L: number; R: number } }) => void) => void | Promise<void>;
    stopMeter: () => void;
}

function useMeter({ isActive, meterFillsRef, meterPeaksRef, isPlayback = false, startMeter, stopMeter }: UseMeterProps) {
    useEffect(() => {
        // indices: recording = [0, 1],  playback = [2, 3]  (L=even, R=odd)
        const baseIdx = isPlayback ? 2 : 0;
        const fillL = () => meterFillsRef.current?.[baseIdx] ?? null;
        const fillR = () => meterFillsRef.current?.[baseIdx + 1] ?? null;
        const peakL = () => meterPeaksRef.current?.[baseIdx] ?? null;
        const peakR = () => meterPeaksRef.current?.[baseIdx + 1] ?? null;

        let animationFrameId: number;

        const updateNoise = () => {
            const fL = fillL(),
                fR = fillR();
            const pL = peakL(),
                pR = peakR();

            // Recording (top) has slightly higher noise floor than playback (bottom)
            const baseLevelL = isPlayback ? 0.05 : 0.1;
            const baseLevelR = isPlayback ? 0.04 : 0.08;

            // Fluctuate slightly to mimic noise detection
            const noiseL = baseLevelL + Math.random() * 0.04;
            const noiseR = baseLevelR + Math.random() * 0.04;

            if (fL) fL.style.left = `${noiseL * 100}%`;
            if (fR) fR.style.left = `${noiseR * 100}%`;
            if (pL) pL.style.left = `${(noiseL + 0.02) * 100}%`;
            if (pR) pR.style.left = `${(noiseR + 0.02) * 100}%`;

            animationFrameId = requestAnimationFrame(updateNoise);
        };

        if (!isActive) {
            stopMeter();
            updateNoise();
            return () => {
                cancelAnimationFrame(animationFrameId);
            };
        }

        startMeter(({ rms, peakHold }) => {
            const fL = fillL(),
                fR = fillR();
            const pL = peakL(),
                pR = peakR();
            if (fL) fL.style.left = `${rms.L * 100}%`;
            if (fR) fR.style.left = `${rms.R * 100}%`;
            if (pL) pL.style.left = `${peakHold.L * 100}%`;
            if (pR) pR.style.left = `${peakHold.R * 100}%`;
        });

        return () => {
            stopMeter();
            cancelAnimationFrame(animationFrameId);
        };
    }, [isActive, meterFillsRef, meterPeaksRef, isPlayback, startMeter, stopMeter]);
}

// ─── Component ─────────────────────────────────────────────────────────────

export default function MeterToolbar() {
    const [isRecordingOn, setIsRecordingOn] = useState(() => readStorage(STORAGE_KEYS.METER_RECORDING_ON, false));
    const [isPlaybackOn, setIsPlaybackOn] = useState(() => readStorage(STORAGE_KEYS.METER_PLAYBACK_ON, false));
    const [inputVolume, setInputVolume] = useState(state.inputVolumeDb);
    const [outputVolume, setOutputVolume] = useState(state.outputVolumeDb);

    const baseId = useId();

    // 4 elements: [recordL, recordR, playbackL, playbackR]
    const meterFillsRef = useRef<(HTMLDivElement | null)[]>([]);
    const meterPeaksRef = useRef<(HTMLDivElement | null)[]>([]);

    // Persist active states
    useEffect(() => writeStorage(STORAGE_KEYS.METER_RECORDING_ON, isRecordingOn), [isRecordingOn]);
    useEffect(() => writeStorage(STORAGE_KEYS.METER_PLAYBACK_ON, isPlaybackOn), [isPlaybackOn]);

    useMeter({
        isActive: isRecordingOn,
        meterFillsRef,
        meterPeaksRef,
        startMeter: meterManager.startInput.bind(meterManager),
        stopMeter: meterManager.stopInput.bind(meterManager),
    });
    useMeter({
        isActive: isPlaybackOn,
        meterFillsRef,
        meterPeaksRef,
        isPlayback: true,
        startMeter: meterManager.startOutput.bind(meterManager),
        stopMeter: meterManager.stopOutput.bind(meterManager),
    });

    const createMeter = (isOn: boolean, toggleFn: Dispatch<SetStateAction<boolean>>, iconOn: IconifyIcon, iconOff: IconifyIcon, textOn: string, textOff: string) => ({ isOn, toggle: () => toggleFn((v) => !v), iconOn, iconOff, title: isOn ? textOn : textOff });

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
                            {/* Rainbow level bars — always rendered, fill mask slides in from right */}
                            <div className="meter-level-container">
                                {Array.from({ length: 2 }).map((_, channelIdx) => {
                                    const refIdx = meterIdx * 2 + channelIdx;

                                    return (
                                        <div key={channelIdx} className="meter-level-bar">
                                            {/* Gray mask slides from right: left=100% → fully hidden (all gradient visible) */}
                                            <div ref={(el) => void (meterFillsRef.current[refIdx] = el)} className="meter-level-fill" />
                                            {/* Peak hold indicator line */}
                                            <div ref={(el) => void (meterPeaksRef.current[refIdx] = el)} className="meter-level-peak" />
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="meter-center-line" />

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
