import { fileImportIcon, powerPlugIcon, tuneVerticalIcon, volumeHighIcon } from '@/ts/icons';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function SharingAndEffectsToolbar() {
    const handleAction = (title: string) => {
        if (title === 'Import Audio') {
            importAudioFile();
        } else if (title === 'Get Effects') {
            window.dispatchEvent(new CustomEvent('open-eq-window'));
        }
    };

    const sharingAndEffectsToolbar = [
        [fileImportIcon, 'Import Audio'],
        [volumeHighIcon, 'Audio Setup'],
        [powerPlugIcon, 'Get Effects'],
    ] as [IconifyIcon, string][];

    return (
        <div className="sharing-effects-container">
            <button
                title="Master Dynamics / Compressor"
                className="master-mixer-btn"
                onClick={() => window.dispatchEvent(new CustomEvent('open-compressor-window'))}
            >
                <div className="flex-center-w-full">
                    <Icon icon={tuneVerticalIcon} className="icon-lg" />
                </div>

                <span className="header-btn-text">Master Mixer</span>
            </button>

            <div className="sharing-effects-col">
                {sharingAndEffectsToolbar.map(([icon, title], index) => (
                    <button
                        key={index}
                        title={title}
                        className="sharing-effects-btn"
                        onClick={() => handleAction(title)}
                    >
                        <Icon icon={icon} className="icon-base" />
                        <span className="header-btn-text">{title}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
