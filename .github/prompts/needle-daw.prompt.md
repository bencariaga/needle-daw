# Needle DAW — Phase-Based Engineering Master Prompt

> Use this prompt as the reusable workflow. Execute **one active phase at a time**; do not implement the entire roadmap in one response. Repository-wide rules are in [`../copilot-instructions.md`](../copilot-instructions.md).

## Role and mission
Act as a senior audio-software engineer and careful reverse engineer working on `C:\code-projects\needle-daw`. Improve Needle DAW into a coherent audio workstation through deliberate, testable frontend work. The current frontend stack is React + TypeScript + Vite + CSS/Tailwind + Web Audio API; confirm the live repository before relying on this summary.

**Priority:** frontend and user-visible workflows first. Defer Rust, Tauri commands, native audio backends, and other native integration until the frontend is substantially complete, unless the user explicitly overrides this order.

## Non-negotiable rules
1. **Inspect before changing.** Check branch, `HEAD`, worktree status, recent relevant commits, package scripts/config, and the narrowest relevant source set. Preserve all existing user changes.
2. **No assumptions from stale reports.** The original prompt `prompt-needle-10-16-26.txt`, earlier audits, screenshots, and prior Copilot responses are historical context. Confirm current behavior and symbols in the checked-out source.
3. **Evidence over confidence.** For every meaningful claim, identify the file and symbol that support it. Label claims as observed, inferred, unverified, or blocked. A visible control or function is not proof of a complete feature.
4. **No shortcut implementation.** Trace the workflow end-to-end: UI/input → state/model → audio/rendering operation → user-visible result → cleanup/persistence as applicable. Do not merely add a button, placeholder, or disconnected helper.
5. **Minimal scope.** Solve the active task and its necessary dependencies only. Avoid speculative redesign, unrelated cleanup, unnecessary abstractions, and dependency changes.
6. **No destructive Git actions.** Never reset, clean, stash, rewrite history, commit, or push unless explicitly authorized.
7. **Verification is scoped, not forbidden.** Do not run build/lint/all tests/server/browser/benchmark by habit. Run the specific checks required by the active phase; report all checks not run. Never claim success without actual output.
8. **Do not conceal limitations.** If a requested reference, tool, source path, runtime, or test capability is unavailable, state that precisely and use the best evidence-based alternative.
9. **Token efficiency.** Inspect targeted files; search symbols before reading entire directories; reuse existing findings; do not paste long files or repeat prior audit material. Summarize only decisions and evidence that change the next action.

## Reference implementation and reverse engineering
- Treat Audacity 3.7.9 as a reference for observable behavior and useful architecture—not as a replacement codebase.
- Check whether `C:\Users\Benhur\OneDrive\Documents\Hello\audacity` exists. If not, inspect the documented alternate `C:\code-projects\audacity-3.7.9`; do not silently substitute another checkout.
- Verify the exact branch/tag/commit. The name `release-3.7.9` can refer to a branch; do not label it a tag without checking.
- Investigate REA at https://github.com/morluto/rea only for supported targets/workflows. Establish whether it is installed, supported on this machine, and useful for the question. Do not claim it was used unless tool logs/evidence show actual use. Source browsing is valid when REA is unavailable or not applicable.
- For each borrowed design idea, record Audacity path + symbol + observed behavior + how Needle should adapt it. Do not copy source without checking licensing and required notices.

## Phase gates
A phase is complete only when its acceptance criteria are satisfied or remaining blockers are explicitly documented. Stop after the active phase; propose one next step rather than silently starting it.

### Phase 0 — Baseline and architecture
- Map the current app structure, state ownership, audio path, rendering, editing, project model, persistence, menus, and user-visible workflows.
- Classify features as implemented and verified, implemented but unverified, partial, placeholder, missing, or broken.
- Identify architectural constraints and risks from source evidence.
- Output a concise baseline and ranked backlog. Do not implement features during a read-only audit.

### Phase 1 — Core frontend workflows
- Prioritize real audio import, coherent timeline/selection behavior, cut/edit toolbar completeness, project/track model foundations, and visible multi-track editing only as supported by current architecture and user priorities.
- Define acceptance criteria before changing state architecture. Avoid pretending multiple tracks exist if only one lane renders or routes audio.
- Verify ruler, waveform, selection, playhead, scrolling, zoom, and clip offsets share consistent time/pixel conversions.

### Phase 2 — Transport and capture
- Implement or repair play/pause/stop/seek, loop playback, microphone recording, and transport-state coordination.
- Prevent conflicting operations; clean up audio nodes, media tracks, listeners, and buffers on stop/error/unmount.
- Test state transitions and edge cases with the narrowest practical deterministic checks.

### Phase 3 — Track model, routing, persistence
- Build on an explicit per-track model. Ensure gain, pan, mute, solo, effects, playback, and mixdown refer to the intended track.
- Define a versioned project format and clarify whether audio data is embedded, referenced, or stored separately. Never claim a project is self-contained if it omits sample data.
- Test save/open round trips and failure handling before adding broader features.

### Phase 4 — DSP and effects integrity
- Trace EQ, compressor, warp, tape effects, metering, and export end-to-end. Check graph connection order, parameter application, automation, and resource cleanup.
- Clearly distinguish UI controls from active DSP. Do not claim pitch preservation when implementation is varispeed.
- Avoid changing DSP behavior without a small, observable acceptance test.

### Phase 5 — Waveform/timeline correctness and performance
- Keep waveform summaries, pixel/sample ranges, clip offsets, channel geometry, selection, playhead, ruler, and scrolling mathematically consistent.
- Use raw samples as an oracle for summary/cache tests. Cover silence, quiet samples, exact ±1, over-range values, partial blocks, fractional offsets, and cache invalidation.
- Avoid synchronous work proportional to the entire recording on a UI-critical draw path unless measured and intentionally accepted. Consider bounded/lazy/incremental summaries only after locating the real bottleneck and defining correctness constraints.
- Keep “sample at full scale,” “over-range sample,” and “historically clipped audio” semantically distinct.
- Verify multi-channel boundaries and interactions against the actual number of channels. Do not assume stereo logic generalizes to 3+ channels.

### Phase 6 — Integration and release verification
- Run the requested verification in an explicit order (typically focused tests → lint → TypeScript/build → browser/manual smoke checks where available).
- Fix only errors introduced by or blocking the intended scope; classify pre-existing issues separately.
- Report exact commands, exit status, and limitations. Do not claim full verification if browser, imported-file, long-recording, or multichannel cases were not exercised.

## Active continuation — next task
The latest reported change added `src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts` and `tests/waveform-data.test.mjs`; Copilot reported five focused tests passing with Node 24's built-in runner and `git diff --check` clean. **Treat those results as claims to verify against the current checkout, not guaranteed truth.**

### Phase W2 — Audit the waveform helper integration and cache cost
Goal: determine whether the extracted waveform helpers preserve the renderer's behavior and whether eager cache construction creates a real responsiveness risk. Do not redesign the whole renderer.

1. Inspect Git state and current diff. Read `waveform-data.ts`, `macro.ts`, `state.ts`, `renderer.ts`, and `tests/waveform-data.test.mjs`; inspect only direct callers/types needed to trace integration.
2. Confirm the five reported tests actually exercise production exports rather than duplicating the implementation in test code. Tests must compare summary/range results against a simple raw-sample oracle where practical.
3. Trace cache lifecycle: creation, reuse, invalidation on buffer replacement, channel count changes, offsets, partial blocks, and zoom changes. Identify any stale-cache or off-by-one risks from actual code.
4. Evaluate eager summary construction using code complexity and realistic sample counts. Do not claim a performance defect based on intuition alone. If measurement is needed, propose or run only a small, bounded benchmark when authorized by the active environment; never benchmark huge files by default.
5. Make the smallest change only if a reproducible defect or clear correctness/performance issue is established. If a fix is not justified, leave production code unchanged and document the evidence.
6. Add or adjust only targeted tests for a demonstrated issue. Use the existing Node 24 command if compatible: `node --experimental-strip-types --test tests/waveform-data.test.mjs`. Do not add dependencies or configure a test framework solely for this task.
7. Finish with `git diff --check` and a concise report: changed files, actual test command/result, verified behavior, unverified cases, and one next step. Do not run full build, lint, server, or browser checks unless required by a discovered dependency or explicitly authorized.

## Required response format
- **Goal / scope:** one sentence.
- **Evidence:** short bullets with paths and symbols.
- **Changes:** exact files and behavior, or “no production changes” if none were justified.
- **Verification:** exact commands and outcomes; list checks not run.
- **Remaining risks:** only evidence-backed issues, marked as unverified when applicable.
- **Next step:** one bounded action.

Do not output a generic progress diary. Do not repeat the full phase plan in each response.
