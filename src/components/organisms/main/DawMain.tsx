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
    removeTrack,
    selectTrack,
    selectTrackRange,
    toggleTrackCollapsed,
    toggleTrackSelection,
    type TrackModel,
} from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { memo, useEffect, useRef, useState, type KeyboardEvent } from 'react';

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
    audioBuffer?: AudioBuffer | null;
    startOffset: number;
    isFirstTrack: boolean;
    tracks: TrackModel[];
    setRowRef: (trackId: string, element: HTMLDivElement | null) => void;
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
    audioBuffer,
    startOffset,
    isFirstTrack,
    tracks,
    setRowRef,
    onFocusRow,
    onOpenMenu,
    onCloseMenu,
    onDelete,
    onDuplicate,
}: DawTrackRowProps) {
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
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
            className={`daw-track-row ${isSelected ? 'daw-track-row-selected' : ''} ${isFocused ? 'daw-track-row-focused' : ''}`}
            ref={(element) => setRowRef(trackId, element)}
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
                canDelete={tracks.length > 1}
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
                    <TrackWaveform audioBuffer={audioBuffer ?? null} startOffset={startOffset} isSelected={isFocused} />
                ) : (
                    <div className="flex flex-1 items-center justify-center bg-slate-900/30 p-4 text-xs text-slate-400" role="status">
                        No audio in this track. Import audio to add a playable track.
                    </div>
                ))}
            </div>
        </div>
    );
});

export default function DawMain() {
    const [tracks, setTracks] = useState<TrackModel[]>(() => getTracks());
    const [focusedTrackId, setFocusedTrackId] = useState<string | null>(() => getProject().focusedTrackId);
    const [openMenu, setOpenMenu] = useState<{ trackId: string; keyboard: boolean } | null>(null);
    const rowRefs = useRef(new Map<string, HTMLDivElement>());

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

    return (
        <main className="daw-main flex flex-col gap-2 overflow-y-auto p-2">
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
                    isMenuOpen={openMenu?.trackId === track.id}
                    focusMenuOnOpen={Boolean(openMenu && openMenu.trackId === track.id && openMenu.keyboard)}
                    audioBuffer={track.audioBuffer}
                    startOffset={track.startOffset}
                    isFirstTrack={index === 0}
                    tracks={tracks}
                    setRowRef={setRowRef}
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
