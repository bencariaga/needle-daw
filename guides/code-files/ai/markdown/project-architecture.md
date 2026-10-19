# Needle DAW project architecture

**Purpose:** Locate the current frontend responsibilities and trace changes across UI, state, audio, rendering, and project data. This describes source structure, not a claim that every exposed feature is complete.

## Runtime and application shell

- `src/main.tsx` mounts the React application; `src/App.tsx` selects the loading or main page.
- `src/components/` contains React UI grouped into atomic-style directories. The main editor is composed under `src/components/organisms/main/`.
- `package.json` defines React, TypeScript, Vite, Sass, Tailwind, and scripts for development, build, and lint; it lists the Tauri CLI. At this snapshot `src-tauri/` has no visible/tracked project files, so do not claim native commands or a Rust audio backend are implemented.

## Project model and rendering boundary

- [`src/ts/project.ts`](../../../../src/ts/project.ts) owns `ProjectModel`/`TrackModel`, track metadata, local-storage persistence, `.needle` JSON import/export, and mixdown.
- [`src/components/organisms/main/DawMain.tsx`](../../../../src/components/organisms/main/DawMain.tsx) renders track rows, but currently attaches the global waveform canvas only to the first row (`index === 0`). Later rows display metadata placeholders; the project model and mixdown support do not establish independent waveform editing or per-track audio routing.
- [`src/components/molecules/main/TrackWaveform.tsx`](../../../../src/components/molecules/main/TrackWaveform.tsx) mounts the waveform manager. The active waveform engine in [`src/ts/main-page/track-waveform/`](../../../../src/ts/main-page/track-waveform/) uses module-level global audio and view state, so it represents one active `AudioBuffer`, not one canvas/state instance per project track.
- `TrackModel.audioBuffer` is optional and is deliberately omitted from project JSON/local-storage serialization. A saved project file therefore does not embed its audio samples.

## Audio lifecycle and editing

- [`audio/setup/init-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/init-audio.ts) initializes the browser `AudioContext` and audio nodes. [`audio/setup/load-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/load-audio.ts) loads `/audio/demo.mp3`; [`audio/import.ts`](../../../../src/ts/main-page/track-waveform/audio/import.ts) decodes user-selected audio.
- [`state.ts`](../../../../src/ts/main-page/track-waveform/state.ts) owns the active `AudioBuffer`, playback nodes/timing, selection, zoom/scroll, track offset, and waveform cache. `setAudioBuffer()` clears and dirties the cache.
- [`audio/edit.ts`](../../../../src/ts/main-page/track-waveform/audio/edit.ts) implements destructive edits by creating replacement `AudioBuffer`s, then calls `setAudioBuffer()`. Undo/redo retains prior buffers in memory.
- Playback and transport are in [`audio/playback/`](../../../../src/ts/main-page/track-waveform/audio/playback/); recording, effects, import/export, and buffer transforms are separate modules under [`audio/`](../../../../src/ts/main-page/track-waveform/audio/).

## Current project persistence contract

The currently supported `.needle` and browser-reload contract is **metadata only**, not audio recovery:

| Capability | Current behavior | Limitation |
|---|---|---|
| Project metadata | Project model fields and track metadata are written to `needle.project.current` on project changes and exported in the `.needle` JSON wrapper (`needleDawVersion: "1.0.0"`, `savedAt`, `project`). | Local-storage write errors are ignored; a browser download does not prove that a user retained the file. |
| Track layout | Track order, IDs, names, gain/pan/mute/solo/collapse flags, selection, and per-track `startOffset` are serialized. | Only the first project row displays the global waveform; per-track audio routing/editing and restoring a track offset into global waveform state are not established. |
| Audio samples and ownership | Neither local storage nor `.needle` stores `AudioBuffer` samples or a media reference. Audio import sets the global waveform buffer; it does not attach that buffer to the selected `TrackModel`. | Imported or edited audio cannot be recovered from the project file after reload. |
| Opening projects | Raw project JSON and the `.needle` wrapper are accepted; non-empty track arrays load metadata. Since audio is not embedded, opening clears the prior global audio buffer and audio-dependent selection/playhead/history state, and informs the user to import audio. | The source audio must be manually imported; no track-to-source relinking is implemented. |
| Reload recovery | The latest metadata is read from local storage when the project module initializes. | Audio, waveform selection, playhead, zoom/scroll, and undo/redo do not recover as project state; this is not crash recovery. |
| Invalid or missing data | Empty track arrays are rejected without replacing the active project; parse/read failures display an alert. A valid metadata-only file prompts that audio is absent. | Validation is not a complete project schema/version check; the loader currently ignores the wrapper version. Local-storage parse fallback and persistence failures are silent. |

### Media-format direction

For a future portable project contract, prefer a versioned project container with audio embedded as binary media alongside metadata. Browser file handles or external paths can be unavailable, permission-bound, moved, or renamed, so references alone do not provide reliable portability or recovery. Embedding increases project size and memory/processing cost; putting samples in local storage or base64 JSON would also amplify quota and serialization costs. A binary container can avoid base64 overhead, but requires a deliberate format and migration strategy. This is a recommendation, not an implemented capability: until that work exists, `.needle` is explicitly metadata-only and users must retain/re-import their source audio.

## Timeline and waveform rendering

- [`core/helpers/timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts) owns shared `timeToPixel()` and `pixelToTime()` transforms. The timeline ruler in [`TimelineToolbar.tsx`](../../../../src/components/molecules/header/toolbars/TimelineToolbar.tsx) uses them to position ticks.
- [`renderer.ts`](../../../../src/ts/main-page/track-waveform/renderer.ts) clears and draws the canvas, selects micro/medium/macro detail by samples-per-pixel, draws channel boundaries, selection, and playhead, and schedules interaction redraws.
- [`renderer/shapes/waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts) builds per-channel fine/coarse min/max/RMS caches and computes sample ranges and bounded macro amplitude positions. [`macro.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/macro.ts) consumes that cache; `medium.ts` and `micro.ts` read channel samples directly.
- [`manager.ts`](../../../../src/ts/main-page/track-waveform/manager.ts) connects pointer, keyboard, wheel, resize, loading, and cleanup behavior to the global waveform state.

## Implemented, partial, and not established

- **Source-confirmed:** a single active decoded buffer can be loaded/imported, edited, played, and drawn to the first waveform row; project metadata supports multiple rows and mixdown.
- **Partial:** later project rows are UI placeholders rather than independent waveform editors. Project serialization omits audio data.
- **Not established by this document:** browser-level correctness for arbitrary imported formats, all channel counts, long recordings, effects monitoring, and project round trips. Run task-specific checks before making those claims.

## When to update

Update this map when state ownership, module boundaries, data flow, project serialization, or which project rows render actual audio changes. Link to the implementation and label incomplete or unverified workflows rather than describing intended features as complete.
