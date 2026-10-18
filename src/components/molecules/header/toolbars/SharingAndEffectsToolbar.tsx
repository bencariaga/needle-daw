import { cogIcon, equalizerIcon, fileImportIcon, tuneVerticalIcon } from '@/ts/icons';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function SharingAndEffectsToolbar() {
    const handleAction = (title: string) => {
        switch (title) {
            case 'Master Mixer':
                window.dispatchEvent(new CustomEvent('open-compressor-window'));
                break;
            case 'Import Audio':
                importAudioFile();
                break;
            case 'Get Effects':
                window.dispatchEvent(new CustomEvent('open-eq-window'));
                break;
        }
    };

    const sharingAndEffectsToolbar: { icon: IconifyIcon; label: string; title: string }[] = [
        { icon: tuneVerticalIcon, label: 'Master Mixer', title: 'Master Dynamics / Compressor' },
        { icon: fileImportIcon, label: 'Import Audio', title: 'Import Audio' },
        { icon: cogIcon, label: 'Audio Setup', title: 'Audio Setup' },
        { icon: equalizerIcon, label: 'Get Effects', title: 'Get Effects' },
    ];

    return (
        <div className="sharing-effects-container">
            {sharingAndEffectsToolbar.map(({ icon, label, title }) => (
                <button
                    key={label}
                    type="button"
                    title={title}
                    aria-label={label}
                    className="sharing-effects-btn"
                    onClick={() => handleAction(label)}
                >
                    <Icon icon={icon} aria-hidden="true" className="sharing-effects-icon" />
                    <span className="header-btn-text">{label}</span>
                </button>
            ))}
        </div>
    );
}
