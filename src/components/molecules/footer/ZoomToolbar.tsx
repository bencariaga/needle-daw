import { applyZoom, formatFinalValue, formatInputOnTheFly, formatZoom } from '@/ts/main-page/footer/zoom-toolbar';
import { useId, useState } from 'react';

interface ZoomToolbarProps {
    zoomPercentage: number;
    minZoomPercentage: number;
    maxZoomPercentage: number;
}

export default function ZoomToolbar({ zoomPercentage, minZoomPercentage, maxZoomPercentage }: ZoomToolbarProps) {
    const [prevZoomPercentage, setPrevZoomPercentage] = useState(zoomPercentage);
    const [inputValue, setInputValue] = useState(() => formatZoom(zoomPercentage));
    const [isFocused, setIsFocused] = useState(false);
    const inputId = useId();

    if (zoomPercentage !== prevZoomPercentage) setPrevZoomPercentage(zoomPercentage);
    if (zoomPercentage !== prevZoomPercentage && !isFocused) setInputValue(formatZoom(zoomPercentage));

    const zoomMetrics = [
        ['Current Zoom:', zoomPercentage, 'min-w-[220px]'],
        ['Minimum Zoom:', minZoomPercentage, 'min-w-[160px]'],
        ['Maximum Zoom:', maxZoomPercentage, 'min-w-[210px]'],
    ] as [string, number, string][];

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

    const styledZoom = (valueStr: string) => {
        const parts = valueStr.split('.');
        if (parts.length === 1) return valueStr;
        const dot = <span className="zoom-toolbar-dot">.</span>;

        return (
            <>
                {parts[0]} {dot} {parts[1]}
            </>
        );
    };

    return (
        <div className="zoom-toolbar-container">
            {zoomMetrics.map(([label, value, containerWidth], index) => {
                const isCurrent = index === 0;
                const editableText = <input id={inputId} name="current-zoom" value={inputValue} onChange={handleInputChange} onKeyDown={handleKeyDown} onBlur={handleBlur} onFocus={handleFocus} type="text" className="zoom-toolbar-input" />;
                const formattedText = formatZoom(value);
                const zoomValue = isCurrent ? editableText : styledZoom(formattedText);

                const labelElement = isCurrent ? (
                    <label htmlFor={inputId} className="zoom-toolbar-label">
                        {label}
                    </label>
                ) : (
                    <div className="zoom-toolbar-label">{label}</div>
                );

                return (
                    <div key={index} className={`zoom-toolbar-metric ${isCurrent ? 'gap-[6px]' : 'gap-1'} ${containerWidth}`}>
                        {labelElement} {zoomValue} <strong>%</strong>
                    </div>
                );
            })}
        </div>
    );
}
