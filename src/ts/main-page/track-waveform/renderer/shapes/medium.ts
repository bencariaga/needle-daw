import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes/micro';
import * as state from '@/ts/main-page/track-waveform/state';

export function drawMediumDetailWaveform({ width, yOffset, channelHeight, amp, samplesPerPixel, totalSamples, channelData, displayPixel }: WaveformDrawParams) {
    const splitIdx = Math.min(width, Math.max(0, Math.floor(displayPixel)));
    const clipStartSampleIdx = Math.floor(state.trackStartOffset * (state.audioBuffer?.sampleRate || 44100));
    const clippedPixels: number[] = [];

    state.ctx!.strokeStyle = state.waveformMode === 'rms' ? '#4d4d9c' : '#323269';
    state.ctx!.lineWidth = 1.5;
    state.ctx!.beginPath();

    let started = false;

    for (let i = 0; i <= splitIdx; i++) {
        const timelineSampleIdx = Math.floor((i + state.scrollOffset) * samplesPerPixel);
        const sampleIdx = timelineSampleIdx - clipStartSampleIdx;

        if (sampleIdx < 0 || sampleIdx >= totalSamples) {
            started = false;
            continue;
        }

        const val = channelData[sampleIdx];
        if (state.showClipping && (val >= 0.999 || val <= -0.999)) {
            clippedPixels.push(i);
        }

        const y = yOffset + (1 - val) * amp;

        if (!started) {
            state.ctx!.moveTo(i, y);
            started = true;
        } else state.ctx!.lineTo(i, y);
    }

    state.ctx!.stroke();
    state.ctx!.strokeStyle = state.waveformMode === 'rms' ? '#9cb0f8' : '#6464d2';
    state.ctx!.lineWidth = 1.5;
    state.ctx!.beginPath();
    started = false;

    for (let i = splitIdx; i < width; i++) {
        const timelineSampleIdx = Math.floor((i + state.scrollOffset) * samplesPerPixel);
        const sampleIdx = timelineSampleIdx - clipStartSampleIdx;

        if (sampleIdx < 0 || sampleIdx >= totalSamples) {
            started = false;
            continue;
        }

        const val = channelData[sampleIdx];
        if (state.showClipping && (val >= 0.999 || val <= -0.999)) {
            clippedPixels.push(i);
        }

        const y = yOffset + (1 - val) * amp;

        if (!started) {
            state.ctx!.moveTo(i, y);
            started = true;
        } else state.ctx!.lineTo(i, y);
    }

    state.ctx!.stroke();

    if (clippedPixels.length > 0) {
        state.ctx!.fillStyle = '#ef4444';
        for (const px of clippedPixels) {
            state.ctx!.fillRect(px, yOffset, 1, channelHeight);
        }
    }
}
