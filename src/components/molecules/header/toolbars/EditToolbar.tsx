import { arrowExpandHorizontalIcon, magnifyIcon, magnifyMinusIcon, magnifyPlusIcon, magnifyScanIcon, redoIcon, scissorsIcon, shareFromSquareIcon, silenceAudioSelectionIcon, trimAudioOutsideSelectionIcon, undoIcon } from '@/ts/icons';
import { cutSelection, exportAudio, redo, silenceSelection, trimToSelection, undo } from '@/ts/main-page/track-waveform/audio';
import { clampScroll, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { Icon, type IconifyIcon } from '@iconify/react/offline';

export default function EditToolbar() {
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

    const editToolbar = [
        [magnifyPlusIcon, 'Zoom In'],
        [magnifyMinusIcon, 'Zoom Out'],
        [magnifyScanIcon, 'Zoom to Selection'],
        [arrowExpandHorizontalIcon, 'Fit to Width'],
        [magnifyIcon, 'Zoom Toggle'],
        [trimAudioOutsideSelectionIcon, 'Trim Audio Outside Selection'],
        [silenceAudioSelectionIcon, 'Silence Audio Selection'],
        [scissorsIcon, 'Cut'],
        [shareFromSquareIcon, 'Share Audio'],
        [undoIcon, 'Undo'],
        [redoIcon, 'Redo'],
    ] as [IconifyIcon, string][];

    return (
        <div className="edit-toolbar-grid">
            {editToolbar.map(([icon, title], index) => (
                <button key={index} title={title} className="header-tool-btn" onClick={() => handleAction(title)}>
                    <Icon icon={icon} className="icon-sm" />
                </button>
            ))}
        </div>
    );
}
