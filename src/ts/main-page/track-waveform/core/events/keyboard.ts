import { copySelection, cutSelection, deleteSelection, paste, redo, startRecording, stopRecording, undo } from '@/ts/main-page/track-waveform/audio';
import { importAudioFile } from '@/ts/main-page/track-waveform/audio/import';
import { play, stop } from '@/ts/main-page/track-waveform/audio/playback';
import { addTrack, duplicateSelectedTracks, exportMixdown, newProject, openProjectFile, removeSelectedTracks, saveProjectFile, toggleSelectedTracksMute, toggleSelectedTracksSolo } from '@/ts/project';
import * as state from '@/ts/main-page/track-waveform/state';

export function handleKeyDown(event: KeyboardEvent) {
    // Ignore when typing in an input/textarea
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;

    const ctrl = event.ctrlKey || event.metaKey;

    // Space: play / pause, Shift+Space: toggle loop
    if (event.code === 'Space' && !ctrl) {
        event.preventDefault();
        if (event.shiftKey) {
            // Shift + Space: Toggle loop and play
            state.setIsLooping(!state.isLooping);
            if (!state.isPlaying) {
                play();
            }
            return;
        }

        if (state.isRecording) {
            stopRecording();
            return;
        }

        if (state.isPlaying || state.isFadingOut) {
            stop();
            state.setPlaybackStatus('paused');
        } else {
            play();
        }
        return;
    }

    // KeyR (without ctrl): toggle live recording
    if (event.code === 'KeyR' && !ctrl && !event.altKey) {
        event.preventDefault();
        if (state.isRecording) {
            stopRecording();
        } else {
            startRecording().catch(() => {});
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

    if (ctrl && event.code === 'KeyD') {
        event.preventDefault();
        if (event.shiftKey) deleteSelection();
        else duplicateSelectedTracks();
        return;
    }

    if (event.altKey && !ctrl) {
        if (event.code === 'KeyN') {
            event.preventDefault();
            addTrack();
            return;
        }
        if (event.code === 'KeyM') {
            event.preventDefault();
            exportMixdown();
            return;
        }
        if (event.code === 'KeyR') {
            event.preventDefault();
            removeSelectedTracks();
            return;
        }
        if (event.code === 'KeyU') {
            event.preventDefault();
            toggleSelectedTracksMute();
            return;
        }
        if (event.code === 'KeyS') {
            event.preventDefault();
            toggleSelectedTracksSolo();
            return;
        }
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

    // Ctrl+S: save project
    if (ctrl && event.code === 'KeyS') {
        event.preventDefault();
        saveProjectFile();
        return;
    }

    // Ctrl+O: open project
    if (ctrl && event.code === 'KeyO') {
        event.preventDefault();
        openProjectFile();
        return;
    }

    // Ctrl+N: new project
    if (ctrl && event.code === 'KeyN') {
        event.preventDefault();
        newProject();
        return;
    }

    // Ctrl+Shift+K: toggle keybindings guide
    if (ctrl && event.shiftKey && event.code === 'KeyK') {
        event.preventDefault();
        window.dispatchEvent(new CustomEvent('open-keybindings-window'));
        return;
    }
}
