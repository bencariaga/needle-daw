import { Stepper } from '@/components/atoms/';
import { DECIMAL_ALLOWED_REGEX, NON_DIGIT_REGEX } from '@/ts/regexes';
import { useId, useState } from 'react';

interface AudioControlsToolbarInputProps {
    name: string;
    label: string;
    inputLabel: string;
    defaultValue: number | string;
    min: number;
    max: number;
    widthClass: string;
    isDecimal?: boolean;
}

export default function AudioControlsToolbarInput({ name, label, inputLabel, defaultValue, min, max, widthClass, isDecimal = false }: AudioControlsToolbarInputProps) {
    const inputId = useId();
    const [value, setValue] = useState<number>(Number(defaultValue));
    const [inputValue, setInputValue] = useState<string>(() => (isDecimal ? Number(defaultValue).toFixed(3) : String(defaultValue)));

    const changeValue = (direction: 1 | -1) => {
        setValue((prev) => {
            const step = isDecimal ? 0.001 : 1;
            const next = prev + direction * step;
            const isValid = direction === 1 ? next <= max : next >= min;
            const finalVal = isValid ? Number(next.toFixed(isDecimal ? 3 : 0)) : prev;
            setInputValue(isDecimal ? finalVal.toFixed(3) : String(finalVal));
            return finalVal;
        });
    };

    const handleTextSubmit = (valStr: string) => {
        const parsed = parseFloat(valStr);
        if (isNaN(parsed)) return setInputValue(isDecimal ? value.toFixed(3) : String(value));
        const clamped = Math.min(max, Math.max(min, parsed));
        const finalVal = isDecimal ? Number(clamped.toFixed(3)) : Math.round(clamped);
        setValue(finalVal);
        setInputValue(isDecimal ? finalVal.toFixed(3) : String(finalVal));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        if (!isDecimal) {
            setInputValue(raw.replace(NON_DIGIT_REGEX, ''));
            return;
        }

        const cleaned = raw.replace(DECIMAL_ALLOWED_REGEX, '');
        const firstDotIdx = cleaned.indexOf('.');
        if (firstDotIdx === -1) {
            setInputValue(cleaned);
        } else {
            const beforeDot = cleaned.substring(0, firstDotIdx);
            const afterDot = cleaned
                .substring(firstDotIdx + 1)
                .replace(NON_DIGIT_REGEX, '')
                .slice(0, 3);
            setInputValue(`${beforeDot}.${afterDot}`);
        }
    };

    const isEnter = (e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter';

    return (
        <div className="audio-input-container">
            <label htmlFor={inputId} className={label ? 'audio-input-label' : 'sr-only'}>
                {label || inputLabel}
            </label>

            <div className="audio-input-wrapper">
                <input id={inputId} name={name} type="text" autoComplete="off" value={inputValue} onChange={handleInputChange} onBlur={() => handleTextSubmit(inputValue)} onKeyDown={(e) => isEnter(e) && handleTextSubmit(inputValue)} className={`audio-input-field ${widthClass}`} />
                <Stepper onIncrement={() => changeValue(1)} onDecrement={() => changeValue(-1)} />
            </div>
        </div>
    );
}
