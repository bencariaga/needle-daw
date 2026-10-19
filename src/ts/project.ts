/**
 * project.ts — Multi-track Project Model & State Management
 *
 * Implements the multi-track mixing & project model for Needle DAW:
 * - Project definition with ID, title, sampleRate, tempo, timeSignature, tracks
 * - Per-track properties: id, name, gainDb, pan, muted, soloed, collapsed, buffer, startOffset
 * - Track creation, deletion, reordering, renaming, selection, mute, solo, gain, pan
 * - Project serialization: versioned .needle files, legacy JSON import, localStorage persistence
 * - Audio mixing: offline/real-time multi-track mixdown
 */

import { encodeWav } from '@/ts/main-page/track-waveform/audio/export';
import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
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
    mediaId?: string;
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
const PROJECT_FILE_MAGIC = new Uint8Array([78, 68, 87, 80, 82, 79, 74, 0]);
const PROJECT_FILE_VERSION = 1;
const PROJECT_FILE_HEADER_SIZE = 16;
const MAX_PROJECT_FILE_SIZE = 512 * 1024 * 1024;
let projectPickerSequence = 0;

interface ProjectMediaManifest {
    mediaId: string;
    sampleRate: number;
    channels: number;
    frameCount: number;
    encoding: 'float32le-planar';
    byteOffset: number;
    byteLength: number;
}

interface ProjectFileManifest {
    project: ProjectModel;
    media: ProjectMediaManifest[];
}

interface DecodedProjectFile {
    project: ProjectModel;
    audioBuffer: AudioBuffer | null;
    legacy: boolean;
}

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
 * Associate the active waveform buffer with the row that currently renders it.
 */
export function associatePrimaryTrackWithAudio(): void {
    const primaryTrack = currentProject.tracks[0];
    if (!primaryTrack || primaryTrack.mediaId) return;
    primaryTrack.mediaId = `media-${primaryTrack.id}`;
    notifyProjectChanged();
}

function serializableProject(project: ProjectModel): ProjectModel {
    return {
        ...project,
        tracks: project.tracks.map(({ audioBuffer: _audioBuffer, ...track }) => track),
    };
}

function createProjectFile(): ArrayBuffer {
    let projectChanged = false;
    if (state.audioBuffer && currentProject.tracks[0] && !currentProject.tracks[0].mediaId) {
        currentProject.tracks[0].mediaId = `media-${currentProject.tracks[0].id}`;
        projectChanged = true;
    }

    const audioBuffer = state.audioBuffer;
    const primaryTrack = currentProject.tracks[0];
    if (!primaryTrack) throw new Error('A project must contain a track.');
    for (const track of currentProject.tracks.slice(1)) {
        if (track.mediaId) {
            delete track.mediaId;
            projectChanged = true;
        }
    }

    const media: ProjectMediaManifest[] = [];
    let payloadByteLength = 0;
    if (audioBuffer) {
        if (!primaryTrack.mediaId) throw new Error('The active audio has no project track association.');
        payloadByteLength = audioBuffer.length * audioBuffer.numberOfChannels * Float32Array.BYTES_PER_ELEMENT;
        if (!Number.isSafeInteger(payloadByteLength) || payloadByteLength < 0) {
            throw new Error('The active audio is too large to serialize.');
        }
        media.push({
            mediaId: primaryTrack.mediaId,
            sampleRate: audioBuffer.sampleRate,
            channels: audioBuffer.numberOfChannels,
            frameCount: audioBuffer.length,
            encoding: 'float32le-planar',
            byteOffset: 0,
            byteLength: payloadByteLength,
        });
    } else {
        for (const track of currentProject.tracks) {
            if (track.mediaId) {
                delete track.mediaId;
                projectChanged = true;
            }
        }
    }
    if (projectChanged) notifyProjectChanged();

    const manifest: ProjectFileManifest = {
        project: serializableProject(currentProject),
        media,
    };
    const manifestBytes = new TextEncoder().encode(JSON.stringify(manifest));
    const totalByteLength = PROJECT_FILE_HEADER_SIZE + manifestBytes.length + payloadByteLength;
    if (totalByteLength > MAX_PROJECT_FILE_SIZE) {
        throw new Error('Project files cannot exceed 512 MiB.');
    }

    const fileBytes = new ArrayBuffer(totalByteLength);
    const bytes = new Uint8Array(fileBytes);
    bytes.set(PROJECT_FILE_MAGIC);
    const header = new DataView(bytes.buffer);
    header.setUint32(8, PROJECT_FILE_VERSION, true);
    header.setUint32(12, manifestBytes.length, true);
    bytes.set(manifestBytes, PROJECT_FILE_HEADER_SIZE);

    if (audioBuffer) {
        const payloadStart = PROJECT_FILE_HEADER_SIZE + manifestBytes.length;
        const samples = new DataView(bytes.buffer, payloadStart, payloadByteLength);
        let byteOffset = 0;
        for (let channel = 0; channel < audioBuffer.numberOfChannels; channel++) {
            const channelData = audioBuffer.getChannelData(channel);
            for (let frame = 0; frame < channelData.length; frame++) {
                samples.setFloat32(byteOffset, channelData[frame], true);
                byteOffset += Float32Array.BYTES_PER_ELEMENT;
            }
        }
    }

    return fileBytes;
}

/**
 * Save project file (.needle versioned binary format)
 */
export function saveProjectFile(): void {
    let url: string | null = null;
    try {
        const bytes = createProjectFile();
        const blob = new Blob([bytes], { type: 'application/octet-stream' });
        const projectFileUrl = URL.createObjectURL(blob);
        url = projectFileUrl;

        const anchor = document.createElement('a');
        anchor.href = projectFileUrl;
        anchor.download = `${currentProject.title.replace(/\s+/g, '-').toLowerCase()}.needle`;
        document.body.appendChild(anchor);
        try {
            anchor.click();
        } finally {
            document.body.removeChild(anchor);
        }
        setTimeout(() => URL.revokeObjectURL(projectFileUrl), 5000);
    } catch (error) {
        if (url) URL.revokeObjectURL(url);
        console.error('Failed to create project file:', error);
        window.alert('Unable to save the project file.');
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function finiteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
}

function safeInteger(value: unknown): value is number {
    return typeof value === 'number' && Number.isSafeInteger(value);
}

function validateProject(value: unknown): ProjectModel | null {
    if (!isRecord(value) || !Array.isArray(value.tracks) || value.tracks.length === 0) return null;
    if (typeof value.id !== 'string' || !value.id || typeof value.title !== 'string') return null;
    if (!finiteNumber(value.sampleRate) || value.sampleRate <= 0) return null;
    if (!finiteNumber(value.tempo) || value.tempo < 20 || value.tempo > 400) return null;
    if (!Array.isArray(value.timeSignature) || value.timeSignature.length !== 2 || !value.timeSignature.every((part) => Number.isInteger(part) && part > 0)) {
        return null;
    }

    const tracks: TrackModel[] = [];
    const trackIds = new Set<string>();
    for (const trackValue of value.tracks) {
        if (!isRecord(trackValue)) return null;
        const { id, name, gainDb, pan, muted, soloed, collapsed, color, isSelected, startOffset, mediaId } = trackValue;
        if (typeof id !== 'string' || !id || trackIds.has(id) || typeof name !== 'string' || !finiteNumber(gainDb) || !finiteNumber(pan) || pan < -1 || pan > 1 || typeof muted !== 'boolean' || typeof soloed !== 'boolean' || typeof collapsed !== 'boolean' || (color !== undefined && typeof color !== 'string') || typeof isSelected !== 'boolean' || !finiteNumber(startOffset) || startOffset < 0 || (mediaId !== undefined && (typeof mediaId !== 'string' || !mediaId))) {
            return null;
        }
        trackIds.add(id);
        tracks.push({
            id,
            name,
            gainDb,
            pan,
            muted,
            soloed,
            collapsed,
            color: typeof color === 'string' ? color : undefined,
            isSelected,
            startOffset,
            mediaId: typeof mediaId === 'string' ? mediaId : undefined,
        });
    }

    if (value.selectedTrackId !== null && (typeof value.selectedTrackId !== 'string' || !trackIds.has(value.selectedTrackId))) {
        return null;
    }

    return {
        id: value.id,
        title: value.title,
        sampleRate: value.sampleRate,
        tempo: value.tempo,
        timeSignature: [value.timeSignature[0], value.timeSignature[1]],
        tracks,
        selectedTrackId: value.selectedTrackId,
    };
}

function validateMediaManifest(value: unknown, project: ProjectModel, payloadLength: number): { valid: true; media: ProjectMediaManifest | null } | { valid: false } {
    if (!Array.isArray(value) || value.length > 1) return { valid: false };
    const references = project.tracks.filter((track) => track.mediaId);
    if (value.length === 0) {
        return payloadLength === 0 && references.length === 0 ? { valid: true, media: null } : { valid: false };
    }

    const mediaValue = value[0];
    if (!isRecord(mediaValue)) return { valid: false };
    const { mediaId, sampleRate, channels, frameCount, encoding, byteOffset, byteLength } = mediaValue;
    if (typeof mediaId !== 'string' || !mediaId || mediaId !== project.tracks[0].mediaId || references.length !== 1 || !finiteNumber(sampleRate) || sampleRate < 3000 || sampleRate > 384000 || !safeInteger(channels) || channels < 1 || channels > 32 || !safeInteger(frameCount) || frameCount < 1 || encoding !== 'float32le-planar' || byteOffset !== 0 || !safeInteger(byteLength) || byteLength !== frameCount * channels * Float32Array.BYTES_PER_ELEMENT || byteLength !== payloadLength) {
        return { valid: false };
    }
    return {
        valid: true,
        media: {
            mediaId,
            sampleRate,
            channels,
            frameCount,
            encoding,
            byteOffset,
            byteLength,
        },
    };
}

function decodeProjectFile(bytes: Uint8Array): DecodedProjectFile {
    const hasMagic = bytes.length >= PROJECT_FILE_MAGIC.length && PROJECT_FILE_MAGIC.every((byte, index) => bytes[index] === byte);
    if (!hasMagic) {
        const data: unknown = JSON.parse(new TextDecoder().decode(bytes));
        const project = validateProject(isRecord(data) && 'project' in data ? data.project : data);
        if (!project) throw new Error('Invalid legacy project metadata.');
        return { project, audioBuffer: null, legacy: true };
    }

    if (bytes.length < PROJECT_FILE_HEADER_SIZE) throw new Error('Truncated project header.');
    const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    if (header.getUint32(8, true) !== PROJECT_FILE_VERSION) throw new Error('Unsupported project file version.');
    const manifestLength = header.getUint32(12, true);
    const payloadStart = PROJECT_FILE_HEADER_SIZE + manifestLength;
    if (manifestLength === 0 || payloadStart > bytes.length) throw new Error('Invalid project manifest bounds.');

    const manifestValue: unknown = JSON.parse(new TextDecoder().decode(bytes.subarray(PROJECT_FILE_HEADER_SIZE, payloadStart)));
    if (!isRecord(manifestValue)) throw new Error('Invalid project manifest.');
    const project = validateProject(manifestValue.project);
    if (!project) throw new Error('Invalid project metadata.');
    if (project.tracks.slice(1).some((track) => track.mediaId)) {
        throw new Error('This project version supports audio on the primary waveform track only.');
    }

    const payloadLength = bytes.length - payloadStart;
    const mediaResult = validateMediaManifest(manifestValue.media, project, payloadLength);
    if (!mediaResult.valid) throw new Error('Invalid project media manifest.');
    const media = mediaResult.media;
    if (!media) return { project, audioBuffer: null, legacy: false };

    initAudio();
    const audioContext = state.audioCtx;
    if (!audioContext) throw new Error('AudioContext is unavailable.');
    const audioBuffer = audioContext.createBuffer(media.channels, media.frameCount, media.sampleRate);
    const samples = new DataView(bytes.buffer, bytes.byteOffset + payloadStart, payloadLength);
    let byteOffset = 0;
    for (let channel = 0; channel < media.channels; channel++) {
        const channelData = audioBuffer.getChannelData(channel);
        for (let frame = 0; frame < media.frameCount; frame++) {
            channelData[frame] = samples.getFloat32(byteOffset, true);
            byteOffset += Float32Array.BYTES_PER_ELEMENT;
        }
    }
    return { project, audioBuffer, legacy: false };
}

/**
 * Open a versioned .needle file or legacy metadata JSON.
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
            if (file.size > MAX_PROJECT_FILE_SIZE) throw new Error('Project file exceeds the 512 MiB limit.');
            const decoded = decodeProjectFile(new Uint8Array(await file.arrayBuffer()));
            if (state.isPlaying || state.isFadingOut) stop(true);
            currentProject = decoded.project;
            state.setAudioBuffer(decoded.audioBuffer);
            state.setTrackStartOffset(decoded.audioBuffer ? decoded.project.tracks[0].startOffset : 0);
            state.setPauseTime(0);
            state.setPlaybackStatus('stopped');
            state.setSelectionStart(0);
            state.setSelectionEnd(0);
            state.setScrollOffset(0);
            state.setUndoHistory([]);
            state.setRedoHistory([]);
            notifyProjectChanged();
            window.dispatchEvent(new CustomEvent('audio-loaded'));
            if (decoded.legacy || !decoded.audioBuffer) {
                window.alert('Project loaded without audio samples. Import the source audio to continue.');
            }
        } catch (err) {
            console.error('Failed to parse project file:', err);
            alert(err instanceof Error && err.message === 'Invalid legacy project metadata.' ? 'Invalid Needle DAW project file.' : 'Failed to load project file.');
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
