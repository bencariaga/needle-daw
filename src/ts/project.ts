/**
 * project.ts — Multi-track Project Model & State Management
 *
 * Implements the multi-track mixing & project model for Needle DAW:
 * - Project definition with ID, title, sampleRate, tempo, timeSignature, tracks
 * - Per-track properties: id, name, gainDb, pan, muted, soloed, collapsed, buffer, startOffset
 * - Track creation, deletion, reordering, renaming, selection, mute, solo, gain, pan
 * - Project serialization: export project JSON, import project JSON, localStorage persistence
 * - Audio mixing: offline/real-time multi-track mixdown
 */

import { encodeWav } from '@/ts/main-page/track-waveform/audio/export';
import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import * as state from '@/ts/main-page/track-waveform/state';
// (readStorage / writeStorage reserved for future per-key persistence)

export interface TrackModel {
    id: string;
    name: string;
    gainDb: number;
    pan: number; // -1 to 1
    muted: boolean;
    soloed: boolean;
    collapsed: boolean;
    color?: string;
    isSelected: boolean;
    startOffset: number; // seconds
    audioBuffer?: AudioBuffer | null;
}

export interface ProjectModel {
    id: string;
    title: string;
    sampleRate: number;
    tempo: number;
    timeSignature: [number, number];
    tracks: TrackModel[];
    selectedTrackId: string | null;
}

const STORAGE_KEY_PROJECT = 'needle.project.current';
let projectPickerSequence = 0;

function createDefaultProject(): ProjectModel {
    return {
        id: `proj-${Date.now()}`,
        title: 'Untitled Project',
        sampleRate: 44100,
        tempo: 120,
        timeSignature: [4, 4],
        tracks: [
            {
                id: 'track-1',
                name: 'Audio Track 1',
                gainDb: 0,
                pan: 0,
                muted: false,
                soloed: false,
                collapsed: false,
                isSelected: true,
                startOffset: 0,
            },
        ],
        selectedTrackId: 'track-1',
    };
}

let currentProject: ProjectModel = (() => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY_PROJECT);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && Array.isArray(parsed.tracks) && parsed.tracks.length > 0) {
                return parsed;
            }
        }
    } catch {
        // fallback
    }
    return createDefaultProject();
})();

function persistProject(): void {
    try {
        // Don't serialize non-serializable AudioBuffers into localStorage
        const serializable = {
            ...currentProject,
            tracks: currentProject.tracks.map(({ audioBuffer: _audioBuffer, ...rest }) => rest),
        };
        localStorage.setItem(STORAGE_KEY_PROJECT, JSON.stringify(serializable));
    } catch {
        // storage quota exceeded or disabled
    }
}

function notifyProjectChanged(): void {
    persistProject();
    window.dispatchEvent(new CustomEvent('project-update', { detail: currentProject }));
    window.dispatchEvent(new CustomEvent('waveform-update'));
}

export function getProject(): ProjectModel {
    return currentProject;
}

export function getTracks(): TrackModel[] {
    return currentProject.tracks;
}

export function getSelectedTrack(): TrackModel | undefined {
    return currentProject.tracks.find((t) => t.id === currentProject.selectedTrackId);
}

export function addTrack(name?: string): TrackModel {
    const trackNumber = currentProject.tracks.length + 1;
    const newTrack: TrackModel = {
        id: `track-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        name: name || `Audio Track ${trackNumber}`,
        gainDb: 0,
        pan: 0,
        muted: false,
        soloed: false,
        collapsed: false,
        isSelected: false,
        startOffset: 0,
    };
    currentProject.tracks.push(newTrack);
    notifyProjectChanged();
    return newTrack;
}

export function removeTrack(id: string): void {
    if (currentProject.tracks.length <= 1) {
        return;
    }
    currentProject.tracks = currentProject.tracks.filter((t) => t.id !== id);
    if (currentProject.selectedTrackId === id) {
        currentProject.selectedTrackId = currentProject.tracks[0]?.id || null;
    }
    notifyProjectChanged();
}

export function renameTrack(id: string, newName: string): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        track.name = newName.trim() || track.name;
        notifyProjectChanged();
    }
}

export function selectTrack(id: string): void {
    currentProject.selectedTrackId = id;
    for (const track of currentProject.tracks) {
        track.isSelected = track.id === id;
    }
    notifyProjectChanged();
}

export function setTrackGain(id: string, gainDb: number): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        track.gainDb = gainDb;
        if (id === currentProject.selectedTrackId || id === currentProject.tracks[0]?.id) {
            state.setTrackGainDb(gainDb);
        }
        notifyProjectChanged();
    }
}

export function setTrackPan(id: string, pan: number): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        track.pan = Math.max(-1, Math.min(1, pan));
        if (id === currentProject.selectedTrackId || id === currentProject.tracks[0]?.id) {
            state.setTrackPan(pan);
        }
        notifyProjectChanged();
    }
}

export function toggleTrackMute(id: string): boolean {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        track.muted = !track.muted;
        if (id === currentProject.selectedTrackId || id === currentProject.tracks[0]?.id) {
            state.applyMute(track.muted);
        }
        notifyProjectChanged();
        return track.muted;
    }
    return false;
}

export function toggleTrackSolo(id: string): boolean {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        track.soloed = !track.soloed;
        // Solo logic: check if any track is soloed
        const anySolo = currentProject.tracks.some((t) => t.soloed);
        state.setIsSoloed(anySolo);
        notifyProjectChanged();
        return track.soloed;
    }
    return false;
}

export function updateTrackProperties(id: string, updates: Partial<Omit<TrackModel, 'id'>>): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        Object.assign(track, updates);
        notifyProjectChanged();
    }
}

export function setProjectTempo(tempo: number): void {
    currentProject.tempo = Math.max(20, Math.min(400, tempo));
    notifyProjectChanged();
}

export function setProjectTimeSignature(num: number, den: number): void {
    currentProject.timeSignature = [num, den];
    notifyProjectChanged();
}

export function newProject(title = 'Untitled Project'): void {
    currentProject = createDefaultProject();
    currentProject.title = title;
    notifyProjectChanged();
}

/**
 * Save project file (.needle JSON format)
 */
export function saveProjectFile(): void {
    const projectData = {
        needleDawVersion: '1.0.0',
        savedAt: new Date().toISOString(),
        project: {
            ...currentProject,
            tracks: currentProject.tracks.map(({ audioBuffer: _audioBuffer, ...rest }) => rest),
        },
    };

    const json = JSON.stringify(projectData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentProject.title.replace(/\s+/g, '-').toLowerCase()}.needle`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    window.alert('Project export contains metadata only; audio samples are not included. Import the source audio after opening this project.');
}

/**
 * Open project file (.needle or JSON)
 */
export function openProjectFile(): void {
    const input = document.createElement('input');
    input.id = `project-import-file-${++projectPickerSequence}`;
    input.name = 'project-file';
    input.type = 'file';
    input.accept = '.needle,.json,application/json';
    input.style.display = 'none';
    const removeInput = () => input.remove();
    input.addEventListener('cancel', removeInput);

    input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) {
            removeInput();
            return;
        }

        try {
            const text = await file.text();
            const data = JSON.parse(text);
            const imported = data.project || data;
            if (imported && Array.isArray(imported.tracks) && imported.tracks.length > 0) {
                if (state.isPlaying || state.isFadingOut) stop(true);
                currentProject = {
                    ...createDefaultProject(),
                    ...imported,
                };
                state.setAudioBuffer(null);
                state.setTrackStartOffset(0);
                state.setPauseTime(0);
                state.setPlaybackStatus('stopped');
                state.setSelectionStart(0);
                state.setSelectionEnd(0);
                state.setScrollOffset(0);
                state.setUndoHistory([]);
                state.setRedoHistory([]);
                notifyProjectChanged();
                window.dispatchEvent(new CustomEvent('audio-loaded'));
                window.alert('Project metadata loaded, but audio samples are not included. Import the source audio to continue.');
            } else {
                alert('Invalid Needle DAW project file.');
            }
        } catch (err) {
            console.error('Failed to parse project file:', err);
            alert('Failed to load project file.');
        } finally {
            removeInput();
        }
    };

    document.body.appendChild(input);
    input.click();
}

/**
 * Mix down all audible project tracks into a single stereo AudioBuffer.
 * Respects track gain (dB), pan (-1..1), mute, and solo.
 */
export function mixdownProject(): AudioBuffer | null {
    const ctx = state.audioCtx;
    if (!ctx || !state.audioBuffer) return null;

    const tracks = currentProject.tracks;
    const hasSolo = tracks.some((t) => t.soloed);

    // Determine the master output length
    const sampleRate = ctx.sampleRate;
    const primaryBuffer = state.audioBuffer;
    // duration is implicitly encoded in totalSamples / sampleRate
    const totalSamples = primaryBuffer.length;

    const masterBuffer = ctx.createBuffer(2, totalSamples, sampleRate);
    const masterL = masterBuffer.getChannelData(0);
    const masterR = masterBuffer.getChannelData(1);

    for (const track of tracks) {
        // Solo / Mute rules:
        // If any track is soloed, only soloed tracks sound.
        // Otherwise, muted tracks do not sound.
        const isAudible = hasSolo ? track.soloed : !track.muted;
        if (!isAudible) continue;

        // Linear gain from dB
        const linearGain = Math.pow(10, track.gainDb / 20);

        // Constant power stereo panning (pan: -1..1)
        const panAngle = (track.pan + 1) * (Math.PI / 4); // 0 to PI/2
        const gainL = Math.cos(panAngle) * linearGain;
        const gainR = Math.sin(panAngle) * linearGain;

        // Use track's assigned audioBuffer, or primary active buffer for the main track
        const buffer = track.audioBuffer || primaryBuffer;
        const trackL = buffer.getChannelData(0);
        const trackR = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : trackL;

        const len = Math.min(totalSamples, buffer.length);
        for (let i = 0; i < len; i++) {
            masterL[i] += trackL[i] * gainL;
            masterR[i] += trackR[i] * gainR;
        }
    }

    return masterBuffer;
}

/**
 * Export full multi-track mixdown as 16-bit WAV
 */
export function exportMixdown(filename?: string): void {
    const mixed = mixdownProject();
    if (!mixed) {
        alert('No audio available for mixdown.');
        return;
    }

    const wavData = encodeWav(mixed);
    const blob = new Blob([wavData], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `${currentProject.title.replace(/\s+/g, '-').toLowerCase()}-mix.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
