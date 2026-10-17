# Waveform verification plan

**Purpose:** Run small deterministic checks for sample aggregation and channel geometry, then use explicit manual gates for behavior that pure functions cannot establish.

## Available automated checks

There is no `test` script or configured test framework in `package.json`. The test files use Node's built-in `node:test` and import production TypeScript directly using Node 24 type stripping:

```powershell
node --experimental-strip-types --test tests\waveform-data.test.mjs tests\waveform-channel-layout.test.mjs
```

The renderer summary tests compare actual production helpers with a simple raw-sample oracle. Do not copy the production aggregation algorithm into the expected-value path.

| Case | Input/procedure | Expected result | Failure indicates |
|---|---|---|---|
| Silence and quiet values | Zero buffer; then tiny positive/negative Float32 samples | Zero summary for silence; quiet extrema and RMS remain nonzero and match raw data | Synthetic waveform or lost low-level samples |
| Full scale and over-range | Include `-1`, `1`, `< -1`, and `> 1` | Actual min/max remain distinct; threshold summary includes exactly the values the source tests | Threshold or summary semantic regression (not historical clipping evidence) |
| Fractional offsets | Map adjacent pixels with non-integer scroll, clip offset, and samples-per-pixel | Half-open sample ranges remain clamped and adjacent with no gap or duplicate index | Time/sample alignment defect |
| Cache boundaries | Exercise fine/coarse block edges, partial ranges, and final partial block | Cached min/max/RMS/count/threshold extrema match raw aggregation | Cached aggregation or boundary defect |
| Channel layout and divider | Test stereo ratios and 3-/4-channel layouts with several hit coordinates | Stereo uses adjustable split and hit region; multichannel remains equal-height and is not reported as draggable | Layout/hit-test disagreement |
| Cache lifecycle | Replace source AudioBuffer, then redraw; zoom/scroll without replacement | New buffer rebuilds cache; view changes reuse summaries | Stale summaries or needless rebuild |

The first five cases are automated in [`tests/waveform-data.test.mjs`](../../../../tests/waveform-data.test.mjs) and [`tests/waveform-channel-layout.test.mjs`](../../../../tests/waveform-channel-layout.test.mjs). Cache lifecycle is currently source-reviewed, not covered by a test: `state.setAudioBuffer()` nulls/marks dirty, and zoom/scroll setters do not invalidate summaries.

## Browser/manual acceptance checks

Run only when browser verification is in scope. Use a short known PCM fixture with distinct sample/channel patterns and record the browser/runtime.

1. **Import and channels:** import mono, stereo, and 3-channel audio. Confirm each channel has the expected independent pattern, equal channel bounds for 3-channel audio, and an adjustable divider only for stereo. Fail if channels are duplicated, omitted, overlap, or show a nonfunctional resize cursor.
2. **Silence/clipping:** render exact silence, a quiet tone, exact ±1 samples, and over-range values when the toolchain allows. Confirm silence stays visually quiet; warnings are localized to threshold-crossing display regions and are not treated as proof of historical clipping.
3. **Ruler/zoom/scroll:** place a known transient at a known time, zoom and horizontally scroll, and compare it with ruler labels. Fail if its time changes or it jumps, duplicates, or leaves a gap.
4. **Selection/playhead:** select known times with a nonzero clip offset, then seek and play. Confirm selection edges and playhead align with the same ruler positions. Perform a destructive edit only on a disposable fixture and verify the actual changed source interval.
5. **Long recording:** profile a representative long file in the target browser; record first-draw latency and frame responsiveness during zoom/scroll. Do not report improvement or acceptable performance without measurements and a stated device/browser.

The browser checks above are plans, not results. Do not say they passed unless executed and recorded. Update this plan when automated coverage or interaction semantics change.
