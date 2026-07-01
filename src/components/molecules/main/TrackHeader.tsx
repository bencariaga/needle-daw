import { ellipsisIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';

export function TrackHeader() {
    return (
        <div className="track-header-bar">
            <span className="track-header-title">Audio Track</span>

            <div className="track-header-actions">
                <Icon icon={ellipsisIcon} />
            </div>
        </div>
    );
}
