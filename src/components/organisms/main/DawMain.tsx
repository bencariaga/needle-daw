import { TrackHeader, TrackWaveform } from '@/components/molecules/main';
import { DawSidebar } from '@/components/organisms/main';
import { plusIcon } from '@/ts/icons';
import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import * as state from '@/ts/main-page/track-waveform/state';
import {
    addTrack,
    duplicateTrack,
    focusTrack,
    getProject,
    getTracks,
    moveTrack,
    removeTrack,
    selectTrack,
    selectTrackRange,
    setTrackHeight,
    toggleTrackCollapsed,
    toggleTrackSelection,
    DEFAULT_TRACK_HEIGHT,
    MAX_TRACK_HEIGHT,
    MIN_TRACK_HEIGHT,
    type TrackModel,
} from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { memo, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';

interface TrackDropIndicator {
    trackId: string;
    position: 'before' | 'after';
}

interface TrackHeightPreview {
    trackId: string;
    height: number;
}

interface TrackDragInteraction {
    trackId: string;
    pointerId: number;
    startY: number;
    isDragging: boolean;
    destinationIndex: number;
}

interface TrackResizeInteraction {
    trackId: string;
    pointerId: number;
    startY: number;
    startHeight: number;
    height: number;
}

interface DawTrackRowProps {
    trackId: string;
    name: string;
    gainDb: number;
    pan: number;
    muted: boolean;
    soloed: boolean;
    isSelected: boolean;
    isFocused: boolean;
    isCollapsed: boolean;
    isMenuOpen: boolean;
    focusMenuOnOpen: boolean;
    trackHeight: number;
    channelSplitRatio: number;
    isDropBefore: boolean;
    isDropAfter: boolean;
    audioBuffer?: AudioBuffer | null;
    startOffset: number;
    isFirstTrack: boolean;
    tracks: TrackModel[];
    setRowRef: (trackId: string, element: HTMLDivElement | null) => void;
    onTrackDragStart: (trackId: string, event: ReactPointerEvent<HTMLButtonElement>) => void;
    onTrackResizeStart: (trackId: string, event: ReactPointerEvent<HTMLDivElement>) => void;
    onAdjustTrackHeight: (trackId: string, delta: number) => void;
    onFocusRow: (trackId: string) => void;
    onOpenMenu: (trackId: string, keyboard?: boolean) => void;
    onCloseMenu: () => void;
    onDelete: (trackId: string) => void;
    onDuplicate: (trackId: string) => void;
}

const DawTrackRow = memo(function DawTrackRow({
    trackId,
    name,
    gainDb,
    pan,
    muted,
    soloed,
    isSelected,
    isFocused,
    isCollapsed,
    isMenuOpen,
    focusMenuOnOpen,
    trackHeight,
    channelSplitRatio,
    isDropBefore,
    isDropAfter,
    audioBuffer,
    startOffset,
    isFirstTrack,
    tracks,
    setRowRef,
    onTrackDragStart,
    onTrackResizeStart,
    onAdjustTrackHeight,
    onFocusRow,
    onOpenMenu,
    onCloseMenu,
    onDelete,
    onDuplicate,
}: DawTrackRowProps) {
    const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
        const target = event.target as HTMLElement;
        if (target.closest('input, textarea, select, [contenteditable="true"], [role="slider"]')) return;
        if (target.closest('.track-menu')) return;

        if (event.shiftKey && event.key.toLowerCase() === 'm') {
            event.preventDefault();
            onOpenMenu(trackId, true);
            return;
        }
        const isRowTarget = target === event.currentTarget;
        if (event.key === 'Enter' && isRowTarget) {
            event.preventDefault();
            toggleTrackSelection(trackId);
            return;
        }
        if (!isRowTarget && !target.closest('button')) return;
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

        const index = tracks.findIndex((track) => track.id === trackId);
        const nextIndex = index + (event.key === 'ArrowDown' ? 1 : -1);
        const nextTrack = tracks[nextIndex];
        if (!nextTrack) return;
        event.preventDefault();
        if (event.shiftKey) selectTrackRange(nextTrack.id);
        else focusTrack(nextTrack.id);
        onFocusRow(nextTrack.id);
    };

    return (
        <div
            className={`daw-track-row ${isSelected ? 'daw-track-row-selected' : ''} ${isFocused ? 'daw-track-row-focused' : ''} ${isDropBefore ? 'daw-track-row-drop-before' : ''} ${isDropAfter ? 'daw-track-row-drop-after' : ''}`}
            ref={(element) => setRowRef(trackId, element)}
            style={{ height: isCollapsed ? 48 : trackHeight, minHeight: isCollapsed ? 48 : trackHeight }}
            data-track-id={trackId}
            data-has-audio={Boolean(audioBuffer)}
            data-collapsed={isCollapsed}
            role="group"
            aria-label={`${name}${isSelected ? ', selected' : ''}${isFocused ? ', focused' : ''}`}
            tabIndex={0}
            onFocus={(event) => {
                if (event.target === event.currentTarget) focusTrack(trackId);
            }}
            onKeyDown={handleKeyDown}>
            <DawSidebar
                trackId={trackId}
                trackTitle={name}
                trackGainDb={gainDb}
                trackPan={pan}
                trackMuted={muted}
                trackSoloed={soloed}
                isCollapsed={isCollapsed}
                isFocused={isFocused}
                canDelete={tracks.length > 1}
                channelCount={audioBuffer?.numberOfChannels ?? 2}
                channelSplitRatio={channelSplitRatio}
                onTrackDragStart={(event) => onTrackDragStart(trackId, event)}
                onSelectTrack={() => selectTrack(trackId)}
                onToggleCollapsed={() => toggleTrackCollapsed(trackId)}
                onDelete={() => onDelete(trackId)}
            />

            <div className="daw-main-track-container flex flex-1 flex-col">
                <TrackHeader
                    trackId={trackId}
                    title={name}
                    isSelected={isSelected}
                    isFocused={isFocused}
                    isCollapsed={isCollapsed}
                    isMenuOpen={isMenuOpen}
                    focusMenuOnOpen={focusMenuOnOpen}
                    duration={audioBuffer ? `${audioBuffer.duration.toFixed(2)} s · ${audioBuffer.numberOfChannels === 1 ? 'Mono' : `${audioBuffer.numberOfChannels} channels`}` : 'No audio'}
                    onOpenMenu={(keyboard) => onOpenMenu(trackId, keyboard)}
                    onCloseMenu={onCloseMenu}
                    onDelete={() => onDelete(trackId)}
                    onDuplicate={() => onDuplicate(trackId)}
                />
                {!isCollapsed && (audioBuffer || (isFirstTrack && isFocused) ? (
                    <TrackWaveform
                        audioBuffer={audioBuffer ?? null}
                        startOffset={startOffset}
                        isSelected={isFocused}
                        trackId={trackId}
                        channelSplitRatio={channelSplitRatio}
                    />
                ) : (
                    <div className="flex flex-1 items-center justify-center bg-slate-900/30 p-4 text-xs text-slate-400" role="status">
                        No audio in this track. Import audio to add a playable track.
                    </div>
                ))}
            </div>
            {!isCollapsed && (
                <div
                    className="track-height-resize-handle"
                    role="separator"
                    aria-label={`Resize track ${name} height`}
                    aria-orientation="horizontal"
                    aria-valuemin={MIN_TRACK_HEIGHT}
                    aria-valuemax={MAX_TRACK_HEIGHT}
                    aria-valuenow={trackHeight}
                    tabIndex={0}
                    onPointerDown={(event) => onTrackResizeStart(trackId, event)}
                    onKeyDown={(event) => {
                        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
                        event.preventDefault();
                        event.stopPropagation();
                        onAdjustTrackHeight(trackId, event.key === 'ArrowUp' ? 10 : -10);
                    }}
                />
            )}
        </div>
    );
});

export default function DawMain() {
    const [tracks, setTracks] = useState<TrackModel[]>(() => getTracks());
    const [focusedTrackId, setFocusedTrackId] = useState<string | null>(() => getProject().focusedTrackId);
    const [openMenu, setOpenMenu] = useState<{ trackId: string; keyboard: boolean } | null>(null);
    const [draggedTrackId, setDraggedTrackId] = useState<string | null>(null);
    const [dropIndicator, setDropIndicator] = useState<TrackDropIndicator | null>(null);
    const [trackResizePreview, setTrackResizePreview] = useState<TrackHeightPreview | null>(null);
    const rowRefs = useRef(new Map<string, HTMLDivElement>());
    const trackDragRef = useRef<TrackDragInteraction | null>(null);
    const trackResizeRef = useRef<TrackResizeInteraction | null>(null);

    useEffect(() => {
        const handler = () => {
            const project = getProject();
            setTracks([...project.tracks]);
            setFocusedTrackId(project.focusedTrackId);
        };
        window.addEventListener('project-update', handler);
        return () => {
            window.removeEventListener('project-update', handler);
            if (state.isPlaying || state.isFadingOut) stop(true);
        };
    }, []);

    useEffect(() => {
        const handlePointerMove = (event: PointerEvent) => {
            const drag = trackDragRef.current;
            if (drag && drag.pointerId === event.pointerId) {
                if (!drag.isDragging && Math.abs(event.clientY - drag.startY) < 5) return;
                event.preventDefault();
                if (!drag.isDragging) {
                    drag.isDragging = true;
                    setDraggedTrackId(drag.trackId);
                }

                const orderedTracks = getTracks();
                const remainingTracks = orderedTracks.filter((track) => track.id !== drag.trackId);
                const insertionIndex = remainingTracks.findIndex((track) => {
                    const row = rowRefs.current.get(track.id);
                    if (!row) return false;
                    const rect = row.getBoundingClientRect();
                    return event.clientY < rect.top + rect.height / 2;
                });
                const targetIndex = insertionIndex < 0 ? remainingTracks.length : insertionIndex;
                drag.destinationIndex = Math.min(targetIndex, orderedTracks.length - 1);
                const targetTrack = remainingTracks[targetIndex];
                setDropIndicator(targetTrack
                    ? { trackId: targetTrack.id, position: 'before' }
                    : remainingTracks.length
                        ? { trackId: remainingTracks[remainingTracks.length - 1]!.id, position: 'after' }
                        : null);
            }

            const resize = trackResizeRef.current;
            if (resize && resize.pointerId === event.pointerId) {
                event.preventDefault();
                resize.height = Math.round(Math.max(MIN_TRACK_HEIGHT, Math.min(MAX_TRACK_HEIGHT, resize.startHeight + event.clientY - resize.startY)));
                setTrackResizePreview({ trackId: resize.trackId, height: resize.height });
            }
        };

        const finishPointerInteraction = (event: PointerEvent, commit: boolean) => {
            const drag = trackDragRef.current;
            if (drag && drag.pointerId === event.pointerId) {
                trackDragRef.current = null;
                setDraggedTrackId(null);
                setDropIndicator(null);
                if (commit && drag.isDragging) moveTrack(drag.trackId, drag.destinationIndex);
            }

            const resize = trackResizeRef.current;
            if (resize && resize.pointerId === event.pointerId) {
                trackResizeRef.current = null;
                setTrackResizePreview(null);
                if (commit) setTrackHeight(resize.trackId, resize.height);
            }
        };

        const handlePointerUp = (event: PointerEvent) => finishPointerInteraction(event, true);
        const handlePointerCancel = (event: PointerEvent) => finishPointerInteraction(event, false);
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            if (!trackDragRef.current && !trackResizeRef.current) return;
            event.preventDefault();
            trackDragRef.current = null;
            trackResizeRef.current = null;
            setDraggedTrackId(null);
            setDropIndicator(null);
            setTrackResizePreview(null);
        };

        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerCancel);
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('pointerup', handlePointerUp);
            window.removeEventListener('pointercancel', handlePointerCancel);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const focusRow = (trackId: string) => {
        rowRefs.current.get(trackId)?.focus();
    };

    const setRowRef = (trackId: string, element: HTMLDivElement | null) => {
        if (element) rowRefs.current.set(trackId, element);
        else rowRefs.current.delete(trackId);
    };

    const closeTrackMenu = () => setOpenMenu(null);

    const handleDeleteTrack = (trackId: string) => {
        const index = tracks.findIndex((track) => track.id === trackId);
        if (index < 0 || tracks.length <= 1) return;
        const currentFocusId = getProject().focusedTrackId;
        const focusId = currentFocusId !== trackId ? currentFocusId : tracks[index + 1]?.id ?? tracks[index - 1]?.id;
        closeTrackMenu();
        removeTrack(trackId);
        if (focusId) requestAnimationFrame(() => focusRow(focusId));
    };

    const handleDuplicateTrack = (trackId: string) => {
        closeTrackMenu();
        const duplicate = duplicateTrack(trackId);
        if (duplicate) requestAnimationFrame(() => focusRow(duplicate.id));
    };

    const openTrackMenu = (trackId: string, keyboard = false) => {
        setOpenMenu({ trackId, keyboard });
    };

    const beginTrackDrag = (trackId: string, event: ReactPointerEvent<HTMLButtonElement>) => {
        if (event.button !== 0 || getTracks().length < 2) return;
        event.preventDefault();
        event.stopPropagation();
        trackResizeRef.current = null;
        trackDragRef.current = {
            trackId,
            pointerId: event.pointerId,
            startY: event.clientY,
            isDragging: false,
            destinationIndex: getTracks().findIndex((track) => track.id === trackId),
        };
    };

    const beginTrackResize = (trackId: string, event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        trackDragRef.current = null;
        const currentHeight = event.currentTarget.closest<HTMLElement>('.daw-track-row')?.getBoundingClientRect().height ?? DEFAULT_TRACK_HEIGHT;
        trackResizeRef.current = {
            trackId,
            pointerId: event.pointerId,
            startY: event.clientY,
            startHeight: currentHeight,
            height: currentHeight,
        };
    };

    const adjustTrackHeight = (trackId: string, delta: number) => {
        const track = getTracks().find((candidate) => candidate.id === trackId);
        if (track) setTrackHeight(trackId, (track.height ?? DEFAULT_TRACK_HEIGHT) + delta);
    };

    return (
        <main className={`daw-main flex flex-col gap-2 overflow-y-auto p-2 ${draggedTrackId ? 'daw-main-track-dragging' : ''}`}>
            {tracks.map((track, index) => (
                <DawTrackRow
                    key={track.id}
                    trackId={track.id}
                    name={track.name}
                    gainDb={track.gainDb}
                    pan={track.pan}
                    muted={track.muted}
                    soloed={track.soloed}
                    isSelected={track.isSelected}
                    isFocused={focusedTrackId === track.id}
                    isCollapsed={track.collapsed}
                    channelSplitRatio={track.channelSplitRatio ?? 0.5}
                    trackHeight={trackResizePreview?.trackId === track.id ? trackResizePreview.height : track.height ?? DEFAULT_TRACK_HEIGHT}
                    isDropBefore={dropIndicator?.trackId === track.id && dropIndicator.position === 'before'}
                    isDropAfter={dropIndicator?.trackId === track.id && dropIndicator.position === 'after'}
                    isMenuOpen={openMenu?.trackId === track.id}
                    focusMenuOnOpen={Boolean(openMenu && openMenu.trackId === track.id && openMenu.keyboard)}
                    audioBuffer={track.audioBuffer}
                    startOffset={track.startOffset}
                    isFirstTrack={index === 0}
                    tracks={tracks}
                    setRowRef={setRowRef}
                    onTrackDragStart={beginTrackDrag}
                    onTrackResizeStart={beginTrackResize}
                    onAdjustTrackHeight={adjustTrackHeight}
                    onFocusRow={focusRow}
                    onOpenMenu={openTrackMenu}
                    onCloseMenu={closeTrackMenu}
                    onDelete={handleDeleteTrack}
                    onDuplicate={handleDuplicateTrack}
                />
            ))}

            <div className="flex items-center px-2 py-1">
                <button title="Add Audio Track" onClick={() => addTrack()} className="flex cursor-pointer items-center gap-1.5 rounded border border-slate-600 bg-slate-700/80 px-3 py-1 text-xs text-slate-200 transition hover:bg-slate-600 hover:text-white">
                    <Icon icon={plusIcon} className="text-sm" />
                    <span>Add Track</span>
                </button>
            </div>
        </main>
    );
}
