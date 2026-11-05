import { canPasteToSelectedTracks, copySelection, cutSelection, deleteSelection, hasAudioEditSelection, paste, redo, startRecording, stopRecording, undo } from '@/ts/main-page/track-waveform/audio';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio/import';
import { play, stop } from '@/ts/main-page/track-waveform/audio/playback';
import { scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import {
    addTrack,
    canDuplicateSelectedTracks,
    canRemoveSelectedTracks,
    duplicateSelectedTracks,
    exportMixdown,
    newProject,
    openProjectFile,
    removeSelectedTracks,
    saveProjectFile,
    toggleSelectedTracksMute,
    toggleSelectedTracksSolo,
} from '@/ts/project';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function MenuButtonGroup() {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
    const wrapperRefs = useRef(new Map<string, HTMLDivElement>());
    const dropdownRefs = useRef(new Map<string, HTMLDivElement>());
    const [dropdownPosition, setDropdownPosition] = useState<{ left: number; top: number; maxHeight: number } | null>(null);

    const menuData: Record<string, string[]> = {
        File: ['New (Ctrl + N)', 'Open (Ctrl + O)', 'Open Recent File (Ctrl + Shift + O)', 'Recent Files (Ctrl + R)', 'Save (Ctrl + S)', 'Save As (Ctrl + Shift + S)', 'Import (Ctrl + I)', 'Export (Ctrl + E)', 'Close Project (Ctrl + W)', 'Quit Needle DAW (Ctrl + Q)'],
        Edit: ['Undo (Ctrl + Z)', 'Redo (Ctrl + Y)', 'Cut (Ctrl + X)', 'Delete (Ctrl + Shift + D)', 'Copy (Ctrl + C)', 'Paste (Ctrl + V)', 'Duplicate (Ctrl + D)', 'Recent Actions (Ctrl + Shift + R)', 'Metadata Editor (Ctrl + M)', 'Preferences (Ctrl + Shift + P)'],
        Select: ['All (Ctrl + A)', 'None (Ctrl + Shift + N)', 'Channels (Ctrl + Shift + C)', 'Tracks (Ctrl + T)', 'Keyframes (Ctrl + K)'],
        View: ['Plugin Manager (Ctrl + Shift + E)', 'Zoom In (Ctrl + [+])', 'Zoom Out (Ctrl + [-])', 'Zoom Percentage (Ctrl + Shift + 5)', 'Fit to Width (Ctrl + F)', 'Waveform View (Ctrl + Shift + W)', 'Show/Hide Keybindings (Ctrl + Shift + K)', 'Theme (Ctrl + Shift + T)'],
        Transport: ['Start', 'Stop', 'Pause', 'Skip to Start', 'Skip to End', 'Record'],
        Tracks: ['Add New (Alt + N)', 'Mix (Alt + M)', 'Remove (Alt + R)', 'Mute/Unmute (Alt + U)', 'Solo (Alt + S)', 'Pan (Alt + P)', 'Align (Alt + A)', 'Sort (Alt + O)', 'Sync (Alt + Y)'],
        Generate: ['Silence', 'Tone', 'Noise', 'Pluck', 'Rhythm Track'],
        Effect: ['Plugin Manager', 'Equalizer', 'Compressor', 'Time Warp', 'Tape Stop / Start', 'Get More Effects', 'Repeat Last Effect', 'Amplify', 'Fade In', 'Fade Out', 'Invert', 'Reverse'],
        Analyze: ['Plugin Manager (Ctrl + Shift + E)', 'BPM (Alt + B)', 'Key (Alt + K)', 'Frequency (Alt + F)', 'Clipping (Alt + C)', 'Song (Alt + Shift + S)'],
        Tools: ['Plugin Manager (Ctrl + Shift + E)', 'Macro Manager (Ctrl + Shift + M)', 'Preset Manager (Alt + Shift + P)', 'AI Tools (Alt + Shift + A)', 'Print (Ctrl + P)'],
        Help: ['About Needle DAW', 'Check for Updates', 'Manual', 'Diagnostics', 'Online Forums', 'Video Tutorials'],
    };

    const menuButtons = Object.keys(menuData);
    const hasEditSelection = hasAudioEditSelection();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };

        const timer = setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 0);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (!openMenu) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpenMenu(null);
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [openMenu]);

    useLayoutEffect(() => {
        if (!openMenu) {
            setDropdownPosition(null);
            return;
        }

        const button = buttonRefs.current.get(openMenu);
        const wrapper = wrapperRefs.current.get(openMenu);
        const dropdown = dropdownRefs.current.get(openMenu);
        if (!button || !wrapper || !dropdown) return;

        const updatePosition = () => {
            const buttonRect = button.getBoundingClientRect();
            const wrapperRect = wrapper.getBoundingClientRect();
            const dropdownRect = dropdown.getBoundingClientRect();
            const edgePadding = 8;
            const gap = 2;
            const spaceAbove = Math.max(0, buttonRect.top - gap - edgePadding);
            const spaceBelow = Math.max(0, window.innerHeight - buttonRect.bottom - gap - edgePadding);
            const openAbove = spaceBelow < dropdownRect.height && spaceAbove > spaceBelow;
            const availableHeight = openAbove ? spaceAbove : spaceBelow;
            const height = Math.min(dropdownRect.height, availableHeight);
            const left = Math.min(Math.max(edgePadding, buttonRect.left), Math.max(edgePadding, window.innerWidth - dropdownRect.width - edgePadding));
            const top = openAbove ? buttonRect.top - height - gap : buttonRect.bottom + gap;

            setDropdownPosition({
                left: left - wrapperRect.left,
                top: top - wrapperRect.top,
                maxHeight: availableHeight,
            });
        };

        updatePosition();
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);
        const resizeObserver = new ResizeObserver(updatePosition);
        resizeObserver.observe(button);
        resizeObserver.observe(dropdown);

        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
            resizeObserver.disconnect();
        };
    }, [openMenu]);

    const handleMenuItemClick = (subItem: string) => {
        setOpenMenu(null);

        // File operations
        if (subItem.startsWith('Import')) {
            importAudioFile();
            return;
        }
        if (subItem.startsWith('Export')) {
            exportMixdown();
            return;
        }
        if (subItem.startsWith('New')) {
            newProject();
            return;
        }
        if (subItem.startsWith('Save')) {
            saveProjectFile();
            return;
        }
        if (subItem.startsWith('Open')) {
            openProjectFile();
            return;
        }

        // Edit operations
        if (subItem.startsWith('Undo')) {
            undo();
            return;
        }
        if (subItem.startsWith('Redo')) {
            redo();
            return;
        }
        if (subItem.startsWith('Cut')) {
            cutSelection();
            return;
        }
        if (subItem.startsWith('Delete')) {
            deleteSelection();
            return;
        }
        if (subItem.startsWith('Copy')) {
            copySelection();
            return;
        }
        if (subItem.startsWith('Paste')) {
            paste();
            return;
        }
        if (subItem.startsWith('Duplicate')) {
            duplicateSelectedTracks();
            return;
        }

        // Transport operations
        if (subItem === 'Start') {
            play();
            return;
        }
        if (subItem === 'Stop') {
            stop();
            return;
        }
        if (subItem === 'Pause') {
            stop();
            state.setPlaybackStatus('paused');
            return;
        }
        if (subItem === 'Skip to Start') {
            state.setPauseTime(0);
            scheduleDrawWaveform();
            return;
        }
        if (subItem === 'Skip to End') {
            if (state.audioBuffer) {
                state.setPauseTime(state.audioBuffer.duration);
                scheduleDrawWaveform();
            }
            return;
        }
        if (subItem === 'Record') {
            if (state.isRecording) {
                stopRecording();
            } else {
                startRecording().catch(() => alert('Microphone access denied or unavailable.'));
            }
            return;
        }

        // Tracks operations
        if (subItem.startsWith('Add New')) {
            addTrack();
            return;
        }
        if (subItem.startsWith('Remove')) {
            removeSelectedTracks();
            return;
        }
        if (subItem.startsWith('Mute/Unmute')) {
            toggleSelectedTracksMute();
            return;
        }
        if (subItem.startsWith('Solo')) {
            toggleSelectedTracksSolo();
            return;
        }
        if (subItem.startsWith('Mix')) {
            exportMixdown();
            return;
        }

        // Effect operations
        if (subItem === 'Equalizer') {
            window.dispatchEvent(new CustomEvent('open-eq-window'));
            return;
        }
        if (subItem === 'Compressor') {
            window.dispatchEvent(new CustomEvent('open-compressor-window'));
            return;
        }
        if (subItem === 'Time Warp') {
            window.dispatchEvent(new CustomEvent('open-warp-window'));
            return;
        }
        if (subItem.includes('Tape Stop')) {
            window.dispatchEvent(new CustomEvent('open-tape-window'));
            return;
        }

        // View operations
        if (subItem.includes('Clipping')) {
            const nextClipping = !state.showClipping;
            state.setShowClipping(nextClipping);
            scheduleDrawWaveform();
            return;
        }

        if (subItem.includes('Zoom In')) {
            const newZoom = Math.min(state.zoomLevel * 1.5, state.MAX_ZOOM);
            state.setZoomLevel(newZoom);
            scheduleDrawWaveform();
            return;
        }

        if (subItem.includes('Zoom Out')) {
            const newZoom = Math.max(state.zoomLevel / 1.5, 1.0);
            state.setZoomLevel(newZoom);
            scheduleDrawWaveform();
            return;
        }

        if (subItem.includes('Fit to Width')) {
            state.setZoomLevel(1.0);
            state.setScrollOffset(0);
            scheduleDrawWaveform();
            return;
        }

        if (subItem.includes('Waveform View')) {
            const nextMode = state.waveformMode === 'both' ? 'peak' : state.waveformMode === 'peak' ? 'rms' : 'both';
            state.setWaveformMode(nextMode);
            scheduleDrawWaveform();
            return;
        }

        if (subItem.includes('Keybindings')) {
            window.dispatchEvent(new CustomEvent('open-keybindings-window'));
            return;
        }

        // Help operations
        if (subItem.includes('About Needle DAW')) {
            window.dispatchEvent(new CustomEvent('open-about-window'));
            return;
        }

        if (subItem.includes('Manual') || subItem.includes('Diagnostics')) {
            window.dispatchEvent(new CustomEvent('open-keybindings-window'));
            return;
        }
    };

    return (
        <div ref={menuRef} className="menu-bar">
            {menuButtons.map((item) => (
                <div
                    key={item}
                    ref={(element) => {
                        if (element) wrapperRefs.current.set(item, element);
                        else wrapperRefs.current.delete(item);
                    }}
                    className="menu-bar-item-wrapper"
                    onMouseEnter={() => setOpenMenu(item)}
                    onMouseLeave={() => setOpenMenu(null)}
                >
                    <button
                        ref={(element) => {
                            if (element) buttonRefs.current.set(item, element);
                            else buttonRefs.current.delete(item);
                        }}
                        title={item}
                        aria-haspopup="menu"
                        aria-expanded={openMenu === item}
                        className={`menu-bar-btn ${openMenu === item ? 'menu-bar-btn-active' : ''}`}
                    >
                        {item}
                    </button>

                    {openMenu === item && (
                        <div
                            ref={(element) => {
                                if (element) dropdownRefs.current.set(item, element);
                                else dropdownRefs.current.delete(item);
                            }}
                            role="menu"
                            className="menu-bar-dropdown"
                            style={dropdownPosition ?? undefined}
                        >
                            {menuData[item].map((subItem, index) => (
                                <button
                                    key={index}
                                    role="menuitem"
                                    className="menu-bar-dropdown-item"
                                    disabled={
                                        (['Cut (Ctrl + X)', 'Delete (Ctrl + Shift + D)', 'Copy (Ctrl + C)'].includes(subItem) && !hasEditSelection) ||
                                        (subItem.startsWith('Duplicate') && !canDuplicateSelectedTracks()) ||
                                        (subItem.startsWith('Remove') && !canRemoveSelectedTracks()) ||
                                        (subItem.startsWith('Paste') && !canPasteToSelectedTracks()) ||
                                        ['Pan (Alt + P)', 'Align (Alt + A)', 'Sort (Alt + O)', 'Sync (Alt + Y)'].includes(subItem)
                                    }
                                    title={['Pan (Alt + P)', 'Align (Alt + A)', 'Sort (Alt + O)', 'Sync (Alt + Y)'].includes(subItem) ? 'This track command is not implemented yet.' : undefined}
                                    onClick={() => handleMenuItemClick(subItem)}>
                                    {subItem}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
