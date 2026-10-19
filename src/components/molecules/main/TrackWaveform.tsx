import { circleNotchIcon } from '@/ts/icons';
import { initTrackWaveform } from '@/ts/main-page';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

export function TrackWaveform() {
    const [loadingMessage, setLoadingMessage] = useState<string | null>(state.audioBuffer ? null : 'Loading audio track...');
    const waveformRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!waveformRef.current) return;

        const handleImportStatus = (event: Event) => {
            const { detail } = event as CustomEvent<boolean>;
            setLoadingMessage(detail ? 'Importing audio...' : null);
        };
        window.addEventListener('audio-import-status', handleImportStatus);

        const controller = new AbortController();
        const cleanup = initTrackWaveform(waveformRef.current, (isLoading) => setLoadingMessage(isLoading ? 'Loading audio track...' : null), controller.signal);

        return () => {
            window.removeEventListener('audio-import-status', handleImportStatus);
            controller.abort();
            cleanup();
        };
    }, []);

    return (
        <div className="track-waveform-container">
            <div className="track-waveform-inner">
                <div ref={waveformRef} className="track-waveform-element cursor-[url('/i-beam.svg')_16_16,_auto]" style={{ cursor: 'url(/i-beam.svg) 16 16, auto' }} />
            </div>

            {loadingMessage && (
                <div className="track-waveform-loading-overlay">
                    <div className="track-waveform-loading-content" role="status" aria-live="polite">
                        <Icon icon={circleNotchIcon} className="track-waveform-loading-spinner" />
                        <span>{loadingMessage}</span>
                    </div>
                </div>
            )}
        </div>
    );
}
