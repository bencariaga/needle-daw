/**
 * project.ts — Multi-track Project Model & State Management
 *
 * Implements the core project model for Needle DAW (Phase 1):
 * - Project definition with ID, title, sampleRate, tracks
 * - Per-track properties: id, name, gainDb, pan, muted, soloed, collapsed, height
 * - Track creation, deletion, reordering, renaming, and selection
 * - CustomEvent dispatching for reactive UI updates
 */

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
}

export interface ProjectModel {
    id: string;
    title: string;
    sampleRate: number;
    tracks: TrackModel[];
    selectedTrackId: string | null;
}

let currentProject: ProjectModel = {
    id: 'proj-1',
    title: 'Untitled Project',
    sampleRate: 44100,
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
        },
    ],
    selectedTrackId: 'track-1',
};

function notifyProjectChanged(): void {
    window.dispatchEvent(new CustomEvent('project-update', { detail: currentProject }));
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
    };
    currentProject.tracks.push(newTrack);
    notifyProjectChanged();
    return newTrack;
}

export function removeTrack(id: string): void {
    if (currentProject.tracks.length <= 1) {
        // Keep at least one track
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

export function updateTrackProperties(id: string, updates: Partial<Omit<TrackModel, 'id'>>): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        Object.assign(track, updates);
        notifyProjectChanged();
    }
}

export function newProject(title = 'Untitled Project'): void {
    currentProject = {
        id: `proj-${Date.now()}`,
        title,
        sampleRate: 44100,
        tracks: [
            {
                id: `track-${Date.now()}`,
                name: 'Audio Track 1',
                gainDb: 0,
                pan: 0,
                muted: false,
                soloed: false,
                collapsed: false,
                isSelected: true,
            },
        ],
        selectedTrackId: null,
    };
    currentProject.selectedTrackId = currentProject.tracks[0].id;
    notifyProjectChanged();
}
