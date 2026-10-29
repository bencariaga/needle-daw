import { ZoomToolbar } from '@/components/molecules/footer';
import { getZoomMetrics } from '@/ts/main-page/footer/status-bar';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import * as state from '@/ts/main-page/track-waveform/state';
import { useEffect, useState } from 'react';

export default function StatusBar() {
    const [, setTick] = useState(0);

    useEffect(() => {
        const handler = () => setTick((t) => t + 1);
        const events = ['waveform-update', 'audio-loaded'];
        events.forEach((event) => window.addEventListener(event, handler));
        return () => events.forEach((event) => window.removeEventListener(event, handler));
    }, []);

    const { isReady, zoomPercentage, minZoomPercentage, maxZoomPercentage } = getZoomMetrics();
    const zoomVariables = { zoomPercentage, minZoomPercentage, maxZoomPercentage };
    const zoomToolbar = <ZoomToolbar {...zoomVariables} />;
    const statusBarMetricsLoading = <div className="status-bar-metrics-loading">Calculating metrics for the current, minimum, and maximum zoom percentages. Please wait...</div>;
    const leftText = !isReady ? 'Loading...' : state.playbackStatus === 'playing' ? 'Playing.' : state.playbackStatus === 'paused' ? 'Paused.' : 'Stopped.';

    // Format audio engine info (Sample Rate, Channels, Tracks)
    let infoSnippet = '';
    if (state.audioBuffer) {
        const sr = (state.audioBuffer.sampleRate / 1000).toFixed(1);
        const ch = state.audioBuffer.numberOfChannels === 1 ? 'Mono' : 'Stereo';
        infoSnippet = ` [${sr} kHz | 32-bit Float | ${ch}]`;
    }
    const rightText = !isReady ? 'Please wait while audio is being initialized...' : state.statusRightText || 'Ready';

    const retryAudioRecovery = async () => {
        try {
            const context = initAudio();
            if (context.state === 'suspended') await context.resume();
            state.setAudioRecoveryAvailable(false);
            state.setStatusRightText('Audio output restored. Press Play to continue.');
        } catch {
            state.setAudioRecoveryAvailable(true);
            state.setStatusRightText('Audio output could not be restored. Retry audio recovery.');
        }
    };

    return (
        <div className="status-bar-container">
            <div className="status-bar-content">
                <div className="status-bar-left">{leftText}</div>
                <div className="status-bar-right flex items-center gap-2">
                    <div className="status-bar-right-text-wrap">
                        <span className="status-bar-message">{rightText}</span>
                        {infoSnippet && <span className="status-bar-audio-format">{infoSnippet}</span>}
                    </div>
                    {state.audioRecoveryAvailable && (
                        <button type="button" className="rounded border border-current px-2 py-0.5 text-xs" onClick={retryAudioRecovery}>
                            Retry Audio
                        </button>
                    )}
                </div>
            </div>

            {isReady ? zoomToolbar : statusBarMetricsLoading}
        </div>
    );
}
