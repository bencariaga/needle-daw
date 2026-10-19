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
- `TrackModel.audioBuffer` is optional and remains transient; local storage stores metadata only. Versioned `.needle` files embed the current global waveform buffer and associate it with the first rendered track through `mediaId`.

## Audio lifecycle and editing

- [`audio/setup/init-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/init-audio.ts) initializes the browser `AudioContext` and audio nodes. [`audio/setup/load-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/load-audio.ts) loads `/audio/demo.mp3`; [`audio/import.ts`](../../../../src/ts/main-page/track-waveform/audio/import.ts) decodes user-selected audio.
- [`state.ts`](../../../../src/ts/main-page/track-waveform/state.ts) owns the active `AudioBuffer`, playback nodes/timing, selection, zoom/scroll, track offset, and waveform cache. `setAudioBuffer()` clears and dirties the cache.
- [`audio/edit.ts`](../../../../src/ts/main-page/track-waveform/audio/edit.ts) implements destructive edits by creating replacement `AudioBuffer`s, then calls `setAudioBuffer()`. Undo/redo retains prior buffers in memory.
- Playback and transport are in [`audio/playback/`](../../../../src/ts/main-page/track-waveform/audio/playback/); recording, effects, import/export, and buffer transforms are separate modules under [`audio/`](../../../../src/ts/main-page/track-waveform/audio/).

## Current project persistence contract

The `.needle` file format embeds the active waveform audio in a versioned binary container. Browser local storage remains metadata-only:

| Capability | Current behavior | Limitation |
|---|---|---|
| Project metadata | Track/project metadata remains in `needle.project.current`; `.needle` embeds a project snapshot in the v1 manifest. | Local-storage write failures remain ignored; a browser download event does not prove that a user retained the file. |
| Track layout and media ownership | Track layout and properties are serialized. The active buffer is associated with the first waveform-rendered track using its stable `mediaId`. | Only the first row owns audio in this format; other rows remain metadata placeholders, not independent audio tracks. |
| Audio samples | `.needle` v1 stores the current decoded `AudioBuffer` samples as channel-planar little-endian Float32 values. This includes edits reflected in the active buffer; it does not preserve original source-file bytes. | Files are limited to 512 MiB; serialization/opening temporarily require the file bytes and decoded buffer in memory. |
| Opening projects | V1 files validate and reconstruct the buffer before replacing active project/audio state. Legacy raw JSON and JSON wrappers remain readable as metadata-only projects; these clear stale audio and warn that audio is absent. | Selection, playhead, zoom/scroll, and undo/redo remain transient. Browser local-storage reload is not audio recovery or crash recovery. |
| Invalid or missing data | Empty-track metadata, malformed/truncated containers, unsupported versions, invalid media dimensions/references, and over-limit files are rejected without replacing the active project or buffer. | The current file schema is deliberately limited to one embedded audio payload associated with the primary waveform track. |

### `.needle` v1 binary layout and boundaries

The fixed 16-byte header contains the 8-byte magic `NDWPROJ\0`, a little-endian uint32 format version (`1`), and a little-endian uint32 UTF-8 manifest length. The manifest contains project metadata and media metadata (`mediaId`, channel count, sample rate, frame count, `float32le-planar` encoding, payload-relative byte offset, and byte length). The remaining bytes are channel-planar IEEE-754 Float32 samples encoded explicitly little-endian.

The reader validates the header/version, manifest/schema, unique track IDs, first-track media association, channel/sample-rate/frame constraints, payload bounds, exact media length, and the 512 MiB file-size cap before allocating the `AudioBuffer`. It reconstructs all samples before stopping playback or committing project state. Unsupported versions and malformed files report an error and preserve the current project/audio. Project save builds the complete file before initiating a browser download; the browser cannot confirm durable user retention.

This is a single-active-waveform persistence slice, not multitrack media routing. External-media relinking, autosave/recovery, editing history, and transient UI-state persistence are not included. Legacy JSON project files remain readable as metadata-only projects and continue to warn when audio must be re-imported.

## Timeline and waveform rendering

- [`core/helpers/timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts) owns shared `timeToPixel()` and `pixelToTime()` transforms. The timeline ruler in [`TimelineToolbar.tsx`](../../../../src/components/molecules/header/toolbars/TimelineToolbar.tsx) uses them to position ticks.
- [`renderer.ts`](../../../../src/ts/main-page/track-waveform/renderer.ts) clears and draws the canvas, selects micro/medium/macro detail by samples-per-pixel, draws channel boundaries, selection, and playhead, and schedules interaction redraws.
- [`renderer/shapes/waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts) builds per-channel fine/coarse min/max/RMS caches and computes sample ranges and bounded macro amplitude positions. [`macro.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/macro.ts) consumes that cache; `medium.ts` and `micro.ts` read channel samples directly.
- [`manager.ts`](../../../../src/ts/main-page/track-waveform/manager.ts) connects pointer, keyboard, wheel, resize, loading, and cleanup behavior to the global waveform state.

## Implemented, partial, and not established

- **Source-confirmed:** a single active decoded buffer can be loaded/imported, edited, played, and drawn to the first waveform row; project metadata supports multiple rows and mixdown.
- **Partial:** later project rows are UI placeholders rather than independent waveform editors. Browser local storage does not restore audio; `.needle` file persistence currently supports only the active waveform buffer on the primary row.
- **Not established by this document:** browser-level correctness for arbitrary imported formats, all channel counts, long recordings, effects monitoring, and project round trips. Run task-specific checks before making those claims.

## When to update

Update this map when state ownership, module boundaries, data flow, project serialization, or which project rows render actual audio changes. Link to the implementation and label incomplete or unverified workflows rather than describing intended features as complete.
