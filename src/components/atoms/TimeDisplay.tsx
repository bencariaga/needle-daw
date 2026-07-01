interface TimeDisplayProps {
    cells: [string, string][];
}

export default function TimeDisplay({ cells }: TimeDisplayProps) {
    return (
        <div className="time-display-container">
            <div className="time-display-cells">
                {cells.map(([value, label], index) => (
                    <div key={label + index} className="time-display-cell">
                        <span>{value}</span>
                        <span className="time-display-label">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
