import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes/micro';
import * as state from '@/ts/main-page/track-waveform/state';

export function drawMediumDetailWaveform({ width, yOffset, channelHeight, amp, samplesPerPixel, totalSamples, channelData }: WaveformDrawParams) {
    const clipStartSamplePosition = state.trackStartOffset * (state.audioBuffer?.sampleRate ?? 44100);
    state.ctx!.strokeStyle = '#5059a8';
    state.ctx!.fillStyle = '#dc2626';
    state.ctx!.lineWidth = 1;
    state.ctx!.beginPath();
    let started = false;

    for (let i = 0; i < width; i++) {
        const sampleIdx = Math.floor((i + state.scrollOffset) * samplesPerPixel - clipStartSamplePosition);

        if (sampleIdx < 0 || sampleIdx >= totalSamples || !Number.isFinite(channelData[sampleIdx])) {
            started = false;
            continue;
        }

        const val = channelData[sampleIdx];
        const y = yOffset + channelHeight / 2 - val * amp;

        if (!started) {
            state.ctx!.moveTo(i, y);
            started = true;
        } else state.ctx!.lineTo(i, y);
    }

    state.ctx!.stroke();

    if (state.showClipping) {
        for (let i = 0; i < width; i++) {
            const sampleIdx = Math.floor((i + state.scrollOffset) * samplesPerPixel - clipStartSamplePosition);
            if (sampleIdx < 0 || sampleIdx >= totalSamples) continue;
            const value = channelData[sampleIdx]!;
            if (value <= -1 || value >= 1) {
                const y = Math.max(yOffset + 1, Math.min(yOffset + channelHeight - 1, yOffset + channelHeight / 2 - value * amp));
                state.ctx!.fillRect(i - 1, y - 1, 3, 2);
            }
        }
    }
}
