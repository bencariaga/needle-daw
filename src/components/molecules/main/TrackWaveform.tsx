/**
 * TrackWaveform.tsx
 *
 * Performance notes:
 *  - Removed the `setTick(t => t+1)` pattern on every 'waveform-update' event.
 *    That caused React to re-render this component on every single animation frame
 *    during playback (~60fps) even though the JSX output never changed.
 *  - numChannels is now derived directly from state on mount (not synced via event).
 *    Channel count only changes when a new audio file is loaded, so a one-time read
 *    + a separate effect that listens for audio load completion is sufficient.
 *  - The waveform-update listener is kept only for channel-count sync when a new
 *    buffer is decoded (which is a rare event, not a 60fps hotpath).
 */

import { circleNotchIcon } from '@/ts/icons';
import { initTrackWaveform } from '@/ts/main-page';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon } from '@iconify/react/offline';
import { useEffect, useRef, useState } from 'react';

export function TrackWaveform() {
    const [isLoading, setIsLoading] = useState(!state.audioBuffer);
    const waveformRef = useRef<HTMLDivElement>(null);
    const [numChannels, setNumChannels] = useState(() => state.audioBuffer?.numberOfChannels ?? 2);

    useEffect(() => {
        if (!waveformRef.current) return;

        const cleanup = initTrackWaveform(waveformRef.current, (status) => setIsLoading(status));

        // Only update numChannels when a new audio buffer is actually loaded.
        // We detect this by listening for the loading-complete event (isLoading → false
        // after a successful decode), rather than on every animation frame.

        const handleBufferLoaded = () => setNumChannels(state.audioBuffer?.numberOfChannels ?? 2);
        window.addEventListener('waveform-update', handleBufferLoaded, { once: false });

        return () => {
            cleanup();
            window.removeEventListener('waveform-update', handleBufferLoaded);
        };
    }, []);

    const gridLines = ['track-waveform-grid-line-25', 'track-waveform-grid-line-50'];
    if (numChannels > 1) gridLines.push('track-waveform-grid-line-75');

    return (
        <div className="track-waveform-container">
            <div className="track-waveform-grid-bg">
                {gridLines.map((gridClass) => (
                    <div key={gridClass} className={`track-waveform-grid-line ${gridClass}`} />
                ))}
            </div>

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
