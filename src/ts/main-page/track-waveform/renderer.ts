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

import { clampScroll, getChannelBoundaries, getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations';
import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes';
import { drawMacroDetailWaveform, drawMediumDetailWaveform, drawMicroDetailWaveform, drawPlayhead } from '@/ts/main-page/track-waveform/renderer/shapes';
import { timeToPixel } from '@/ts/main-page/track-waveform/core/helpers';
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

    const numChannels = state.audioBuffer.numberOfChannels;
    const totalVirtualWidth = width * state.zoomLevel;
    const samplesPerPixel = state.audioBuffer.length / totalVirtualWidth;
    const currentTime = getCurrentTime();
    const displayPixel = timeToPixel(currentTime, state.audioBuffer.duration, totalVirtualWidth, state.scrollOffset);
    const channelBoundaries = getChannelBoundaries(numChannels, height, state.channelSplitRatio);

    for (let c = 0; c < numChannels; c++) {
        const channelData = state.audioBuffer.getChannelData(c);
        const totalSamples = channelData.length;
        const yOffset = channelBoundaries[c];
        const channelHeight = channelBoundaries[c + 1] - yOffset;
        if (channelHeight <= 0) continue;
        const amp = channelHeight / 2;
        const baselineY = yOffset + amp;

        const drawParams: WaveformDrawParams = { width, channelHeight, yOffset, amp, samplesPerPixel, totalSamples, channelData, displayPixel, channelIndex: c };

        state.ctx.save();
        state.ctx.beginPath();
        state.ctx.rect(0, yOffset, width, channelHeight);
        state.ctx.clip();

        if (samplesPerPixel < 1) {
            drawMicroDetailWaveform({ ...drawParams, baselineY });
        } else if (samplesPerPixel <= 1) {
            drawMediumDetailWaveform(drawParams);
        } else {
            drawMacroDetailWaveform(drawParams);
        }

        state.ctx.restore();
    }

    // Draw selection highlight overlay
    if (state.selectionStart !== state.selectionEnd) {
        const startX = timeToPixel(state.selectionStart, state.audioBuffer.duration, totalVirtualWidth, state.scrollOffset);
        const endX = timeToPixel(state.selectionEnd, state.audioBuffer.duration, totalVirtualWidth, state.scrollOffset);
        const x1 = Math.min(startX, endX);
        const x2 = Math.max(startX, endX);
        const visibleStart = Math.max(0, x1);
        const visibleEnd = Math.min(width, x2);
        if (visibleEnd > visibleStart) {
            state.ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
            state.ctx.fillRect(visibleStart, 0, visibleEnd - visibleStart, height);
            state.ctx.strokeStyle = 'rgba(37, 99, 235, 0.65)';
            state.ctx.lineWidth = 1;
            state.ctx.beginPath();
            state.ctx.moveTo(visibleStart + 0.5, 0);
            state.ctx.lineTo(visibleStart + 0.5, height);
            state.ctx.moveTo(visibleEnd - 0.5, 0);
            state.ctx.lineTo(visibleEnd - 0.5, height);
            state.ctx.stroke();
        }
    }

    for (let channel = 0; channel < numChannels; channel++) {
        const yOffset = channelBoundaries[channel];
        const channelHeight = channelBoundaries[channel + 1] - yOffset;
        const baselineY = yOffset + channelHeight / 2;
        state.ctx.strokeStyle = 'rgba(71, 85, 105, 0.32)';
        state.ctx.lineWidth = 1;
        state.ctx.beginPath();
        state.ctx.moveTo(0, Math.round(baselineY) + 0.5);
        state.ctx.lineTo(width, Math.round(baselineY) + 0.5);
        state.ctx.stroke();
    }

    for (let channel = 1; channel < numChannels; channel++) {
        const dividerY = channelBoundaries[channel];
        state.ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
        state.ctx.lineWidth = 1;
        state.ctx.beginPath();
        state.ctx.moveTo(0, dividerY + 0.5);
        state.ctx.lineTo(width, dividerY + 0.5);
        state.ctx.stroke();
    }

    drawPlayhead(width, height, displayPixel);

    const duration = state.audioBuffer.duration;
    const edgeMap = {
        left: timeToPixel(state.trackStartOffset, duration, totalVirtualWidth, state.scrollOffset),
        right: timeToPixel(state.trackStartOffset + duration, duration, totalVirtualWidth, state.scrollOffset),
    } as const;

    for (const [edge, virtualPixel] of Object.entries(edgeMap)) {
        if (state.hoverEdge !== edge) continue;
        const x = virtualPixel;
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
    const frameId = requestAnimationFrame(() => {
        state.setWaveformFrameId(0);
        drawWaveform();
    });
    state.setWaveformFrameId(frameId);
}

export function resizeCanvas() {
    if (!state.canvasInstance || !state.containerElement) return;
    state.canvasInstance.width = state.containerElement.clientWidth;
    state.canvasInstance.height = 316;
    clampScroll();
    drawWaveform();
}
