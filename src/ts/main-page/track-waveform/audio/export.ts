/**
 * export.ts — Export the current AudioBuffer as a WAV file.
 *
 * Uses a pure-JS WAV encoder (no external library required).
 * The Web Audio API does not have a built-in "save to file" method,
 * so we encode the PCM data directly into a WAV blob and trigger a download.
 *
 * Limitation: exports 16-bit PCM stereo/mono WAV.
 * The existing Web Audio API supports this natively via Float32Array channel data.
 */

import * as state from '@/ts/main-page/track-waveform/state';

/** Convert a float sample (-1..1) to a 16-bit PCM integer. */
function floatTo16BitPCM(output: DataView, offset: number, input: Float32Array) {
    for (let i = 0; i < input.length; i++, offset += 2) {
        const s = Math.max(-1, Math.min(1, input[i]));
        output.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    }
}

/** Write a string into a DataView at the given offset. */
function writeString(view: DataView, offset: number, str: string) {
    for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
    }
}

/** Encode an AudioBuffer to a WAV ArrayBuffer (16-bit PCM). */
export function encodeWav(buffer: AudioBuffer): ArrayBuffer {
    const numChannels = Math.min(2, buffer.numberOfChannels);
    const sampleRate = buffer.sampleRate;
    const numSamples = buffer.length;
    const bytesPerSample = 2; // 16-bit
    const blockAlign = numChannels * bytesPerSample;
    const byteRate = sampleRate * blockAlign;
    const dataSize = numSamples * blockAlign;
    const headerSize = 44;
    const totalSize = headerSize + dataSize;

    const arrayBuffer = new ArrayBuffer(totalSize);
    const view = new DataView(arrayBuffer);

    // RIFF header
    writeString(view, 0, 'RIFF');
    view.setUint32(4, totalSize - 8, true);
    writeString(view, 8, 'WAVE');

    // fmt  chunk
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);       // chunk size
    view.setUint16(20, 1, true);        // PCM format
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bytesPerSample * 8, true); // bits per sample

    // data chunk
    writeString(view, 36, 'data');
    view.setUint32(40, dataSize, true);

    // Interleave channel data
    if (numChannels === 1) {
        floatTo16BitPCM(view, headerSize, buffer.getChannelData(0));
    } else {
        const left = buffer.getChannelData(0);
        const right = buffer.getChannelData(1);
        let offset = headerSize;
        for (let i = 0; i < numSamples; i++) {
            const sl = Math.max(-1, Math.min(1, left[i]));
            const sr = Math.max(-1, Math.min(1, right[i]));
            view.setInt16(offset, sl < 0 ? sl * 0x8000 : sl * 0x7fff, true);
            view.setInt16(offset + 2, sr < 0 ? sr * 0x8000 : sr * 0x7fff, true);
            offset += 4;
        }
    }

    return arrayBuffer;
}

/**
 * Trigger a browser download of the current audioBuffer as a WAV file.
 * No-ops if there is no buffer loaded.
 */
export function exportAudio(filename = 'needle-export.wav') {
    if (!state.audioBuffer) return;

    const wavData = encodeWav(state.audioBuffer);
    const blob = new Blob([wavData], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Release the object URL after a short delay to allow the download to start.
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
