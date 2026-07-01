interface ProgressBarProps {
    progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
    return (
        <div className="progress-track">
            <div style={{ left: `${progress}%` }} className="progress-bar" />
        </div>
    );
}
