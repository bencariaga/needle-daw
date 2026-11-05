/**
 * manager.ts – TrackWaveform event orchestrator
 *
 * Performance changes:
 *  - All interaction-triggered redraws now use scheduleDrawWaveform() which
 *    coalesces to a single rAF per frame instead of calling drawWaveform() directly.
 *  - mousemove is throttled via the rafPending flag inside scheduleDrawWaveform,
 *    preventing O(60fps × drag) redundant canvas repaints.
 */

import { loadAudio } from '@/ts/main-page/track-waveform/audio';
import { handleClick, handleKeyDown, handleWheel } from '@/ts/main-page/track-waveform/core';
import { bindSelectionDragEvents, type SelectionDragBinding } from '@/ts/main-page/track-waveform/core/events/selection-drag';
import { beginSelectedTrackPositionChange } from '@/ts/project';
import { clientXToTimelineTime, timeToPixel } from '@/ts/main-page/track-waveform/core/helpers/timeline';
import { isStereoDividerHit } from '@/ts/main-page/track-waveform/renderer/calculations';
import { resizeCanvas, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function initTrackWaveform(
    container: HTMLDivElement,
    onLoadingStatus?: (isLoading: boolean) => void,
    signal?: AbortSignal,
    onChannelSplitRatioCommit?: (ratio: number) => void,
): () => void {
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
    let dragSecondsPerCssPixel = 0;
    let trackPositionChange: ReturnType<typeof beginSelectedTrackPositionChange> = null;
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
        const x = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * width : 0;
        const edgeThreshold = rect.width > 0 ? (12 * width) / rect.width : 12;
        const audioStartPixel = timeToPixel(state.trackStartOffset, duration, totalVirtualWidth, state.scrollOffset);
        const audioEndPixel = timeToPixel(state.trackStartOffset + duration, duration, totalVirtualWidth, state.scrollOffset);

        // If clicking on left or right clip boundary, initiate track drag
        if (Math.abs(x - audioStartPixel) < edgeThreshold || Math.abs(x - audioEndPixel) < edgeThreshold) {
            isDraggingTrack = true;
            dragStartX = e.clientX;
            dragSecondsPerCssPixel = duration / (rect.width * state.zoomLevel);
            trackPositionChange = beginSelectedTrackPositionChange();
            hasMoved = false;
            state.canvasInstance.style.cursor = 'col-resize';
            return false;
        }

        // Otherwise, click/drag to select audio range (Audacity standard behavior)
        dragStartX = e.clientX;
        hasMoved = false;
        const clickTime = clientXToTimelineTime(e.clientX, rect.left, rect.width, width, duration, totalVirtualWidth, state.scrollOffset);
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
        const x = rect.width > 0 ? ((e.clientX - rect.left) / rect.width) * width : 0;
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
            trackPositionChange?.moveBy(deltaX * dragSecondsPerCssPixel);
            scheduleDrawWaveform();
            return;
        }

        const audioStartPixel = timeToPixel(state.trackStartOffset, duration, totalVirtualWidth, state.scrollOffset);
        const audioEndPixel = timeToPixel(state.trackStartOffset + duration, duration, totalVirtualWidth, state.scrollOffset);

        const threshold = rect.width > 0 ? (12 * width) / rect.width : 12;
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
            onChannelSplitRatioCommit?.(0.5);
            scheduleDrawWaveform();
        }
    };

    const handleMouseUp = (e: MouseEvent) => {
        if (isDraggingDivider) {
            isDraggingDivider = false;
            onChannelSplitRatioCommit?.(state.channelSplitRatio);
            return;
        }

        if (isDraggingTrack) {
            isDraggingTrack = false;
            trackPositionChange?.commit();
            trackPositionChange = null;
            if (!hasMoved) handleClick(e);
            return;
        }
    };

    const handleMouseLeave = () => {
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
            const currentTime = clientXToTimelineTime(e.clientX, rect.left, rect.width, width, state.audioBuffer.duration, totalVirtualWidth, state.scrollOffset);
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

        cancelAnimationFrame(state.waveformFrameId);
        state.setWaveformFrameId(0);
        state.setRafPending(false);
        state.setCanvasInstance(null);
        state.setCtx(null);
        state.setContainerElement(null);
        state.setWaveformCache(null);
        state.setCacheDirty(true);
    };
}
