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
    const zoomVariables = { zoomPercentage, minZoomPercentage, maxZoomPercentage, isAvailable: isReady };
    const zoomToolbar = <ZoomToolbar {...zoomVariables} />;

    const playbackText = state.isRecording ? 'Recording.' : state.playbackStatus === 'playing' ? 'Playing.' : state.playbackStatus === 'paused' ? 'Paused.' : 'Stopped.';
    const interactionHint = state.statusRightText || 'Ready';
    let audioFormatText = 'No audio loaded';
    if (state.audioBuffer) {
        const channelData = state.audioBuffer.getChannelData(0);
        const bitDepth = channelData.BYTES_PER_ELEMENT * 8;
        const sampleType = channelData instanceof Float32Array ? 'Float' : 'PCM';
        const channelCount = state.audioBuffer.numberOfChannels;
        const channels = channelCount === 1 ? 'Mono' : channelCount === 2 ? 'Stereo' : `${channelCount} Channels`;
        audioFormatText = `[${(state.audioBuffer.sampleRate / 1000).toFixed(1)} kHz | ${bitDepth}-bit ${sampleType} | ${channels}]`;
    }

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
            <div className="status-bar-playback" aria-live="polite" title={playbackText}>{playbackText}</div>
            <div className="status-bar-hint" title={interactionHint}>
                <span className="status-bar-hint-text">{interactionHint}</span>
                {state.audioRecoveryAvailable && (
                    <button type="button" className="status-bar-retry-button" onClick={retryAudioRecovery}>
                        Retry Audio
                    </button>
                )}
            </div>
            <div className="status-bar-audio-format" aria-label="Audio specifications" title={audioFormatText}>{audioFormatText}</div>
            {zoomToolbar}
        </div>
    );
}
