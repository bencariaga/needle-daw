import { copySelection, cutSelection, deleteSelection, paste, redo, undo } from '@/ts/main-page/track-waveform/audio';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio/import';
import { play, stop } from '@/ts/main-page/track-waveform/audio/playback';
import * as state from '@/ts/main-page/track-waveform/state';

export function handleKeyDown(event: KeyboardEvent) {
    // Ignore when typing in an input/textarea
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;

    const ctrl = event.ctrlKey || event.metaKey;

    // Space: play / pause
    if (event.code === 'Space' && !ctrl) {
        event.preventDefault();
        if (state.isPlaying || state.isFadingOut) {
            stop();
            state.setPlaybackStatus('paused');
        } else {
            play();
            state.setPlaybackStatus('playing');
        }
        return;
    }

    // Ctrl+Z: undo
    if (ctrl && event.code === 'KeyZ' && !event.shiftKey) {
        event.preventDefault();
        undo();
        return;
    }

    // Ctrl+Shift+Z or Ctrl+Y: redo
    if (ctrl && (event.code === 'KeyY' || (event.code === 'KeyZ' && event.shiftKey))) {
        event.preventDefault();
        redo();
        return;
    }

    // Ctrl+X: cut
    if (ctrl && event.code === 'KeyX') {
        event.preventDefault();
        cutSelection();
        return;
    }

    // Ctrl+C: copy
    if (ctrl && event.code === 'KeyC') {
        event.preventDefault();
        copySelection();
        return;
    }

    // Ctrl+V: paste
    if (ctrl && event.code === 'KeyV') {
        event.preventDefault();
        paste();
        return;
    }

    // Delete / Backspace: delete selected region
    if (event.code === 'Delete' || event.code === 'Backspace') {
        event.preventDefault();
        deleteSelection();
        return;
    }

    // Ctrl+I: import audio
    if (ctrl && event.code === 'KeyI') {
        event.preventDefault();
        importAudioFile();
        return;
    }
}
