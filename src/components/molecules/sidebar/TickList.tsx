interface TickItem {
    value: string;
    width: string;
    isBold: boolean;
}

interface TickListProps {
    ticks: TickItem[];
}

export default function TickList({ ticks }: TickListProps) {
    return (
        <div className="tick-list-container">
            {ticks.map((tick, index) => (
                <div key={index} className="tick-item-row">
                    <span className={`tick-value ${tick.isBold ? 'tick-value-bold' : 'tick-value-semibold'}`}>{tick.value}</span>
                    <div className={`tick-line ${tick.width}`} />
                </div>
            ))}
        </div>
    );
}
