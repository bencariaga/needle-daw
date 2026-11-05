import { arrowExpandHorizontalIcon, magnifyIcon, magnifyMinusIcon, magnifyPlusIcon, magnifyScanIcon, redoIcon, scissorsIcon, shareFromSquareIcon, silenceAudioSelectionIcon, trimAudioOutsideSelectionIcon, undoIcon } from '@/ts/icons';
import { cutSelection, exportAudio, hasAudioEditSelection, redo, silenceSelection, trimToSelection, undo } from '@/ts/main-page/track-waveform/audio';
import { clampScroll, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon, type IconifyIcon } from '@iconify/react/offline';
import { useEffect, useState } from 'react';

export default function EditToolbar() {
    const [, setToolbarRevision] = useState(0);

    useEffect(() => {
        const update = () => setToolbarRevision((revision) => revision + 1);
        window.addEventListener('waveform-update', update);
        window.addEventListener('audio-loaded', update);
        return () => {
            window.removeEventListener('waveform-update', update);
            window.removeEventListener('audio-loaded', update);
        };
    }, []);

    const handleAction = (title: string) => {
        switch (title) {
            case 'Zoom In': {
                state.setZoomLevel(Math.min(state.zoomLevel * 1.5, state.MAX_ZOOM));
                clampScroll();
                scheduleDrawWaveform();
                break;
            }
            case 'Zoom Out': {
                state.setZoomLevel(Math.max(state.zoomLevel / 1.5, 1.0));
                clampScroll();
                scheduleDrawWaveform();
                break;
            }
            case 'Zoom to Selection': {
                if (!state.audioBuffer) break;
                const start = Math.min(state.selectionStart, state.selectionEnd);
                const end = Math.max(state.selectionStart, state.selectionEnd);
                if (start === end) break;
                const duration = state.audioBuffer.duration;
                const canvas = state.canvasInstance;
                if (!canvas) break;
                const selDuration = end - start;
                const newZoom = duration / selDuration;
                state.setZoomLevel(Math.min(newZoom, state.MAX_ZOOM));
                // Scroll so the selection start is at the left edge
                const totalVW = canvas.width * state.zoomLevel;
                state.setScrollOffset((start / duration) * totalVW);
                clampScroll();
                scheduleDrawWaveform();
                break;
            }
            case 'Fit to Width': {
                state.setZoomLevel(1.0);
                state.setScrollOffset(0);
                clampScroll();
                scheduleDrawWaveform();
                break;
            }
            case 'Zoom Toggle': {
                if (state.zoomLevel > 1.0) {
                    state.setZoomLevel(1.0);
                    state.setScrollOffset(0);
                } else {
                    state.setZoomLevel(4.0);
                }
                clampScroll();
                scheduleDrawWaveform();
                break;
            }
            case 'Trim Audio Outside Selection':
                trimToSelection();
                break;
            case 'Silence Audio Selection':
                silenceSelection();
                break;
            case 'Cut':
                cutSelection();
                break;
            case 'Share Audio':
                exportAudio();
                break;
            case 'Undo':
                undo();
                break;
            case 'Redo':
                redo();
                break;
        }
    };

    const hasAudio = state.audioBuffer !== null;
    const hasSelection = hasAudioEditSelection();
    const hasFocusedSelection = hasAudio && state.selectionStart !== state.selectionEnd;
    const editToolbar = [
        [magnifyPlusIcon, 'Zoom In', !hasAudio || state.zoomLevel >= state.MAX_ZOOM],
        [magnifyMinusIcon, 'Zoom Out', !hasAudio || state.zoomLevel <= 1],
        [magnifyScanIcon, 'Zoom to Selection', !hasFocusedSelection],
        [arrowExpandHorizontalIcon, 'Fit to Width', !hasAudio],
        [magnifyIcon, 'Zoom Toggle', !hasAudio],
        [trimAudioOutsideSelectionIcon, 'Trim Audio Outside Selection', !hasSelection],
        [silenceAudioSelectionIcon, 'Silence Audio Selection', !hasSelection],
        [scissorsIcon, 'Cut', !hasSelection],
        [shareFromSquareIcon, 'Share Audio', !hasAudio],
        [undoIcon, 'Undo', state.undoHistory.length === 0],
        [redoIcon, 'Redo', state.redoHistory.length === 0],
    ] as [IconifyIcon, string, boolean][];

    return (
        <div className="edit-toolbar-grid">
            {editToolbar.map(([icon, title, isDisabled], index) => (
                <button
                    key={index}
                    type="button"
                    title={title}
                    aria-label={title}
                    disabled={isDisabled}
                    className="header-tool-btn"
                    onClick={() => handleAction(title)}
                >
                    <Icon icon={icon} className="icon-sm" />
                </button>
            ))}
            <div className="edit-toolbar-brand" role="img" aria-label="Needle DAW" title="Needle DAW">
                N
            </div>
        </div>
    );
}
