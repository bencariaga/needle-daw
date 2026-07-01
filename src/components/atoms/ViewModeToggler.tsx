import { animationPlayIcon, fileImportIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useState } from 'react';

type ViewMode = 'files' | 'tracks';

export default function ViewModeToggler() {
    const [viewMode, setViewMode] = useState<ViewMode>('tracks');
    const toggle = () => setViewMode((prev) => (prev === 'tracks' ? 'files' : 'tracks'));
    const isTracks = viewMode === 'tracks';
    const viewModeText = isTracks ? 'Imported Files' : 'Track Lanes';
    const viewModeTitle = isTracks ? 'Track Lanes' : 'Imported Files';
    const viewModeTextSize = isTracks ? 'view-mode-toggler-label-tracks' : 'view-mode-toggler-label-files';

    const viewConfigs = [
        ['files', !isTracks, fileImportIcon, 'view-mode-toggler-icon-hidden-left'],
        ['tracks', isTracks, animationPlayIcon, 'view-mode-toggler-icon-hidden-right'],
    ] as [string, boolean, IconifyIcon, string][];

    return (
        <button id="view-mode-toggler" onClick={toggle} title={`Switch to ${viewModeTitle}`} className="view-mode-toggler-btn">
            <div className="view-mode-toggler-icon-container">
                {viewConfigs.map(([id, isVisible, icon, rotateClass]) => (
                    <span key={id} className={`view-mode-toggler-icon ${isVisible ? 'view-mode-toggler-icon-visible' : rotateClass}`}>
                        <Icon icon={icon} className="icon-xl" />
                    </span>
                ))}
            </div>

            <span className={`view-mode-toggler-label ${viewModeTextSize}`}>{viewModeText}</span>
        </button>
    );
}
