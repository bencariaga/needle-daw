import * as state from '@/ts/main-page/track-waveform/state';

export function drawPlayhead(width: number, height: number, displayPixel: number) {
    if (displayPixel < 0 || displayPixel > width) return;

    state.ctx!.strokeStyle = '#e11d48';
    state.ctx!.lineWidth = 1;
    state.ctx!.beginPath();
    state.ctx!.moveTo(Math.round(displayPixel) + 0.5, 0);
    state.ctx!.lineTo(Math.round(displayPixel) + 0.5, height);
    state.ctx!.stroke();
}
