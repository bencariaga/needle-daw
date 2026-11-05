# Audacity 3.7.9 waveform reference comparison

**Purpose:** Capture only source-verified Audacity patterns that can inform Needle. Audacity behavior, Needle behavior, and proposed adaptation are separate below.

## Pinned source

The local checkout `C:\Users\Benhur\OneDrive\Documents\Hello\audacity` is at tag `Audacity-3.7.9`, commit `86d74c770974b25188ca2f23bcce47c1181bd08a`.

- [`WaveDataCache.cpp`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/libraries/lib-wave-track-paint/waveform/WaveDataCache.cpp) — `MakeDefaultDataProvider()` requests samples or cached MinMaxRMS summaries; `WaveDataCache::InitializeElement()` selects raw samples below 256 samples/column, 256-sample summaries at/above 256, and 64*1024 summaries at/above 64k. It assembles column summaries across data blocks, tracks available columns, and records cache initialization timing.
- [`WaveDataCache.h`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/libraries/lib-wave-track-paint/waveform/WaveDataCache.h) — defines sample-block data types, per-column cache elements, and the cache bound to a `WaveClip` and channel. Note: its comment for `MinMaxRMS64k` repeats “256 samples”; the implementation in `.cpp` uses 64*1024.
- [`WaveBitmapCache.cpp`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/libraries/lib-wave-track-paint/waveform/WaveBitmapCache.cpp) — selection state chooses normal/selected colors per display column; with clipping display enabled, a column whose extrema cross `-MAX_AUDIO`/`MAX_AUDIO` is painted with a clipping color. This is a display threshold, not historical clipping provenance.
- [`ProjectTimeRuler.cpp`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/src/ProjectTimeRuler.cpp) — `ProjectTimeRuler::Impl` owns a `Ruler`, switches between time and beats formats, and invalidates the ruler when the project time signature changes.
- [`WaveTrack.cpp`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/libraries/lib-wave-track/WaveTrack.cpp) — `WaveTrack::HandleClear()` affects clips whose play regions intersect the requested selection; `WaveTrack::Trim()` uses clip play bounds and clears material beyond selection edges where no clip contains the bound.
- [`WaveClip.cpp`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/libraries/lib-wave-track/WaveClip.cpp) — `WaveClip::ClearSequence()` intersects the requested time range with sequence start/end before converting to sequence sample positions.
- [`WaveTrackControls.cpp`](https://github.com/audacity/audacity/blob/86d74c770974b25188ca2f23bcce47c1181bd08a/src/tracks/playabletrack/wavetrack/ui/WaveTrackControls.cpp) — `SplitStereo()` separates channel tracks and explicitly sets hard-left/right pan for “Split Stereo Track”; “Split Stereo to Mono” skips that hard-pan adjustment. The menu enables split/swap for stereo tracks and enables Make Stereo when the next track is mono. The join implementation pairs adjacent mono tracks, checks clip alignment, and otherwise warns before rendering; Needle instead requires sample-aligned offsets and compatible mix settings because it has a single-buffer-per-track model and no render-confirmation flow. Needle's “Split Stereo to Mono” explicitly centers both resulting tracks.

These are direct source observations at the stated commit, not claims that Needle uses equivalent internals.

## Needle's current adaptation

- Needle uses per-channel 512- and 65536-sample min/max/RMS caches in [`waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts), rather than Audacity's 256/64k thresholds and clip-owned cache. The smaller fine block bounds repeated raw scans at unaligned pixel edges, with higher cache storage than the previous 4096/64k policy.
- Needle shares pixel/time transforms in [`timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts); `TimelineToolbar.tsx` calculates visible ticks from viewport duration and available width.
- Needle keeps one audio buffer per track rather than Audacity's multi-clip track model. Editing intersects time selections with that buffer's timeline bounds before conversion to buffer-relative sample ranges, while the viewport and time selection can navigate into empty and negative timeline space. Moving a block preserves its audio samples and selected blocks move as one undoable operation. Safe horizontal navigation limits derive from JavaScript pixel and sample-coordinate precision, not the current audio end.
- Needle's project-wide chronological undo/redo history includes audio edits and track-structure snapshots, but it does not model clip-level editing or persist history in `.needle` files. Stereo mixdown's pan routing is checked against Web Audio `StereoPannerNode` output for representative pan values in [`multitrack.spec.mjs`](../../../../tests/browser/multitrack.spec.mjs); this is a Needle regression check, not an Audacity source claim.
- Needle now maps shared timeline selection edits independently over selected populated tracks, with grouped undo/redo, and keeps copy/paste track channel/rate-compatible. This retains Needle's single-buffer track model; it does not provide Audacity-style per-clip boundaries or render-time clip alignment.
- Needle's cached renderer tests are in [`tests/waveform-data.test.mjs`](../../../../tests/waveform-data.test.mjs). They verify the listed helper behavior, not visual equivalence with Audacity.

## Appropriate use

Use Audacity as a reference for multiresolution summaries, per-column selection styling, and separating time-ruler format/state. Preserve Needle's architecture and independently test any adaptation. Do not copy code without reviewing its license and required notices; the source files above declare GPL-2.0-or-later.

Update this comparison only after inspecting the pinned source symbols again. Record exact behavior and commit, not just file-name similarity.
