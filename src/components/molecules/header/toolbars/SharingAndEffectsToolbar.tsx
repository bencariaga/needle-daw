import { powerPlugIcon, tuneVerticalIcon, volumeHighIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function SharingAndEffectsToolbar() {
    const sharingAndEffectsToolbar = [
        [volumeHighIcon, 'Audio Setup'],
        [powerPlugIcon, 'Get Effects'],
    ] as [IconifyIcon, string][];

    return (
        <div className="sharing-effects-container">
            <button title="Master Mixer" className="master-mixer-btn">
                <div className="flex-center-w-full">
                    <Icon icon={tuneVerticalIcon} className="icon-lg" />
                </div>

                <span className="header-btn-text">Master Mixer</span>
            </button>

            <div className="sharing-effects-col">
                {sharingAndEffectsToolbar.map(([icon, title], index) => (
                    <button key={index} title={title} className="sharing-effects-btn">
                        <Icon icon={icon} className="icon-base" />
                        <span className="header-btn-text">{title}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
