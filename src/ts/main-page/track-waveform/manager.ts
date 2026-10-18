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
import { bindSelectionDragEvents, type SelectionDragBinding } from '@/ts/main-page/track-waveform/core/events/selection-drag';
import { clientXToClipTime, timeToPixel } from '@/ts/main-page/track-waveform/core/helpers/timeline';
import { isStereoDividerHit } from '@/ts/main-page/track-waveform/renderer/calculations';
import { clampScroll, resizeCanvas, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function initTrackWaveform(container: HTMLDivElement, onLoadingStatus?: (isLoading: boolean) => void, signal?: AbortSignal): () => void {
    if (!container) return () => {};

    state.setContainerElement(container);
    const canvas = document.createElement('canvas');
    state.setCanvasInstance(canvas);
    canvas.className = 'w-full h-full';
    container.appendChild(canvas);
    state.setCtx(canvas.getContext('2d'));
    canvas.style.cursor = 'grab';

    loadAudio(onLoadingStatus, signal);
    resizeCanvas();

    const handleResize = () => resizeCanvas();

    let isDraggingTrack = false;
    let isDraggingDivider = false;
    let selectionDrag: SelectionDragBinding;
    let dragStartX = 0;
    let initialTrackStartOffset = 0;
    let hasMoved = false;

    const handleMouseDown = (e: MouseEvent): boolean => {
        if (!state.audioBuffer || !state.canvasInstance) return false;

        const rect = state.canvasInstance.getBoundingClientRect();
        const y = e.clientY - rect.top;
        const numChannels = state.audioBuffer.numberOfChannels;
        if (isStereoDividerHit(numChannels, y, rect.height, state.channelSplitRatio, 8)) {
            isDraggingDivider = true;
            hasMoved = true;
            return false;
        }

        const width = state.canvasInstance.width;
        const totalVirtualWidth = width * state.zoomLevel;
        const duration = state.audioBuffer.duration;
        const x = e.clientX - rect.left;
        const audioStartPixel = timeToPixel(state.trackStartOffset, duration, totalVirtualWidth, state.scrollOffset);
        const audioEndPixel = timeToPixel(state.trackStartOffset + duration, duration, totalVirtualWidth, state.scrollOffset);

        // If clicking on left or right clip boundary, initiate track drag
        if (Math.abs(x - audioStartPixel) < 12 || Math.abs(x - audioEndPixel) < 12) {
            isDraggingTrack = true;
            dragStartX = e.clientX;
            initialTrackStartOffset = state.trackStartOffset;
            hasMoved = false;
            state.canvasInstance.style.cursor = 'col-resize';
            return false;
        }

        // Otherwise, click/drag to select audio range (Audacity standard behavior)
        dragStartX = e.clientX;
        hasMoved = false;
        const clickTime = clientXToClipTime(
            e.clientX,
            rect.left,
            rect.width,
            width,
            duration,
            totalVirtualWidth,
            state.scrollOffset,
            state.trackStartOffset,
        );
        state.setSelectionStart(clickTime);
        state.setSelectionEnd(clickTime);
        state.setPauseTime(clickTime);
        scheduleDrawWaveform();
        return true;
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!state.audioBuffer || !state.canvasInstance) return;
        if (selectionDrag.isSelecting) return;

        const rect = state.canvasInstance.getBoundingClientRect();
        const width = state.canvasInstance.width;
        const totalVirtualWidth = width * state.zoomLevel;
        const duration = state.audioBuffer.duration;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rectHeight = rect.height;
        const numChannels = state.audioBuffer.numberOfChannels;

        if (isDraggingDivider && numChannels >= 2) {
            const ratio = Math.max(0.15, Math.min(0.85, y / rectHeight));
            state.setChannelSplitRatio(ratio);
            scheduleDrawWaveform();
            return;
        }

        if (isDraggingTrack) {
            const deltaX = e.clientX - dragStartX;
            if (Math.abs(deltaX) > 3) hasMoved = true;
            const deltaSeconds = (deltaX / totalVirtualWidth) * duration;
            state.setTrackStartOffset(Math.max(0, initialTrackStartOffset + deltaSeconds));
            clampScroll();
            scheduleDrawWaveform();
            return;
        }

        const audioStartPixel = timeToPixel(state.trackStartOffset, duration, totalVirtualWidth, state.scrollOffset);
        const audioEndPixel = timeToPixel(state.trackStartOffset + duration, duration, totalVirtualWidth, state.scrollOffset);

        const threshold = 12;
        let currentHover: 'left' | 'right' | null = null;
        if (Math.abs(x - audioStartPixel) < threshold) currentHover = 'left';
        else if (Math.abs(x - audioEndPixel) < threshold) currentHover = 'right';

        if (state.hoverEdge !== currentHover) {
            state.setHoverEdge(currentHover);
            scheduleDrawWaveform();
        }

        if (currentHover) {
            state.canvasInstance.style.cursor = 'col-resize';
            state.setStatusRightText('Click and drag to move audio clip.');
        } else if (isStereoDividerHit(numChannels, y, rectHeight, state.channelSplitRatio, 8)) {
            state.canvasInstance.style.cursor = 'row-resize';
            state.setStatusRightText('Click and drag to adjust relative size of stereo tracks, double-click to make heights equal.');
        } else {
            state.canvasInstance.style.cursor = 'crosshair';
            state.setStatusRightText('Click and drag to select audio.');
        }
    };

    const handleDblClick = (e: MouseEvent) => {
        if (!state.audioBuffer || !state.canvasInstance) return;
        const rect = state.canvasInstance.getBoundingClientRect();
        const y = e.clientY - rect.top;
        if (isStereoDividerHit(state.audioBuffer.numberOfChannels, y, rect.height, state.channelSplitRatio, 8)) {
            state.setChannelSplitRatio(0.5);
            scheduleDrawWaveform();
        }
    };

    const handleMouseUp = (e: MouseEvent) => {
        if (isDraggingDivider) {
            isDraggingDivider = false;
            return;
        }

        if (isDraggingTrack) {
            isDraggingTrack = false;
            if (!hasMoved) handleClick(e);
            return;
        }
    };

    const handleMouseLeave = () => {
        isDraggingDivider = false;
        if (!isDraggingTrack && state.hoverEdge) {
            state.setHoverEdge(null);
            scheduleDrawWaveform();
        }
        state.setStatusRightText('Click and drag to select audio.');
    };

    selectionDrag = bindSelectionDragEvents(container, window, {
        onStart: handleMouseDown,
        onMove: (e) => {
            if (!state.audioBuffer || !state.canvasInstance) return;
            const rect = state.canvasInstance.getBoundingClientRect();
            const width = state.canvasInstance.width;
            const totalVirtualWidth = width * state.zoomLevel;
            const currentTime = clientXToClipTime(
                e.clientX,
                rect.left,
                rect.width,
                width,
                state.audioBuffer.duration,
                totalVirtualWidth,
                state.scrollOffset,
                state.trackStartOffset,
            );
            state.setSelectionEnd(currentTime);
            scheduleDrawWaveform();
        },
        onFinish: (e, moved) => {
            window.dispatchEvent(new CustomEvent('waveform-update'));
            if (!moved) handleClick(e);
        },
        onLeave: handleMouseLeave,
    });

    type ListenerTuple = [EventTarget, string, EventListener, (boolean | AddEventListenerOptions)?];

    const listeners: ListenerTuple[] = [
        [window, 'resize', handleResize],
        [window, 'keydown', handleKeyDown as EventListener],
        [container, 'wheel', handleWheel as EventListener, { passive: false }],
        [container, 'dblclick', handleDblClick as EventListener],
        [window, 'mousemove', handleMouseMove as EventListener],
        [window, 'mouseup', handleMouseUp as EventListener],
    ];

    listeners.forEach(([target, type, handler, options]) => target.addEventListener(type, handler, options));

    return () => {
        selectionDrag.dispose();
        listeners.forEach(([target, type, handler, options]) => target.removeEventListener(type, handler, options));

        if (container.contains(canvas)) container.removeChild(canvas);
        if (state.canvasInstance !== canvas) return;

        stop(true);
        state.setFadingIn(false);
        state.setFadingOut(false);
        cancelAnimationFrame(state.animationFrameId);
        cancelAnimationFrame(state.waveformFrameId);
        state.setAnimationFrameId(0);
        state.setWaveformFrameId(0);
        state.setRafPending(false);
        state.setCanvasInstance(null);
        state.setCtx(null);
        state.setContainerElement(null);
        state.setWaveformCache(null);
        state.setCacheDirty(true);
    };
}
