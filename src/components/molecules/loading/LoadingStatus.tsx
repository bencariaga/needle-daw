import { ProgressBar } from '@/components/atoms';
import { spinnerIcon } from '@/ts/icons';
import { Icon } from '@iconify/react/offline';

interface LoadingStatusProps {
    progress: number;
    statusText: string;
}

export default function LoadingStatus({ progress, statusText }: LoadingStatusProps) {
    return (
        <div className="status-container">
            <div className="status-header">
                <Icon icon={spinnerIcon} className="status-spinner" />
                <p className="status-text-pretext">{statusText}</p>
            </div>

            <ProgressBar progress={progress} />

            <div className="meta-container">
                <span className="loading-label">Loading...</span>
                <span className="percentage-display">{Math.round(progress)}%</span>
            </div>
        </div>
    );
}
