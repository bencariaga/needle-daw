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
    channelIndex: number;
}

interface MicroDetailParams extends WaveformDrawParams {
    baselineY: number;
}

export function drawMicroDetailWaveform({ width, yOffset, channelHeight, amp, samplesPerPixel, totalSamples, channelData, baselineY }: MicroDetailParams) {
    const sampleRate = state.audioBuffer?.sampleRate ?? 44100;
    const clipStartSamplePosition = state.trackStartOffset * sampleRate;
    const firstSample = Math.max(0, Math.ceil(state.scrollOffset * samplesPerPixel - clipStartSamplePosition));
    const lastSample = Math.min(totalSamples, Math.ceil((state.scrollOffset + width) * samplesPerPixel - clipStartSamplePosition));
    const isStemView = samplesPerPixel < 0.2;

    state.ctx!.strokeStyle = '#5059a8';
    state.ctx!.fillStyle = '#5059a8';
    state.ctx!.lineWidth = 1;
    state.ctx!.beginPath();

    let pathStarted = false;
    for (let sampleIdx = firstSample; sampleIdx < lastSample; sampleIdx++) {
        const value = channelData[sampleIdx]!;
        if (!Number.isFinite(value)) {
            pathStarted = false;
            continue;
        }

        const sampleX = (clipStartSamplePosition + sampleIdx) / samplesPerPixel - state.scrollOffset;
        const sampleY = baselineY - value * amp;

        if (isStemView) {
            state.ctx!.moveTo(sampleX, baselineY);
            state.ctx!.lineTo(sampleX, sampleY);
            state.ctx!.stroke();
            state.ctx!.beginPath();
            state.ctx!.arc(sampleX, sampleY, 1.5, 0, Math.PI * 2);
            state.ctx!.fill();
            pathStarted = false;
        } else if (!pathStarted) {
            state.ctx!.moveTo(sampleX, sampleY);
            pathStarted = true;
        } else {
            state.ctx!.lineTo(sampleX, sampleY);
        }

        if (state.showClipping && (value <= -1 || value >= 1)) {
            const clippedY = Math.max(yOffset + 1, Math.min(yOffset + channelHeight - 1, sampleY));
            state.ctx!.fillStyle = '#dc2626';
            state.ctx!.fillRect(sampleX - 2, clippedY - 1, 4, 2);
            state.ctx!.fillStyle = '#5059a8';
        }
    }

    if (!isStemView) state.ctx!.stroke();
}
