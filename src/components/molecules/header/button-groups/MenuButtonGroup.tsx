import { copySelection, cutSelection, exportAudio, paste, redo, silenceSelection, startRecording, stopRecording, undo } from '@/ts/main-page/track-waveform/audio';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio/import';
import { play, stop } from '@/ts/main-page/track-waveform/audio/playback';
import { scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { addTrack, exportMixdown, newProject, openProjectFile, saveProjectFile } from '@/ts/project';
import { useEffect, useRef, useState } from 'react';

export default function MenuButtonGroup() {
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);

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
        if (subItem.startsWith('Copy')) {
            copySelection();
            return;
        }
        if (subItem.startsWith('Paste')) {
            paste();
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
                <div key={item} className="menu-bar-item-wrapper" onMouseEnter={() => setOpenMenu(item)} onMouseLeave={() => setOpenMenu(null)}>
                    <button title={item} className={`menu-bar-btn ${openMenu === item ? 'menu-bar-btn-active' : ''}`}>
                        {item}
                    </button>

                    {openMenu === item && (
                        <div className="menu-bar-dropdown" style={{ marginTop: 0 }}>
                            {menuData[item].map((subItem, index) => (
                                <button key={index} className="menu-bar-dropdown-item" onClick={() => handleMenuItemClick(subItem)}>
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
