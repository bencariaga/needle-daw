# Audio representation and level reference

**Purpose:** Apply audio-domain facts that affect Needle's current Web Audio implementation. This is a decision aid, not a general audio textbook.

## Samples, channels, and time

- Decoded audio is held in browser `AudioBuffer` objects. Access channel `c` through `getChannelData(c)`, which returns sample data as a `Float32Array`; channel count and sample rate are buffer properties.
- Sample index `n` is at buffer-relative time `n / sampleRate`. The active waveform renderer places that sample at `trackStartOffset + n / sampleRate` on the timeline.
- Do not silently assume stereo. `renderer.ts` enumerates all AudioBuffer channels; the project mixdown currently reads channel 0 and channel 1 (or duplicates mono to both outputs).
- Stereo track operations preserve channel sample arrays: split creates two mono buffers at the original track offset, either hard-panned left/right or center-panned; swap copies the right samples into channel 0 and left samples into channel 1. Make Stereo joins the focused mono track with its next mono neighbor only when sample rates and sample-aligned offsets match the buffer model, the gain/mute/solo state matches, and the tracks are both centered or hard-panned as a left/right pair. It places each source in its corresponding output channel, zero-filling sample-aligned timeline gaps and retaining the upper track's metadata. Audio edits and structural track operations share a chronological, transient undo/redo history; audio entries target tracks by ID.
- Cut, copy, delete, silence, trim, and paste apply the timeline selection to selected populated tracks, mapping the time range to each track's own sample rate, offset, and channel arrays. A multi-track edit is one undoable history operation; unselected tracks remain unchanged. Paste rejects mismatched selected-track counts, sample rates, or channel counts instead of silently retiming or discarding samples.
- Each Needle track still stores one continuous `AudioBuffer`, not independent clips. That block's offset may be negative; the focused block can be moved without copying its samples, and selected populated tracks preserve their relative offsets during grouped movement. The viewport and time selection can navigate before zero and through empty timeline space beyond audio. Numeric range is bounded by safe pixel/sample coordinates, not by the longest clip. A negative start is retained in project data; mixdown shifts its output origin to include pre-zero material.
- Project mixdown applies mono equal-power panning and matches Web Audio `StereoPannerNode` routing for stereo input; browser tests compare rendered samples at representative pan values. This describes the current mixdown implementation and does not establish parity for all browser implementations or arbitrary channel counts.
- Browser decoding is used by `audio/import.ts` and `audio/setup/load-audio.ts`. Supported source formats depend on the runtime's `decodeAudioData()` implementation. Verify imported-file behavior in the target browser rather than inferring it from the file input.

## Amplitude, gain, and clipping terminology

- Normalized PCM samples commonly fall in `[-1, 1]`, but processing can produce values at or outside those limits. Preserve the actual sample value for analysis and distinguish a full-scale value from an over-range value.
- A level meter or waveform threshold can identify a sample at/beyond a numeric threshold. It cannot prove that the signal was historically clipped before reaching Needle; such a claim requires provenance from the relevant processing stage.
- For amplitude gain, convert dB to linear with `10 ** (dB / 20)` and linear gain to dB with `20 * log10(gain)` for positive gain. `state.ts`, `audio/playback/controls.ts`, `audio/compressor.ts`, and project mixdown use amplitude-domain gain.
- Peak is the greatest absolute excursion (or separately reported positive maximum and negative minimum). RMS is `sqrt(sum(sample²) / count)` over the samples represented. Never compute a wide-range RMS by averaging block RMS values without weighting each block by its sample count.
- Silence has zero peak and RMS. A display may choose a minimum visible pixel for readability, but that must not be mistaken for nonzero audio.

## Where to look

- Active decoded buffer and sample rate: [`state.ts`](../../../../src/ts/main-page/track-waveform/state.ts).
- Import/decode: [`audio/import.ts`](../../../../src/ts/main-page/track-waveform/audio/import.ts), [`audio/setup/load-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/load-audio.ts).
- Editing creates replacement buffers: [`audio/edit.ts`](../../../../src/ts/main-page/track-waveform/audio/edit.ts).
- Project-level panning/gain/mixdown: [`src/ts/project.ts`](../../../../src/ts/project.ts).
- Waveform peak/RMS aggregation and numeric threshold: [`waveform-data.ts`](../../../../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts).

When changing sample rate, channel handling, gain, editing, or clipping display, add an assertion for the exact conversion/edge case and state what remains unverified in real audio playback.
