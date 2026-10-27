/**
 * import.ts — Import audio via a browser file picker.
 *
 * Supported formats depend on the browser's native AudioContext.decodeAudioData
 * implementation. Browsers typically support: WAV, MP3, OGG, FLAC, AAC.
 *
 * This does NOT replace the existing loadAudio() function which loads the
 * bundled demo track. This module is for user-initiated file import.
 */

import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import { resizeCanvas } from '@/ts/main-page/track-waveform/renderer';
import { addAudioTrack, getProject } from '@/ts/project';
import * as state from '@/ts/main-page/track-waveform/state';

let audioPickerSequence = 0;
let audioImportSequence = 0;

function setImportLoadingStatus(isLoading: boolean, onLoadingStatus?: (isLoading: boolean) => void): void {
    onLoadingStatus?.(isLoading);
    window.dispatchEvent(new CustomEvent('audio-import-status', { detail: isLoading }));
}

/**
 * Open a native file picker and decode the chosen audio file into the
 * current AudioContext. Adds it as a new project track and redraws the waveform.
 *
 * @param onLoadingStatus - optional callback to show/hide a loading indicator
 */
export function importAudioFile(onLoadingStatus?: (isLoading: boolean) => void): void {
    const input = document.createElement('input');
    input.id = `audio-import-file-${++audioPickerSequence}`;
    input.name = 'audio-file';
    input.type = 'file';
    // Accept common audio formats supported by Web Audio API
    input.accept = 'audio/*,.mp3,.wav,.ogg,.flac,.aac,.m4a,.opus,.webm';
    input.style.display = 'none';
    const removeInput = () => input.remove();
    input.addEventListener('cancel', removeInput);

    input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) {
            removeInput();
            return;
        }

        const importSequence = ++audioImportSequence;
        const projectAtStart = getProject();

        try {
            setImportLoadingStatus(true, onLoadingStatus);

            initAudio();
            if (!state.audioCtx) throw new Error('AudioContext not available');

            const arrayBuffer = await file.arrayBuffer();
            if (importSequence !== audioImportSequence) return;
            if (getProject() !== projectAtStart) {
                state.setStatusRightText('Audio import cancelled because the project changed.');
                return;
            }
            const buffer = await state.audioCtx.decodeAudioData(arrayBuffer);
            if (importSequence !== audioImportSequence) return;
            if (getProject() !== projectAtStart) {
                state.setStatusRightText('Audio import cancelled because the project changed.');
                return;
            }

            if (state.isPlaying || state.isFadingOut) stop(true);
            addAudioTrack(buffer, file.name);
            state.setTrackStartOffset(0);
            state.setPauseTime(0);
            state.setPlaybackStatus('stopped');
            state.setSelectionStart(0);
            state.setSelectionEnd(0);
            state.setScrollOffset(0);
            state.setUndoHistory([]);
            state.setRedoHistory([]);

            if (buffer.duration > 15) state.setZoomLevel(buffer.duration / 15);
            else state.setZoomLevel(1.0);

            resizeCanvas();
            window.dispatchEvent(new CustomEvent('audio-loaded'));
        } catch (error) {
            console.error('Failed to import audio file:', error instanceof Error ? error.message : error);
            if (importSequence === audioImportSequence) {
                window.alert('Unable to import audio. Please choose a supported audio file and try again.');
            }
        } finally {
            if (importSequence === audioImportSequence) setImportLoadingStatus(false, onLoadingStatus);
            removeInput();
        }
    };

    document.body.appendChild(input);
    input.click();
}
