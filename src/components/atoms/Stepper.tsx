import { caretDownIcon, caretUpIcon } from '@/ts/icons';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

interface StepperProps {
    onIncrement: () => void;
    onDecrement: () => void;
}

export default function Stepper({ onIncrement, onDecrement }: StepperProps) {
    const stepperButtons = [
        [onIncrement, caretUpIcon, 'stepper-btn-top'],
        [onDecrement, caretDownIcon, ''],
    ] as [() => void, IconifyIcon, string][];

    return (
        <div className="stepper-container">
            {stepperButtons.map(([onClick, icon, extraClass], index) => (
                <button key={index} onClick={onClick} className={`stepper-btn ${extraClass}`}>
                    <Icon icon={icon} className="stepper-icon" />
                </button>
            ))}
        </div>
    );
}
