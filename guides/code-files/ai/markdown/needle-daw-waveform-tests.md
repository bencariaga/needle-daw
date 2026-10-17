# Waveform verification plan

**Purpose:** Run small deterministic checks for sample aggregation and channel geometry, then use explicit manual gates for behavior that pure functions cannot establish.

## Available automated checks

There is no `test` script or configured test framework in `package.json`. The test files use Node's built-in `node:test` and import production TypeScript directly using Node 24 type stripping:

```powershell
node --experimental-strip-types --test tests\waveform-edit-range.test.mjs tests\waveform-data.test.mjs tests\waveform-channel-layout.test.mjs
```

The renderer summary tests compare actual production helpers with a simple raw-sample oracle. Do not copy the production aggregation algorithm into the expected-value path.

| Case | Input/procedure | Expected result | Failure indicates |
|---|---|---|---|
| Silence and quiet values | Zero buffer; then tiny positive/negative Float32 samples | Zero summary for silence; quiet extrema and RMS remain nonzero and match raw data | Synthetic waveform or lost low-level samples |
| Full scale and over-range | Include `-1`, `1`, `< -1`, and `> 1` | Actual min/max remain distinct; threshold summary includes exactly the values the source tests | Threshold or summary semantic regression (not historical clipping evidence) |
| Fractional offsets | Map adjacent pixels with non-integer scroll, clip offset, and samples-per-pixel | Half-open sample ranges remain clamped and adjacent with no gap or duplicate index | Time/sample alignment defect |
| Offset edit ranges | Use an 8-sample buffer at 4 Hz, clip start `1.375 s`, and timeline selection `[1.625, 2]`; also test reversed, clipped, and out-of-clip ranges | Resolve to buffer samples `[1,3)`; cut leaves only the unselected samples; trim retains `[11,12]` in the deterministic fixture | Timeline/buffer coordinate mismatch or incorrect destructive edit |
| Offset clip viewport boundary | With the same buffer/offset and width `800`, zoom `2`, map the rightmost pixel after maximum scrolling; also check zero-offset scrolling | Rightmost pixel maps to timeline end `3.375 s` and selects `[7,8)`; zero-offset max scroll remains `(zoom - 1) * width` | Pointer/scroll bound uses buffer duration instead of clip timeline end |
| Selection drag event-binding integration | Dispatch `mousedown` on the container, `mouseleave`, then window `mousemove` and outside `mouseup` through `bindSelectionDragEvents()`; use `clientXToClipTime()` and `timelineSelectionToSampleRange()` with offset `1.375 s`, `3000 Hz`, 6000 samples, zoom `2`, and differing CSS/backing widths | The clip-end drag maps to `[5833,6000)`; final samples are targeted, mouse-up finishes once, post-release moves are ignored; reverse drags normalize correctly | Listener wiring, pointer-leave lifecycle, coordinate scaling, or exclusive clip-end mapping regressed |
| Browser drag smoke test | In the live app, drag a selection past the waveform's right edge while a nonzero-offset clip is scrolled to its end | Window-level pointer tracking keeps selection active through mouseup and reaches the clip endpoint | Browser-only defect not represented by the event-binding test |
| Cache boundaries | Exercise fine/coarse block edges, partial ranges, and final partial block | Cached min/max/RMS/count/threshold extrema match raw aggregation | Cached aggregation or boundary defect |
| Channel layout and divider | Test stereo ratios and 3-/4-channel layouts with several hit coordinates | Stereo uses adjustable split and hit region; multichannel remains equal-height and is not reported as draggable | Layout/hit-test disagreement |
| Cache lifecycle | Replace source AudioBuffer, then redraw; zoom/scroll without replacement | New buffer rebuilds cache; view changes reuse summaries | Stale summaries or needless rebuild |

The waveform-data, channel-layout, offset edit-range, and selection-drag event-binding cases are automated in [`tests/waveform-data.test.mjs`](../../../../tests/waveform-data.test.mjs), [`tests/waveform-channel-layout.test.mjs`](../../../../tests/waveform-channel-layout.test.mjs), [`tests/waveform-edit-range.test.mjs`](../../../../tests/waveform-edit-range.test.mjs), and [`tests/waveform-selection-drag.test.mjs`](../../../../tests/waveform-selection-drag.test.mjs). Run all focused cases together with:

```powershell
node --experimental-strip-types --test tests\waveform-selection-drag.test.mjs tests\waveform-edit-range.test.mjs tests\waveform-data.test.mjs tests\waveform-channel-layout.test.mjs
```

The earlier direct timeline-to-sample regression failed with `[7,8)` instead of `[1,3)`. The follow-up viewport regression also failed against the previous scroll/pointer bounds: the rightmost scrolled point was `2 s`, not the offset clip end `3.375 s`. The current event-binding test dispatches actual Node `EventTarget` events through the production container/window listener binding, then exercises production coordinate and timeline-to-sample helpers. It is not a DOM/browser test of the full React `initTrackWaveform()` initialization. Cache lifecycle is currently source-reviewed, not covered by a test: `state.setAudioBuffer()` nulls/marks dirty, and zoom/scroll setters do not invalidate summaries.

**Browser smoke test (2026-10-17):** In Chromium, the requested 4 Hz `AudioBuffer` fixture was rejected because Web Audio requires sample rates of at least 3000 Hz. The equivalent-duration browser fixture used a real mono `AudioBuffer` at 3000 Hz with 6000 samples, offset `1.375 s`, and distinctive final-eight sample values. Before the `handleMouseLeave()` correction, dragging from `3.3191676 s` past the right canvas edge stopped at `3.3676792 s` and mapped to `[5833,5978)`. After the correction, the same drag reached `3.375 s`, mapped to `[5833,6000)`, and included the final sample. Browser clicks at sample-resolving zoom mapped first/middle/final samples to `0`, `3000`, and `5999`; the zero-offset middle-sample case mapped to `3000`. Actual delete removed only the last selected sample; undo restored it and redo removed it again. The ruler tick and selection overlay endpoint both measured x `907` in canvas coordinates at that zoom (canvas CSS width `906.72 px`, backing width `907 px`). This is a manual browser regression, not part of the Node test runner.

**Prior selection-lifecycle test (superseded):** the earlier test exercised `SelectionDragLifecycle` in isolation and did not verify event registration. It was replaced by the event-binding test described below.

**Fresh browser smoke test at starting `HEAD` `b4eb016` plus the current lifecycle refactor (2026-10-17):** Using the live Vite app and Chromium, injected a real 3000 Hz / 6000-sample `AudioBuffer` with offset `1.375 s`, set zoom to `2`, and scrolled to the clip endpoint. Derived the drag start from the canvas rectangle, backing width, zoom, scroll, and desired timeline time; dragged beyond the canvas and released outside. A temporary container listener confirmed one `mouseleave`; the app selection ended at `3.375 s` and mapped to `[5830,6000)`. Moving again after mouse-up left the selection unchanged. The start mapped to sample 5830 due to CSS/backing-width scaling; the endpoint and exclusive sample end were exact. This fresh browser observation is distinct from the Node test and does not claim the browser interaction is part of the repository's automated suite.

**Persistent event-binding regression at starting `HEAD` `a5b8c6f` (2026-10-17):** `bindSelectionDragEvents()` now owns and registers the container `mousedown`/`mouseleave` and window `mousemove`/`mouseup` listeners used by `manager.ts`. [`waveform-selection-drag.test.mjs`](../../../../tests/waveform-selection-drag.test.mjs) dispatches real Node `EventTarget` events through that production binding, uses non-equal CSS/backing widths and scrolled clip geometry, and passes the production `clientXToClipTime()` and `timelineSelectionToSampleRange()` conversions. The positive-offset endpoint case returns `[5833,6000)`, verifies the distinct final eight samples are inside the selected range, and confirms only the intended prefix remains after deletion. A reversed selection maps to `[4275,4875)`; no-active and post-mouseup movement do not change selection. A mutation check temporarily made mouseleave clear active selection; the endpoint test then failed at the expected end time (`3.3193333` rather than `3.375`), and passed after restoring the correct behavior. The full focused suite passed 17/17, TypeScript project check passed, and `git diff --check` passed.

This persistent test verifies production event-listener binding and lifecycle using Node `EventTarget`, but does not run the full React/DOM manager initialization. No browser automation or DOM testing package is declared or installed; the separate Chromium smoke test above remains manual evidence, not automated coverage.

## Browser/manual acceptance checks

Run only when browser verification is in scope. Use a short known PCM fixture with distinct sample/channel patterns and record the browser/runtime.

1. **Import and channels:** import mono, stereo, and 3-channel audio. Confirm each channel has the expected independent pattern, equal channel bounds for 3-channel audio, and an adjustable divider only for stereo. Fail if channels are duplicated, omitted, overlap, or show a nonfunctional resize cursor.
2. **Silence/clipping:** render exact silence, a quiet tone, exact ±1 samples, and over-range values when the toolchain allows. Confirm silence stays visually quiet; warnings are localized to threshold-crossing display regions and are not treated as proof of historical clipping.
3. **Ruler/zoom/scroll:** place a known transient at a known time, zoom and horizontally scroll, and compare it with ruler labels. Fail if its time changes or it jumps, duplicates, or leaves a gap.
4. **Selection/playhead:** select known times with a nonzero clip offset, then seek and play. Confirm selection edges and playhead align with the same ruler positions. Perform a destructive edit only on a disposable fixture and verify the actual changed source interval.
5. **Long recording:** profile a representative long file in the target browser; record first-draw latency and frame responsiveness during zoom/scroll. Do not report improvement or acceptable performance without measurements and a stated device/browser.

The browser checks above are plans, not results. Do not say they passed unless executed and recorded. Update this plan when automated coverage or interaction semantics change.
