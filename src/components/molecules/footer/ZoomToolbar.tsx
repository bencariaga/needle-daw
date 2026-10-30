import { applyZoom, formatFinalValue, formatInputOnTheFly, formatZoom } from '@/ts/main-page/footer/zoom-toolbar';
import { useId, useState } from 'react';

interface ZoomToolbarProps {
    zoomPercentage: number;
    minZoomPercentage: number;
    maxZoomPercentage: number;
    isAvailable: boolean;
}

export default function ZoomToolbar({ zoomPercentage, minZoomPercentage, maxZoomPercentage, isAvailable }: ZoomToolbarProps) {
    const [prevZoomPercentage, setPrevZoomPercentage] = useState(zoomPercentage);
    const [inputValue, setInputValue] = useState(() => formatZoom(zoomPercentage));
    const [isFocused, setIsFocused] = useState(false);
    const inputId = useId();

    const parsedInput = parseFloat(inputValue.replace(/\s+/g, ''));
    const isExternalChange = isNaN(parsedInput) || Math.abs(parsedInput - zoomPercentage) > 0.001;

    if (zoomPercentage !== prevZoomPercentage) {
        setPrevZoomPercentage(zoomPercentage);
        if (!isFocused || isExternalChange) {
            setInputValue(formatZoom(zoomPercentage));
        }
    }

    const zoomMetrics = [
        { label: 'Current Zoom:', value: zoomPercentage, className: 'zoom-toolbar-current', isCurrent: true },
        { label: 'Minimum Zoom:', value: minZoomPercentage, className: 'zoom-toolbar-minimum', isCurrent: false },
        { label: 'Maximum Zoom:', value: maxZoomPercentage, className: 'zoom-toolbar-maximum', isCurrent: false },
    ];

    const finalizeZoom = () => {
        applyZoom(inputValue, () => setInputValue(formatZoom(zoomPercentage)));
        setInputValue(formatFinalValue(inputValue));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            finalizeZoom();
            e.currentTarget.blur();
        }
    };

    const handleBlur = () => {
        setIsFocused(false);
        finalizeZoom();
    };

    const handleFocus = () => setIsFocused(true);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target;
        const incoming = input.value;

        let cleaned = '';
        let hasDot = false;

        for (let i = 0; i < incoming.length; i++) {
            const char = incoming[i];
            const isDot = char === '.' && !hasDot;
            const isDigit = char >= '0' && char <= '9';

            if (isDot) hasDot = true;
            if (isDot || isDigit) cleaned += char;
        }

        const formatted = formatInputOnTheFly(cleaned);
        let nonSpaceCountBeforeCursor = 0;
        const selectionStart = input.selectionStart || 0;

        for (let i = 0; i < selectionStart; i++) if (incoming[i] !== ' ') nonSpaceCountBeforeCursor++;

        setInputValue(formatted);
        applyZoom(formatted, () => {});

        requestAnimationFrame(() => {
            let newSelectionStart = 0;
            let nonSpaceCount = 0;

            while (newSelectionStart < formatted.length && nonSpaceCount < nonSpaceCountBeforeCursor) {
                if (formatted[newSelectionStart] !== ' ') nonSpaceCount++;
                newSelectionStart++;
            }

            input.setSelectionRange(newSelectionStart, newSelectionStart);
        });
    };

    return (
        <div className="zoom-toolbar-container" aria-label="Zoom information">
            {zoomMetrics.map(({ label, value, className, isCurrent }) => {
                const editableText = <input id={inputId} name="current-zoom" value={inputValue} onChange={handleInputChange} onKeyDown={handleKeyDown} onBlur={handleBlur} onFocus={handleFocus} type="text" className="zoom-toolbar-input" />;
                const formattedText = isAvailable ? formatZoom(value) : '—';
                const zoomValue = isCurrent && isAvailable ? editableText : <span className="zoom-toolbar-value">{formattedText}</span>;

                const labelElement = isCurrent && isAvailable ? (
                    <label htmlFor={inputId} className="zoom-toolbar-label">
                        {label}
                    </label>
                ) : (
                    <span className="zoom-toolbar-label">{label}</span>
                );

                const metricTitle = isAvailable ? `${label} ${formattedText}%` : `${label} unavailable`;
                return (
                    <div key={className} className={`zoom-toolbar-metric ${className}`} title={metricTitle}>
                        {labelElement}
                        {zoomValue}
                        {isAvailable && <strong>%</strong>}
                    </div>
                );
            })}
        </div>
    );
}
