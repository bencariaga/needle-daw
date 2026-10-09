/**
 * renderer.ts
 *
 * Performance improvements:
 *  1. rAF-based draw throttling: scheduleDrawWaveform() batches rapid successive
 *     calls (e.g., from mousemove) into a single frame via requestAnimationFrame.
 *     This is the canonical way to avoid over-drawing on the GPU.
 *
 *  2. waveform-update event is only dispatched during active playback, not on
 *     every static interaction draw. This eliminates spurious React re-renders
 *     caused by the TrackWaveform component's waveform-update listener.
 */

import { clampScroll, getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations';
import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes';
import { drawMacroDetailWaveform, drawMediumDetailWaveform, drawMicroDetailWaveform, drawPlayhead } from '@/ts/main-page/track-waveform/renderer/shapes';
import * as state from '@/ts/main-page/track-waveform/state';

export { clampScroll, getCurrentTime };

// ---------------------------------------------------------------------------
// Core draw – called synchronously inside a rAF callback
// ---------------------------------------------------------------------------

export function drawWaveform() {
    if (!state.canvasInstance || !state.ctx) return;

    const width = state.canvasInstance.width;
    const height = state.canvasInstance.height;

    state.ctx.clearRect(0, 0, width, height);

    if (!state.audioBuffer) {
        state.ctx.strokeStyle = '#e2e8f0';
        state.ctx.lineWidth = 1;
        state.ctx.beginPath();
        state.ctx.moveTo(0, height / 2);
        state.ctx.lineTo(width, height / 2);
        state.ctx.stroke();
        return;
    }

    const numChannels = Math.min(2, state.audioBuffer.numberOfChannels);
    const totalVirtualWidth = width * state.zoomLevel;
    const samplesPerPixel = state.audioBuffer.length / totalVirtualWidth;
    const startSampleIdx = Math.floor(state.scrollOffset * samplesPerPixel);
    const currentTime = getCurrentTime();
    const currentVirtualPixel = (currentTime / state.audioBuffer.duration) * totalVirtualWidth;
    const displayPixel = currentVirtualPixel - state.scrollOffset;

    const channelHeights = numChannels === 1 ? [height] : [Math.round(height * state.channelSplitRatio), height - Math.round(height * state.channelSplitRatio)];
    const channelYOffsets = numChannels === 1 ? [0] : [0, channelHeights[0]];

    for (let c = 0; c < numChannels; c++) {
        const channelData = state.audioBuffer.getChannelData(c);
        const totalSamples = channelData.length;
        const channelHeight = channelHeights[c];
        const yOffset = channelYOffsets[c];
        const amp = channelHeight / 2;
        const baselineY = yOffset + amp;

        const drawParams: WaveformDrawParams = { width, channelHeight, yOffset, amp, samplesPerPixel, totalSamples, channelData, displayPixel, channelIndex: c };

        if (samplesPerPixel < 0.2) {
            drawMicroDetailWaveform({ ...drawParams, baselineY });
            continue;
        }

        if (samplesPerPixel <= 1) {
            drawMediumDetailWaveform(drawParams);
            continue;
        }

        drawMacroDetailWaveform(drawParams);
    }

    if (numChannels >= 2) {
        const dividerY = channelHeights[0];
        state.ctx.strokeStyle = '#94a3b8';
        state.ctx.lineWidth = 1;
        state.ctx.beginPath();
        state.ctx.moveTo(0, dividerY);
        state.ctx.lineTo(width, dividerY);
        state.ctx.stroke();
    }

    // Draw selection highlight overlay
    if (state.selectionStart !== state.selectionEnd) {
        const selectStartVirtualPixel = (state.selectionStart / state.audioBuffer.duration) * totalVirtualWidth;
        const selectEndVirtualPixel = (state.selectionEnd / state.audioBuffer.duration) * totalVirtualWidth;
        const startX = selectStartVirtualPixel - state.scrollOffset;
        const endX = selectEndVirtualPixel - state.scrollOffset;
        const x1 = Math.min(startX, endX);
        const x2 = Math.max(startX, endX);
        state.ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
        state.ctx.fillRect(Math.max(0, x1), 0, Math.min(width, x2) - Math.max(0, x1), height);
    }

    drawPlayhead(width, height, startSampleIdx, samplesPerPixel, displayPixel);

    const duration = state.audioBuffer.duration;
    const audioStartVirtualPixel = (state.trackStartOffset / duration) * totalVirtualWidth;
    const audioEndVirtualPixel = ((state.trackStartOffset + duration) / duration) * totalVirtualWidth;
    const edgeMap = { left: audioStartVirtualPixel, right: audioEndVirtualPixel } as const;

    for (const [edge, virtualPixel] of Object.entries(edgeMap)) {
        if (state.hoverEdge !== edge) continue;
        const x = virtualPixel - state.scrollOffset;
        if (x < 0 || x > width) continue;

        state.ctx.strokeStyle = '#FBBF24';
        state.ctx.lineWidth = 4;
        state.ctx.beginPath();
        state.ctx.moveTo(x, 0);
        state.ctx.lineTo(x, height);
        state.ctx.stroke();
    }

    if (state.isPlaying || state.isFadingIn || state.isFadingOut) {
        window.dispatchEvent(new CustomEvent('waveform-update'));
    }

    state.setRafPending(false);
}

// ---------------------------------------------------------------------------
// Throttled draw scheduler – coalesces multiple calls into one rAF frame
// ---------------------------------------------------------------------------

/**
 * Schedule a waveform draw on the next animation frame.
 * Multiple calls within the same frame are coalesced to a single draw,
 * eliminating redundant GPU work during rapid mousemove / wheel events.
 */
export function scheduleDrawWaveform(): void {
    if (state.rafPending) return;
    state.setRafPending(true);
    requestAnimationFrame(drawWaveform);
}

export function resizeCanvas() {
    if (!state.canvasInstance || !state.containerElement) return;
    state.canvasInstance.width = state.containerElement.clientWidth;
    state.canvasInstance.height = 316;
    clampScroll();
    drawWaveform();
}
