import { clampScroll, drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { NON_DIGIT_REGEX, THOUSANDS_SEPARATOR_REGEX, WHITESPACE_REGEX } from '@/ts/regexes';

const fractionDigits = 3;
const decimalDigits: Intl.NumberFormatOptions = { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits };

export const formatZoom = (val: number) => val.toLocaleString('en-US', decimalDigits).replaceAll(',', ' ');

export const formatInputOnTheFly = (val: string) => {
    const [integerPart, decimalPart] = val.split('.');
    const cleanInteger = integerPart.replace(NON_DIGIT_REGEX, '');
    const formattedInteger = cleanInteger.replace(THOUSANDS_SEPARATOR_REGEX, ' ');
    if (decimalPart !== undefined) return `${formattedInteger}.${decimalPart.replace(NON_DIGIT_REGEX, '').slice(0, 3)}`;
    return formattedInteger;
};

export const formatFinalValue = (val: string) => {
    const clean = val.replace(WHITESPACE_REGEX, '');
    if (!clean || isNaN(parseFloat(clean))) return '0.000';
    const parsed = parseFloat(clean);
    const parts = clean.split('.');
    const decLength = parts[1] ? parts[1].length : 0;
    const finalDecimals = Math.max(1, Math.min(3, decLength));
    return parsed.toLocaleString('en-US', { minimumFractionDigits: finalDecimals, maximumFractionDigits: finalDecimals }).replaceAll(',', ' ');
};

export const applyZoom = (rawVal: string, fallbackCallback: () => void) => {
    const cleaned = rawVal.replace(WHITESPACE_REGEX, '');
    const newPercentage = parseFloat(cleaned);

    if (isNaN(newPercentage)) {
        fallbackCallback();
        return;
    }

    const duration = state.audioBuffer?.duration || 0;
    if (duration === 0) return;

    const baseZoomPercentage = (15 / duration) * 100;
    const newZoomLevel = newPercentage / baseZoomPercentage;

    state.setZoomLevel(Math.max(1.0, Math.min(state.MAX_ZOOM, newZoomLevel)));

    clampScroll();
    drawWaveform();

    window.dispatchEvent(new CustomEvent('waveform-update'));
};
