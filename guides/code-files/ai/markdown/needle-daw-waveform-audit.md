# Needle DAW waveform audit

**Evidence snapshot:** repository `main`, starting `HEAD` `e94eaf0e13d2bbef0e56181591a3fc97628ebc00` (2026-10-17). Findings below were rechecked against source during the documentation integration task. Re-verify after relevant changes.

## Confirmed and addressed

| Finding | Evidence | Status |
|---|---|---|
| Multichannel divider interaction falsely appeared active for 3+ channels. `renderer.ts` used the adjustable split only for stereo, while `manager.ts` allowed divider hit/hover/double-click for `numberOfChannels >= 2`. | `getChannelBoundaries()` and `isStereoDividerHit()` in [`channel-layout.ts`](../../../../src/ts/main-page/track-waveform/renderer/calculations/channel-layout.ts); focused cases in [`waveform-channel-layout.test.mjs`](../../../../tests/waveform-channel-layout.test.mjs). | Fixed: divider interaction is stereo-only; other layouts remain evenly divided and do not advertise the no-op divider. |
| The macro cache uses actual channel samples and two summary levels; `setAudioBuffer()` invalidates it. | [`waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts), [`macro.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/macro.ts), [`state.ts`](../../../../src/ts/main-page/track-waveform/state.ts). Existing regression tests compare summaries with a raw-sample oracle. | Source-confirmed; helper behavior covered by the focused test file, not browser-tested. |

## Confirmed limitations and open risks

- **Eager cache cost — source-confirmed, impact unmeasured:** `ensureCache()` calls `buildChannelCache()` for each channel on the drawing path. Cache building scans sample data synchronously and builds fine and coarse levels. No long-recording timing, frame-stall measurement, or browser profiling has been run; do not call this a measured performance defect.
- **Clip-offset editing — source-confirmed mismatch, exact user-visible scope needs a focused reproduction:** waveform samples are positioned using `trackStartOffset`, and pointer selection stores timeline times. `audio/edit.ts` currently converts those times directly to sample indices without visibly subtracting the offset. Trace selection, editing, playback, and trim semantics together before changing it; offset-aware edits can affect cut points, paste cursors, and clip placement.
- **Threshold semantics — source-confirmed:** cache and direct renderers mark displayed samples at or beyond ±1. This is a numeric threshold, not evidence of historical clipping. Exact full-scale values satisfy the condition too.
- **Track rendering — source-confirmed limitation:** `DawMain.tsx` mounts the actual `TrackWaveform` only for row 0; later rows are metadata placeholders. `TrackModel` and mixdown support do not provide independent waveform canvases or per-track live routing.
- **Direct-path bounds and silence appearance — not browser-verified:** micro/medium paths map raw samples directly to y coordinates; only macro amplitude mapping uses `sampleToCanvasY()`. Micro stem mode draws a mark for every finite sample, including zero. Geometry and silence appearance need browser checks before changes.

## Verification limits

The focused Node tests exercise pure production helpers. They do not verify AudioBuffer lifecycle wiring, mouse interaction in a browser, multi-track editing, imported audio, long-file responsiveness, ruler/selection/playhead alignment, or visual clipping colors.

Update this audit when a risk is reproduced, disproved, fixed, measured, or superseded. Keep severity and evidence explicit; do not turn a source-level possibility into a confirmed runtime defect.
