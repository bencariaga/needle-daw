# Needle DAW project architecture

**Purpose:** Locate the current frontend responsibilities and trace changes across UI, state, audio, rendering, and project data. This describes source structure, not a claim that every exposed feature is complete.

## Runtime and application shell

- `src/main.tsx` mounts the React application; `src/App.tsx` selects the loading or main page.
- `src/components/` contains React UI grouped into atomic-style directories. The main editor is composed under `src/components/organisms/main/`.
- `package.json` defines React, TypeScript, Vite, Sass, Tailwind, and scripts for development, build, and lint; it lists the Tauri CLI. At this snapshot `src-tauri/` has no visible/tracked project files, so do not claim native commands or a Rust audio backend are implemented.

## Project model and rendering boundary

- [`src/ts/project.ts`](../../../../src/ts/project.ts) owns `ProjectModel`/`TrackModel`, track metadata, local-storage persistence, versioned `.needle` import/export, and mixdown.
- [`src/components/organisms/main/DawMain.tsx`](../../../../src/components/organisms/main/DawMain.tsx) renders one lane per project track. Each track owns its decoded `AudioBuffer`; the focused track uses the existing interactive waveform manager, while other populated tracks render their own sample data through independent waveform caches. Empty metadata rows display an empty-track state. Focus and track selection are shown independently.
- [`src/components/molecules/main/TrackWaveform.tsx`](../../../../src/components/molecules/main/TrackWaveform.tsx) mounts the interactive manager only for the focused track. The editor and transport clock remain singleton state, while [`audio/playback/controls.ts`](../../../../src/ts/main-page/track-waveform/audio/playback/controls.ts) schedules one source per audible populated track against one `AudioContext.currentTime` snapshot. Each source starts at the shared project position adjusted by its track's `startOffset`; the playhead clock is independent of focused-track changes.
- Track sources use their own gain and pan nodes, honor the existing mute/solo metadata, and feed the existing master/output and effects chain. Empty and inaudible tracks do not create sources. Pause/stop/restart clean up all sources as a session; project replacement, audio-affecting track mutations, and rendered Warp/Tape buffer replacement stop active playback, while selecting another track does not. Live track gain, pan, mute, solo, and offset changes stop the session rather than updating its active nodes.
- If the browser suspends an active audio context, pressing Play resumes the same session without scheduling duplicate sources. If a context closes, the transport snapshots the shared playhead, stops and invalidates its old sources, and initializes a new context with fresh master, EQ, compressor, and meter nodes while retaining project buffers and track properties. Playback remains paused until the user resumes it. Failed construction leaves the graph references cleared and exposes a Retry Audio action in the status bar.
- Closing the context during microphone recording aborts the uncommitted take and releases its stream, processor, and silent output node; the status bar retains the discard notice through recovery failure and retry. A pending recording permission request is cancelled if the active project or focused track changes before it resolves. Creating or opening a project is blocked during active recording, leaving the current take and project intact until recording is stopped. Input level monitoring reconnects its existing media stream to the new context when graph recovery succeeds, including when permission resolves after a context replacement; overlapping starts and cancelled pending requests do not retain stale streams or nodes.
- `ProjectModel.focusedTrackId` drives the active buffer and edit history; `selectedTrackId` remains a compatibility alias for existing integrations. Each `TrackModel.isSelected` flag independently records track selection. Keyboard Up/Down moves focus, Enter toggles selection, Shift+Up/Down extends the selection range, and Shift+M opens the focused track menu. The menu and sidebar expose working rename, duplicate, delete, move, and collapse operations; unsupported display and channel operations are not offered.
- Track focus swaps the active buffer and edit history, but does not reset the shared timeline selection, playhead, zoom, or scroll position. Editing and recording remain focused-track operations; destructive edits stop all active sources and retain the intended shared playhead even when it lies beyond the edited clip, while synchronized multitrack recording is not implemented.
- User imports populate the focused empty track or append a separately identified track when the focused track already has audio. An import whose project is replaced while file reading or decoding is pending is cancelled rather than added to the replacement project. Successful edits flow back to the focused track via `state.setAudioBuffer()`; per-track undo/redo arrays are retained while switching tracks.
- Browser local storage still stores project/track metadata only. `.needle` v2 stores media for every populated track by stable `mediaId`; v1 single-media files remain readable.
- Creating or opening a project emits `project-activated`. Selection time format is a persisted application preference reloaded on activation, so changing it updates the active project's display and becomes the default for later projects without changing timeline formatting.

## Audio lifecycle and editing

- [`audio/setup/init-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/init-audio.ts) initializes the browser `AudioContext` and audio nodes. [`audio/setup/load-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/load-audio.ts) loads `/audio/demo.mp3`; [`audio/import.ts`](../../../../src/ts/main-page/track-waveform/audio/import.ts) decodes user-selected audio.
- [`state.ts`](../../../../src/ts/main-page/track-waveform/state.ts) owns the active editing `AudioBuffer`, scheduled playback sources, shared playback timing, selection, zoom/scroll, track offset, and waveform cache. `setAudioBuffer()` clears and dirties the cache, increments its revision, and notifies the project model so edits update the focused track. `startTime` and `pauseTime` represent project timeline seconds, not the focused buffer's local offset.
- [`audio/edit.ts`](../../../../src/ts/main-page/track-waveform/audio/edit.ts) implements destructive edits by creating replacement `AudioBuffer`s, then calls `setAudioBuffer()`. Undo/redo retains prior buffers in memory.
- Playback and transport are in [`audio/playback/`](../../../../src/ts/main-page/track-waveform/audio/playback/); recording, effects, import/export, and buffer transforms are separate modules under [`audio/`](../../../../src/ts/main-page/track-waveform/audio/).

## Current project persistence contract

The `.needle` file format embeds each populated track's audio in a versioned binary container. Browser local storage remains metadata-only:

| Capability                       | Current behavior                                                                                                                                                                                                                              | Limitation                                                                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Project metadata                 | Track/project metadata remains in `needle.project.current`; `.needle` embeds an ordered project snapshot.                                                                                                                                     | Browser local-storage write failures remain ignored; a browser download event does not prove durable user retention.                    |
| Track layout and media ownership | Every populated track has a stable ID and a media entry keyed by its track-specific `mediaId`; empty tracks have no media entry.                                                                                                              | Interactive editing and recording remain focused-track-only; multitrack recording is not implemented.                                  |
| Audio samples                    | `.needle` v2 stores each decoded `AudioBuffer` as channel-planar little-endian Float32 values, preserving channel order and samples (including edits).                                                                                        | Files are limited to 512 MiB; serialization/opening temporarily require the file bytes and decoded buffers in memory.                   |
| Opening projects                 | V2 reconstructs all buffers; v1 single-track files remain readable. Legacy raw JSON and JSON wrappers remain readable as metadata-only projects, clear stale active audio, and warn when media is absent.                                     | Time selection, playhead, zoom/scroll, and undo/redo remain transient; browser local-storage reload is not audio recovery or crash recovery. |
| Invalid or missing data          | Empty-track metadata, malformed/truncated containers, unsupported versions, invalid track/media references, invalid payload bounds/dimensions, excess track count, and over-limit files are rejected before active project/audio replacement. | External-media relinking, autosave/recovery, editing-history persistence, and transient UI-state persistence are not included.          |

### `.needle` v2 binary layout and compatibility

The fixed 16-byte header contains the 8-byte magic `NDWPROJ\0`, a little-endian uint32 format version (`2`), and a little-endian uint32 UTF-8 manifest length. The manifest stores project metadata and an ordered media array. Each entry contains `mediaId`, channel count, sample rate, frame count, `float32le-planar` encoding, payload-relative byte offset, and byte length. Media payload ranges are contiguous, and each `mediaId` must reference exactly one project track. The remaining bytes are channel-planar IEEE-754 Float32 samples encoded explicitly little-endian.

The reader accepts v1 (one media entry associated with the first track) and v2. It validates the 16-byte header, manifest/schema, unique track IDs, track-count limit, unique media associations, channel/sample-rate/frame constraints, safe payload arithmetic, contiguous exact media lengths, and the 512 MiB file-size cap before constructing buffers. It reconstructs all media before stopping playback or committing project state. Unsupported versions and malformed files report an error and preserve the current project/audio. Project save builds the complete file before initiating a browser download; the browser cannot confirm durable user retention.

Project media is held in memory on each `TrackModel` but is omitted from local storage. The current persistence workflow preserves audio, order, IDs, focus, track selection, metadata, and supported start offsets in `.needle`; edit histories and other transient editor state are not serialized.

## Next multitrack milestones

1. Track drag-reordering and remaining clip/channel editing workflows.
2. Track-aware editing beyond focus and track-selection navigation.
3. Multitrack recording and export/mixdown validation.
4. Crash recovery and autosave.

## Timeline and waveform rendering

- [`core/helpers/timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts) owns shared `timeToPixel()` and `pixelToTime()` transforms. The timeline ruler in [`TimelineToolbar.tsx`](../../../../src/components/molecules/header/toolbars/TimelineToolbar.tsx) uses them to position ticks.
- [`renderer.ts`](../../../../src/ts/main-page/track-waveform/renderer.ts) clears and draws the canvas, selects micro/medium/macro detail by samples-per-pixel, draws channel boundaries, selection, and playhead, and schedules interaction redraws.
- [`renderer/shapes/waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts) builds per-channel fine/coarse min/max/RMS caches and computes sample ranges and bounded macro amplitude positions. [`macro.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/macro.ts) consumes that cache; `medium.ts` and `micro.ts` read channel samples directly.
- [`manager.ts`](../../../../src/ts/main-page/track-waveform/manager.ts) connects pointer, keyboard, wheel, resize, loading, and cleanup behavior to the global waveform state.

## Implemented, partial, and not established

- **Source-confirmed:** populated tracks retain independent decoded buffers and render in their own lanes; focus selects the active waveform/edit buffer while playback schedules all audible tracks; imports preserve populated audio; per-track undo/redo is retained across focus changes; track focus/selection, rename, duplicate, delete, menu-based reordering, and collapse are wired to project state; v2 `.needle` files store/reopen populated tracks and v1 one-media files remain accepted.
- **Explicit limitation:** interactive waveform editing and recording operate on the focused track only. Track dragging, multitrack recording, clip-level editing, channel split/join, and history persistence are not implemented.
- **Not established by this document:** correctness for every browser codec, every channel count, very large project files near the cap, or crash recovery. Run task-specific checks before making those claims.

## When to update

Update this map when state ownership, module boundaries, data flow, project serialization, or which project rows render actual audio changes. Link to the implementation and label incomplete or unverified workflows rather than describing intended features as complete.
