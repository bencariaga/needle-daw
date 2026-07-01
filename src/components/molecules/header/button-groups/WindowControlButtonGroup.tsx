import { cloneIcon, minusIcon, xmarkIcon } from '@/ts/icons';
import type { IconifyIcon } from '@iconify/react';
import { Icon } from '@iconify/react/offline';

export default function WindowControlButtonGroup() {
    const windowControls = [
        [minusIcon, 'Minimize'],
        [cloneIcon, 'Restore'],
        [xmarkIcon, 'Close'],
    ] as [IconifyIcon, string][];

    return (
        <div className="window-controls">
            {windowControls.map(([icon, title], index) => (
                <button key={index} title={title} className={`window-control-btn ${icon === xmarkIcon ? 'window-control-btn-close' : 'window-control-btn-default'}`}>
                    <Icon icon={icon} />
                </button>
            ))}
        </div>
    );
}
