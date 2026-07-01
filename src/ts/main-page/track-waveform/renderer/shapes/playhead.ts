import * as state from '@/ts/main-page/track-waveform/state';

export function drawPlayhead(width: number, height: number, startSampleIdx: number, samplesPerPixel: number, displayPixel: number) {
    if (displayPixel < 0 || displayPixel > width) return;
    let redLineX = displayPixel;

    if (state.audioBuffer && samplesPerPixel < 0.2) {
        let minDiff = Infinity;
        const channelData = state.audioBuffer.getChannelData(0);
        const totalSamples = channelData.length;

        for (let i = 0; i < width; i++) {
            const currentSampleIdx = startSampleIdx + Math.floor(i * samplesPerPixel);
            if (currentSampleIdx >= totalSamples) break;
            const isActualSamplePosition = Math.floor(startSampleIdx + Math.floor((i - 1) * samplesPerPixel)) !== currentSampleIdx;
            if (!isActualSamplePosition) continue;
            const sampleX = i + 0.5;
            const diff = Math.abs(sampleX - displayPixel);

            if (diff < minDiff) {
                minDiff = diff;
                redLineX = sampleX;
            }
        }
    }

    if (redLineX >= 0 && redLineX <= width) {
        state.ctx!.strokeStyle = '#ef4444';
        state.ctx!.lineWidth = 1.5;
        state.ctx!.beginPath();
        state.ctx!.moveTo(redLineX, 0);
        state.ctx!.lineTo(redLineX, height);
        state.ctx!.stroke();
    }
}
