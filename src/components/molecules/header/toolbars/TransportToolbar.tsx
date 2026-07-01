import { pauseIcon, playIcon, recordIcon, repeatIcon, skipBackwardIcon, skipForwardIcon, stopIcon } from '@/ts/icons';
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

    return (
        <div className="transport-container">
            {transportToolbar.map(([icon, title, colorClass], index) => (
                <button key={index} title={title} className="transport-btn">
                    <Icon icon={icon} className={iconClass(icon, colorClass)} />
                </button>
            ))}
        </div>
    );
}
