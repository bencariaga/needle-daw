import * as state from '@/ts/main-page/track-waveform/state';

export interface WaveformDrawParams {
    width: number;
    channelHeight: number;
    yOffset: number;
    amp: number;
    samplesPerPixel: number;
    totalSamples: number;
    channelData: Float32Array;
    displayPixel: number;
}

interface MicroDetailParams extends WaveformDrawParams {
    baselineY: number;
}

export function drawMicroDetailWaveform({ width, yOffset, amp, samplesPerPixel, totalSamples, channelData, baselineY, displayPixel }: MicroDetailParams) {
    const clipStartSampleIdx = Math.floor(state.trackStartOffset * (state.audioBuffer?.sampleRate || 44100));

    for (let i = 0; i < width; i++) {
        const timelineSampleIdx = Math.floor((i + state.scrollOffset) * samplesPerPixel);
        const currentSampleIdx = timelineSampleIdx - clipStartSampleIdx;

        if (currentSampleIdx < 0 || currentSampleIdx >= totalSamples) continue;

        const currentSampleValue = channelData[currentSampleIdx];
        const sampleX = i + 0.5;
        const sampleY = yOffset + (1 - currentSampleValue) * amp;

        const prevTimelineSampleIdx = Math.floor((i - 1 + state.scrollOffset) * samplesPerPixel);
        const prevSampleIdx = prevTimelineSampleIdx - clipStartSampleIdx;
        const isActualSamplePosition = prevSampleIdx !== currentSampleIdx;

        if (!isActualSamplePosition) continue;

        const isPlayed = sampleX < displayPixel;

        state.ctx!.strokeStyle = isPlayed ? 'rgba(50, 50, 105, 0.4)' : 'rgba(100, 100, 210, 0.4)';
        state.ctx!.lineWidth = 1.5;
        state.ctx!.beginPath();
        state.ctx!.moveTo(sampleX, baselineY);
        state.ctx!.lineTo(sampleX, sampleY);
        state.ctx!.stroke();

        state.ctx!.fillStyle = state.waveformMode === 'rms' ? (isPlayed ? '#4d4d9c' : '#9cb0f8') : isPlayed ? '#323269' : '#6464d2';
        state.ctx!.beginPath();
        state.ctx!.arc(sampleX, sampleY, 3, 0, Math.PI * 2);
        state.ctx!.fill();
    }
}
