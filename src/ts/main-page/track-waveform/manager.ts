/**
 * manager.ts – TrackWaveform event orchestrator
 *
 * Performance changes:
 *  - All interaction-triggered redraws now use scheduleDrawWaveform() which
 *    coalesces to a single rAF per frame instead of calling drawWaveform() directly.
 *  - mousemove is throttled via the rafPending flag inside scheduleDrawWaveform,
 *    preventing O(60fps × drag) redundant canvas repaints.
 */

import { loadAudio, stop } from '@/ts/main-page/track-waveform/audio';
import { handleClick, handleKeyDown, handleWheel } from '@/ts/main-page/track-waveform/core';
import { resizeCanvas, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function initTrackWaveform(container: HTMLDivElement, onLoadingStatus?: (isLoading: boolean) => void): () => void {
    if (!container) return () => {};

    state.setContainerElement(container);
    state.setCanvasInstance(document.createElement('canvas'));
    state.canvasInstance!.className = 'w-full h-full';
    container.appendChild(state.canvasInstance!);
    state.setCtx(state.canvasInstance!.getContext('2d'));
    state.canvasInstance!.style.cursor = 'grab';

    loadAudio(onLoadingStatus);
    resizeCanvas();

    const handleResize = () => resizeCanvas();

    let isDraggingTrack = false;
    let dragStartX = 0;
    let initialTrackStartOffset = 0;
    let hasMoved = false;

    const handleMouseDown = (e: MouseEvent) => {
        if (!state.audioBuffer || !state.canvasInstance) return;

        isDraggingTrack = true;
        dragStartX = e.clientX;
        initialTrackStartOffset = state.trackStartOffset;
        hasMoved = false;
        state.canvasInstance.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!state.audioBuffer || !state.canvasInstance) return;

        const rect = state.canvasInstance.getBoundingClientRect();
        const width = state.canvasInstance.width;
        const totalVirtualWidth = width * state.zoomLevel;
        const duration = state.audioBuffer.duration;

        if (isDraggingTrack) {
            const deltaX = e.clientX - dragStartX;
            if (Math.abs(deltaX) > 3) hasMoved = true;
            const deltaSeconds = (deltaX / totalVirtualWidth) * duration;
            state.setTrackStartOffset(Math.max(0, initialTrackStartOffset + deltaSeconds));
            scheduleDrawWaveform();
            return;
        }

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const virtualX = x + state.scrollOffset;
        const audioStartVirtualPixel = (state.trackStartOffset / duration) * totalVirtualWidth;
        const audioEndVirtualPixel = ((state.trackStartOffset + duration) / duration) * totalVirtualWidth;

        const threshold = 12;
        let currentHover: 'left' | 'right' | null = null;
        if (Math.abs(virtualX - audioStartVirtualPixel) < threshold) currentHover = 'left';
        else if (Math.abs(virtualX - audioEndVirtualPixel) < threshold) currentHover = 'right';

        if (state.hoverEdge !== currentHover) {
            state.setHoverEdge(currentHover);
            scheduleDrawWaveform();
        }

        const numChannels = state.audioBuffer.numberOfChannels;
        const rectHeight = rect.height;

        if (currentHover) {
            state.canvasInstance.style.cursor = 'col-resize';
            state.setStatusRightText('Click and drag to resize the track.');
        } else if (y > rectHeight - 12) {
            state.canvasInstance.style.cursor = 'ns-resize';
            state.setStatusRightText('Click and drag to resize the track.');
        } else if (numChannels === 2 && Math.abs(y - rectHeight / 2) < 8) {
            state.canvasInstance.style.cursor = 'ns-resize';
            state.setStatusRightText('Click and drag to adjust relative size of stereo tracks, double-click to make heights equal.');
        } else {
            state.canvasInstance.style.cursor = 'grab';
            state.setStatusRightText('Click and drag to select audio.');
        }
    };

    const handleMouseUp = (e: MouseEvent) => {
        if (!isDraggingTrack) return;
        isDraggingTrack = false;

        // Compute cursor and status text on mouse up
        if (state.canvasInstance) {
            const rect = state.canvasInstance.getBoundingClientRect();
            const y = e.clientY - rect.top;
            const numChannels = state.audioBuffer?.numberOfChannels ?? 2;
            const rectHeight = rect.height;

            if (state.hoverEdge) {
                state.canvasInstance.style.cursor = 'col-resize';
                state.setStatusRightText('Click and drag to resize the track.');
            } else if (y > rectHeight - 12) {
                state.canvasInstance.style.cursor = 'ns-resize';
                state.setStatusRightText('Click and drag to resize the track.');
            } else if (numChannels === 2 && Math.abs(y - rectHeight / 2) < 8) {
                state.canvasInstance.style.cursor = 'ns-resize';
                state.setStatusRightText('Click and drag to adjust relative size of stereo tracks, double-click to make heights equal');
            } else {
                state.canvasInstance.style.cursor = 'grab';
                state.setStatusRightText('Click and drag to select audio.');
            }
        }

        if (!hasMoved) handleClick(e);
    };

    const handleMouseLeave = () => {
        if (!isDraggingTrack && state.hoverEdge) {
            state.setHoverEdge(null);
            scheduleDrawWaveform();
        }
        state.setStatusRightText('Click and drag to select audio.');
    };

    type ListenerTuple = [EventTarget, string, EventListener, (boolean | AddEventListenerOptions)?];

    const listeners: ListenerTuple[] = [
        [window, 'resize', handleResize],
        [window, 'keydown', handleKeyDown as EventListener],
        [container, 'wheel', handleWheel as EventListener, { passive: false }],
        [container, 'mousedown', handleMouseDown as EventListener],
        [window, 'mousemove', handleMouseMove as EventListener],
        [window, 'mouseup', handleMouseUp as EventListener],
        [container, 'mouseleave', handleMouseLeave as EventListener],
    ];

    listeners.forEach(([target, type, handler, options]) => target.addEventListener(type, handler, options));

    return () => {
        listeners.forEach(([target, type, handler, options]) => target.removeEventListener(type, handler, options));

        stop(true);

        state.setFadingIn(false);
        state.setFadingOut(false);

        cancelAnimationFrame(state.animationFrameId);

        if (state.canvasInstance && container.contains(state.canvasInstance)) container.removeChild(state.canvasInstance);

        state.setCanvasInstance(null);
        state.setCtx(null);
        state.setContainerElement(null);
        state.setWaveformCache(null);
        state.setCacheDirty(true);
    };
}
