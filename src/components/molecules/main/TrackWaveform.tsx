import { circleNotchIcon } from '@/ts/icons';
import { initTrackWaveform } from '@/ts/main-page';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

export function TrackWaveform() {
    const [isLoading, setIsLoading] = useState(!state.audioBuffer);
    const waveformRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!waveformRef.current) return;

        const controller = new AbortController();
        const cleanup = initTrackWaveform(waveformRef.current, (status) => setIsLoading(status), controller.signal);

        return () => {
            controller.abort();
            cleanup();
        };
    }, []);

    return (
        <div className="track-waveform-container">
            <div className="track-waveform-inner">
                <div ref={waveformRef} className="track-waveform-element cursor-[url('/i-beam.svg')_16_16,_auto]" style={{ cursor: 'url(/i-beam.svg) 16 16, auto' }} />
            </div>

            {isLoading && (
                <div className="track-waveform-loading-overlay">
                    <div className="track-waveform-loading-content">
                        <Icon icon={circleNotchIcon} className="track-waveform-loading-spinner" />
                        <span>Loading audio track...</span>
                    </div>
                </div>
            )}
        </div>
    );
}
