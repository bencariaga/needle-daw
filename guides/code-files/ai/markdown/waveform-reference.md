# Waveform rendering contract

**Purpose:** Define the sample/time/pixel invariants to preserve when changing the active canvas renderer. Automated helper tests do not certify browser alignment; see the [test plan](needle-daw-waveform-tests.md).

## Coordinate contract

- Let `N = audioBuffer.length`, `f = audioBuffer.sampleRate`, `D = audioBuffer.duration`, canvas width `W`, zoom `z`, and horizontal pixel scroll `s`. The virtual timeline width is `V = W * z`; source samples per pixel are `N / V`.
- The ruler and timeline events use `timeToPixel(t) = t / D * V - s` and inverse `pixelToTime(x) = (x + s) / V * D` from [`core/helpers/timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts). `D` remains the seconds-per-pixel scale derived from buffer duration; the current single audio block shifted by `o` ends at timeline time `o + D`. Pointer selection uses `clientXToTimelineTime()` to scale CSS coordinates to canvas backing pixels and can address empty space or negative time. Horizontal scroll is not clamped to audio boundaries; it is bounded by safe pixel/sample-coordinate precision. Keep the same `V` and `s` when positioning ticks, selections, and the playhead.
- A clip shifted by `o` seconds places buffer sample `n` at timeline time `o + n / f`. In sample coordinates the current renderers subtract `o * f`; in pixels the micro renderer uses `(o*f + n) / samplesPerPixel - s`. Zoom and scroll change display coordinates, not sample data or cache contents.
- Drag selection remains active after the pointer leaves the waveform container because its move/up listeners are on `window`; the endpoint is then clamped to the clip timeline bounds. `handleMouseLeave()` must not clear the active-selection flag before mouseup.
- `getPixelSampleRange()` maps each macro pixel interval to a half-open sample range using ceiling boundaries and clamps it to `[0,N]`. Preserve adjacent-column continuity and test fractional offsets around cache boundaries.

## Channel and amplitude contract

- The canvas renders each `AudioBuffer` channel independently. `getChannelBoundaries()` divides non-stereo layouts evenly; only exactly two channels use the adjustable `channelSplitRatio`. Divider hit testing must match the adjustable layout.
- The focused track's interactive divider uses the shared waveform state while dragging, then commits the result to that track's `channelSplitRatio`. Focusing another track loads its own ratio; static stereo waveforms and amplitude rulers render with their corresponding track ratio. The ratio is saved with project metadata, independently of audio samples.
- The amplitude baseline is the channel midpoint and nominal amplitude span is half the channel height. Each channel's waveform draw is canvas-clipped to that channel's vertical region, preventing over-range direct samples and stroke edges from bleeding into adjacent channels. Macro extrema are also bounded by `sampleToCanvasY()`.
- Macro rendering at 512 or more samples per pixel lazily builds per-channel cache chunks aligned to the 65536-sample coarse block size. Each requested chunk contains the existing 512-sample fine and 65536-sample coarse min/max/RMS summaries; partial query ranges use raw samples. Lower-detail ranges below 512 samples per pixel are summarized directly from raw samples and do not build chunks. `state.setAudioBuffer()` invalidates all chunks, while zoom/scroll/clip movement reuse built chunks and add only newly requested regions. Construction and storage are proportional to requested chunks, not the full source length; each full 65536-sample chunk uses `24 × (ceil(65536/512) + 1)` bytes per channel for summaries, in addition to its view into the source samples. Per visible pixel, range aggregation combines raw edge samples, fine summaries at coarse-block boundaries, and complete coarse blocks; rendering remains proportional to visible pixel count plus the summaries needed for each pixel.
- A zero-valued sample is silence even if a particular display mode elects to draw a minimum-size mark. Selected audio is overlaid after waveform drawing; the playhead and ruler use the timeline mapping. Confirm stacking and alignment in the browser when changing presentation.

## Numeric warning semantics

- The cache records values `<= -1` and `>= 1`; medium/micro paths check the displayed raw samples against those thresholds. These are threshold indicators, not proof of historical clipping.
- Full-scale `-1`/`1` and over-range values must remain distinct in summaries and tests. Avoid recoloring whole columns or channels based on one threshold sample.

## Ownership map

| Concern | Current source |
|---|---|
| Shared time/pixel conversion | [`timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts) |
| Detail selection, selection overlay, channels, playhead | [`renderer.ts`](../../../../src/ts/main-page/track-waveform/renderer.ts) |
| Pixel sample ranges, summaries, macro amplitude mapping | [`waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts) |
| Per-channel geometry and stereo divider hit test | [`channel-layout.ts`](../../../../src/ts/main-page/track-waveform/renderer/calculations/channel-layout.ts) |
| Cached macro drawing | [`macro.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/macro.ts) |
| Direct sample paths | [`micro.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/micro.ts), [`medium.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/medium.ts) |
| Pointer, zoom, scroll, offset interactions and clip-end-aware boundaries | [`manager.ts`](../../../../src/ts/main-page/track-waveform/manager.ts), [`core/events/click.ts`](../../../../src/ts/main-page/track-waveform/core/events/click.ts), [`core/helpers/timeline.ts`](../../../../src/ts/main-page/track-waveform/core/helpers/timeline.ts), [`renderer/calculations/clamp-scroll.ts`](../../../../src/ts/main-page/track-waveform/renderer/calculations/clamp-scroll.ts), [`core/events/scroll.ts`](../../../../src/ts/main-page/track-waveform/core/events/scroll.ts) |
| Ruler ticks | [`TimelineToolbar.tsx`](../../../../src/components/molecules/header/toolbars/TimelineToolbar.tsx) |

Update this contract whenever coordinate units, channel layout, cache block policy, selection semantics, or renderer ownership changes.
