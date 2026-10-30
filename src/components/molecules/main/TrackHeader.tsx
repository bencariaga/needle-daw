import AnchoredDropdown from '@/components/atoms/dropdown/AnchoredDropdown';
import { checkIcon, ellipsisIcon, penIcon } from '@/ts/icons';
import {
    canMakeStereoTrack,
    canSplitStereoTrack,
    canSwapStereoChannels,
    duplicateTrack,
    focusTrack,
    getTracks,
    makeStereoTrack,
    moveTrackDown,
    moveTrackToBottom,
    moveTrackToTop,
    moveTrackUp,
    removeTrack,
    renameTrack,
    selectTrack,
    selectTrackRange,
    splitStereoToMono,
    splitStereoTrackToPannedMono,
    swapStereoChannels,
    toggleTrackCollapsed,
    toggleTrackSelection,
} from '@/ts/project';
import { Icon } from '@iconify/react/offline';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';

interface TrackHeaderProps {
    trackId?: string;
    title?: string;
    isSelected?: boolean;
    isFocused?: boolean;
    isCollapsed?: boolean;
    isMenuOpen?: boolean;
    focusMenuOnOpen?: boolean;
    duration?: string;
    onOpenMenu?: (keyboard?: boolean) => void;
    onCloseMenu?: () => void;
    onDelete?: () => void;
    onDuplicate?: () => void;
}

export function TrackHeader({
    trackId,
    title = 'Audio Track',
    isSelected = true,
    isFocused = false,
    isCollapsed = false,
    isMenuOpen = false,
    focusMenuOnOpen = false,
    duration,
    onOpenMenu,
    onCloseMenu,
    onDelete,
    onDuplicate,
}: TrackHeaderProps) {
    const inputId = useId();
    const [isEditing, setIsEditing] = useState(false);
    const [nameText, setNameText] = useState(title);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const firstMenuItemRef = useRef<HTMLButtonElement>(null);
    const focusMenuOnOpenRef = useRef(false);
    const trackIndex = trackId ? getTracks().findIndex((track) => track.id === trackId) : -1;
    const trackCount = getTracks().length;
    const canSplitStereo = trackId ? canSplitStereoTrack(trackId) : false;
    const canSwapStereo = trackId ? canSwapStereoChannels(trackId) : false;
    const canJoinStereo = trackId ? canMakeStereoTrack(trackId) : false;

    useEffect(() => setNameText(title), [title]);

    useEffect(() => {
        if (!isMenuOpen || (!focusMenuOnOpen && !focusMenuOnOpenRef.current)) return;
        focusMenuOnOpenRef.current = false;
        const frame = requestAnimationFrame(() => firstMenuItemRef.current?.focus());
        return () => cancelAnimationFrame(frame);
    }, [focusMenuOnOpen, isMenuOpen]);

    const handleSave = () => {
        const trimmedName = nameText.trim();
        if (trackId && trimmedName) renameTrack(trackId, trimmedName);
        else setNameText(title);
        setIsEditing(false);
    };

    const handleTitleSelect = (event: MouseEvent<HTMLButtonElement>) => {
        if (!trackId) return;
        if (event.shiftKey) {
            selectTrackRange(trackId);
        } else if (event.ctrlKey || event.metaKey) {
            focusTrack(trackId);
            toggleTrackSelection(trackId);
        } else {
            selectTrack(trackId);
        }
    };

    const openMenu = (keyboard = false) => {
        focusMenuOnOpenRef.current = keyboard;
        onOpenMenu?.(keyboard);
    };

    const runMenuAction = (action: () => void, restoreFocus = true) => {
        onCloseMenu?.();
        action();
        if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
    };

    return (
        <div className={`track-header-bar ${isSelected ? 'border-b border-indigo-400/50' : 'opacity-80'} ${isFocused ? 'track-header-focused' : ''}`}>
            {isEditing ? (
                <div className="flex items-center gap-1">
                    <label htmlFor={inputId} className="sr-only">
                        Track name
                    </label>
                    <input
                        id={inputId}
                        name={`track-name-${trackId ?? 'audio'}`}
                        type="text"
                        autoComplete="off"
                        value={nameText}
                        onChange={(e) => setNameText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSave();
                            if (e.key === 'Escape') {
                                setNameText(title);
                                setIsEditing(false);
                            }
                        }}
                        autoFocus
                        className="h-5 rounded border border-gray-400 bg-white px-1 text-xs text-black outline-none"
                    />
                    <button type="button" title="Confirm Rename" onClick={handleSave} className="cursor-pointer text-green-700">
                        <Icon icon={checkIcon} className="text-xs" />
                    </button>
                </div>
            ) : (
                <div className="flex items-center gap-1.5">
                    <button type="button" className="track-header-title select-none" aria-label={`Select track ${title}`} aria-pressed={isSelected} onClick={handleTitleSelect}>
                        {title}
                    </button>
                    <button
                        type="button"
                        title="Rename Track"
                        aria-label={`Rename track ${title}`}
                        className="cursor-pointer opacity-40 hover:opacity-100"
                        onClick={() => setIsEditing(true)}>
                        <Icon icon={penIcon} className="text-[10px]" />
                    </button>
                </div>
            )}

            <div className="flex items-center gap-3">
                {duration && <span className="text-[10px] text-slate-400">{duration}</span>}
                {trackId && (
                    <button
                        ref={menuButtonRef}
                        type="button"
                        title="Track Menu"
                        aria-label={`Track menu for ${title}`}
                        aria-haspopup="menu"
                        aria-expanded={isMenuOpen}
                        className="track-menu-trigger"
                        onClick={() => isMenuOpen ? onCloseMenu?.() : openMenu()}>
                        <Icon icon={ellipsisIcon} />
                    </button>
                )}
            </div>

            {trackId && isMenuOpen && (
                <AnchoredDropdown anchorRef={menuButtonRef} className="track-menu" onClose={() => onCloseMenu?.()}>
                    <div role="menu" aria-label={`${title} track actions`}>
                        <button ref={firstMenuItemRef} type="button" role="menuitem" className="dropdown-menu-item" onClick={() => runMenuAction(() => setIsEditing(true), false)}>
                            Rename Track
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" onClick={() => runMenuAction(() => onDuplicate ? onDuplicate() : duplicateTrack(trackId), false)}>
                            Duplicate Track
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={trackIndex <= 0} onClick={() => runMenuAction(() => moveTrackUp(trackId))}>
                            Move Track Up
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={trackIndex < 0 || trackIndex >= trackCount - 1} onClick={() => runMenuAction(() => moveTrackDown(trackId))}>
                            Move Track Down
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={trackIndex <= 0} onClick={() => runMenuAction(() => moveTrackToTop(trackId))}>
                            Move Track to Top
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={trackIndex < 0 || trackIndex >= trackCount - 1} onClick={() => runMenuAction(() => moveTrackToBottom(trackId))}>
                            Move Track to Bottom
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" onClick={() => runMenuAction(() => toggleTrackCollapsed(trackId))}>
                            {isCollapsed ? 'Expand Track' : 'Collapse Track'}
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={!canJoinStereo} onClick={() => runMenuAction(() => makeStereoTrack(trackId))}>
                            Make Stereo Track
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={!canSplitStereo} onClick={() => runMenuAction(() => splitStereoTrackToPannedMono(trackId))}>
                            Split Stereo Track
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={!canSplitStereo} onClick={() => runMenuAction(() => splitStereoToMono(trackId))}>
                            Split Stereo to Mono
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item" disabled={!canSwapStereo} onClick={() => runMenuAction(() => swapStereoChannels(trackId))}>
                            Swap Stereo Channels
                        </button>
                        <button type="button" role="menuitem" className="dropdown-menu-item track-menu-delete" disabled={trackCount <= 1} onClick={() => runMenuAction(() => onDelete ? onDelete() : removeTrack(trackId), false)}>
                            Delete Track
                        </button>
                    </div>
                </AnchoredDropdown>
            )}
        </div>
    );
}
