import { pauseIcon, playIcon, recordIcon, repeatIcon, skipBackwardIcon, skipForwardIcon, stopIcon } from '@/ts/icons';
import { play, stop } from '@/ts/main-page/track-waveform/audio';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function TransportToolbar() {
    const transportToolbar = [
        [pauseIcon, 'Pause', 'text-gray-700'],
        [playIcon, 'Play', 'text-green-700'],
        [stopIcon, 'Stop', 'text-gray-700'],
        [skipBackwardIcon, 'Skip to Start', 'text-gray-700'],
        [skipForwardIcon, 'Skip to End', 'text-gray-700'],
        [recordIcon, 'Record', 'text-red-700'],
        [repeatIcon, 'Loop', 'text-gray-700'],
    ] as [IconifyIcon, string, string][];

    const isMdiIcon = (icon: IconifyIcon) => [repeatIcon, skipBackwardIcon, skipForwardIcon].includes(icon);
    const iconClass = (icon: IconifyIcon, colorClass: string) => `${isMdiIcon(icon) ? 'icon-2xl' : 'icon-lg'} ${colorClass}`;

    const handleAction = (title: string) => {
        if (!state.audioBuffer) return;

        const resetWaveform = (time: number) => {
            stop(true);
            state.setPauseTime(time);
            state.setPlaybackStatus('stopped');
            drawWaveform();
            window.dispatchEvent(new CustomEvent('waveform-update'));
        };

        switch (title) {
            case 'Play':
                play();
                state.setPlaybackStatus('playing');
                break;
            case 'Pause':
                stop(true);
                state.setPlaybackStatus('paused');
                break;
            case 'Stop':
            case 'Skip to Start':
                resetWaveform(0);
                break;
            case 'Skip to End':
                resetWaveform(state.audioBuffer.duration);
                break;
        }
    };

    return (
        <div className="transport-container">
            {transportToolbar.map(([icon, title, colorClass], index) => (
                <button key={index} title={title} onClick={() => handleAction(title)} className="transport-btn">
                    <Icon icon={icon} className={iconClass(icon, colorClass)} />
                </button>
            ))}
        </div>
    );
}
