import { pauseIcon, playIcon, recordIcon, repeatIcon, skipBackwardIcon, skipForwardIcon, stopIcon } from '@/ts/icons';
import { play, startRecording, stop, stopRecording } from '@/ts/main-page/track-waveform/audio';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useEffect, useState } from 'react';

export default function TransportToolbar() {
    const [playbackStatus, setPlaybackStatus] = useState<state.PlaybackStatus>(state.playbackStatus);
    const [isLooping, setIsLooping] = useState<boolean>(state.isLooping);
    const [isRecording, setIsRecording] = useState<boolean>(state.isRecording);

    useEffect(() => {
        const handler = () => {
            setPlaybackStatus(state.playbackStatus);
            setIsLooping(state.isLooping);
            setIsRecording(state.isRecording);
        };
        window.addEventListener('waveform-update', handler);
        return () => window.removeEventListener('waveform-update', handler);
    }, []);

    const isMdiIcon = (icon: IconifyIcon) => [repeatIcon, skipBackwardIcon, skipForwardIcon].includes(icon);
    const iconClass = (icon: IconifyIcon, colorClass: string) => `${isMdiIcon(icon) ? 'icon-2xl' : 'icon-lg'} ${colorClass}`;

    const handleAction = async (title: string) => {
        // Recording handling
        if (title === 'Record') {
            if (state.isRecording) {
                stopRecording();
            } else {
                try {
                    await startRecording();
                } catch {
                    alert('Unable to access microphone. Please check permissions.');
                }
            }
            return;
        }

        // Looping handling
        if (title === 'Loop') {
            state.setIsLooping(!state.isLooping);
            return;
        }

        const resetWaveform = (time: number) => {
            if (state.isRecording) stopRecording();
            stop(true);
            state.setPauseTime(time);
            state.setPlaybackStatus('stopped');
            drawWaveform();
            window.dispatchEvent(new CustomEvent('waveform-update'));
        };

        switch (title) {
            case 'Play':
                if (state.isRecording) stopRecording();
                play();
                state.setPlaybackStatus('playing');
                break;
            case 'Pause':
                if (state.isRecording) {
                    stopRecording();
                } else if (state.isPlaying || state.isFadingOut) {
                    stop(true);
                    state.setPlaybackStatus('paused');
                }
                break;
            case 'Stop':
                resetWaveform(0);
                break;
            case 'Skip to Start':
                resetWaveform(0);
                break;
            case 'Skip to End':
                if (state.audioBuffer) {
                    resetWaveform(state.audioBuffer.duration);
                }
                break;
        }
    };

    const transportToolbar = [
        [pauseIcon, 'Pause', playbackStatus === 'paused' ? 'text-amber-500' : 'text-gray-700'],
        [playIcon, 'Play', playbackStatus === 'playing' && !isRecording ? 'text-green-500' : 'text-green-700'],
        [stopIcon, 'Stop', playbackStatus === 'stopped' && !isRecording ? 'text-red-500' : 'text-gray-700'],
        [skipBackwardIcon, 'Skip to Start', 'text-gray-700'],
        [skipForwardIcon, 'Skip to End', 'text-gray-700'],
        [recordIcon, 'Record', isRecording ? 'text-red-500 animate-pulse' : 'text-red-700'],
        [repeatIcon, 'Loop', isLooping ? 'text-indigo-600 font-bold' : 'text-gray-400'],
    ] as [IconifyIcon, string, string][];

    return (
        <div className="transport-container">
            {transportToolbar.map(([icon, title, colorClass], index) => {
                const isButtonActive =
                    (title === 'Loop' && isLooping) ||
                    (title === 'Record' && isRecording) ||
                    (title === 'Play' && playbackStatus === 'playing' && !isRecording) ||
                    (title === 'Pause' && playbackStatus === 'paused');

                return (
                    <button
                        key={index}
                        title={title}
                        aria-pressed={isButtonActive}
                        onClick={() => handleAction(title)}
                        className={`transport-btn cursor-pointer transition ${isButtonActive ? 'bg-black/10 dark:bg-white/10 shadow-inner' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}
                    >
                        <Icon icon={icon} className={iconClass(icon, colorClass)} />
                    </button>
                );
            })}
        </div>
    );
}
