# Needle DAW DSP implementation guide

**Purpose:** Identify current processing entry points and avoid describing a control or module as active DSP without tracing its signal path.

## Current source-backed processing

- `audio/playback/controls.ts` connects the active `AudioBufferSourceNode` to the master `GainNode`. [`audio/setup/init-audio.ts`](../../../../src/ts/main-page/track-waveform/audio/setup/init-audio.ts) wires the initialized graph as source → gain → EQ → compressor → stereo panner → destination.
- The EQ module builds a chain of enabled `BiquadFilterNode`s between input/output nodes and provides pre/post `AnalyserNode`s in [`audio/eq.ts`](../../../../src/ts/main-page/track-waveform/audio/eq.ts). Graph presence is source-confirmed; verify UI parameter changes and audible output separately.
- The compressor module creates `DynamicsCompressorNode`, dry/wet and makeup gain paths, and analysers in [`audio/compressor.ts`](../../../../src/ts/main-page/track-waveform/audio/compressor.ts). Its declared sidechain settings alone do not prove a separate external sidechain signal.
- [`audio/tape.ts`](../../../../src/ts/main-page/track-waveform/audio/tape.ts) contains offline sample-buffer transformations and playback-rate controls; inspect the exact operation before calling it pitch-preserving.
- [`audio/warp.ts`](../../../../src/ts/main-page/track-waveform/audio/warp.ts) documents pitch-preserving stretch as requiring DSP; playback-rate/varispeed is not pitch preservation.
- The project model's gain/pan/mute/solo and mixdown are in [`src/ts/project.ts`](../../../../src/ts/project.ts). This is separate from the global playback graph, so do not assume every per-track property routes through an independent live channel strip.

## Implementation checklist

1. Trace UI control → settings/state update → node or sample processor → active playback/export path.
2. Preserve audio time/sample units and channel count; define how clipping/over-range values are handled at the specific processing stage.
3. For realtime graph changes, check reconnection, automation timing, bypass, and node cleanup. For offline changes, check buffer length, sample rate, interpolation, and cache invalidation.
4. Verify with a deterministic signal or parameter-level test where practical. A visible UI control, initialized node, or module comment is not evidence of audible behavior.

Keep this document current when a processing path is wired, removed, or its semantics change. It describes source presence, not a browser-verified signal-path certification.
