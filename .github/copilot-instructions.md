# Needle DAW — Copilot Repository Instructions

## Mission and priorities
- Build Needle DAW as a capable, coherent audio workstation. Prioritize correct user-facing frontend behavior and a maintainable architecture before native backend work.
- **Frontend first:** React, TypeScript, Vite, CSS/Tailwind, Canvas, and the Web Audio API are the current implementation environment. Defer Rust/Tauri/native integration until the frontend is substantially complete or the user explicitly changes this priority.
- Treat Audacity 3.7.9 as a behavioral and architectural reference—not as permission to replace Needle's architecture or copy code indiscriminately.
- Prefer the smallest complete, evidence-based change that advances the requested feature. Do not expand scope to adjacent features without approval.

## Repository truth and evidence
- The checked-out repository is the source of truth for Needle's current implementation. Inspect relevant files before proposing edits; do not assume old prompts, screenshots, prior assistant summaries, or Copilot reports still describe HEAD.
- Before substantive changes, consult the [AI documentation index](../guides/code-files/ai/markdown/README.md) and read only the references relevant to the task. Treat audit notes as evidence with stated limits, not as live source truth.
- Distinguish **observed**, **inferred**, **untested**, and **unknown**. Never claim a feature works merely because a handler, UI control, type, or function exists.
- Cite concrete repository evidence in reports: file paths and relevant symbols; provide line numbers only when verified against the current file.
- Never fabricate APIs, file contents, test results, commits, tool usage, benchmarks, or browser behavior.
- Before editing, inspect `git status --short --branch`, current `HEAD`, relevant diffs, and the narrow set of source files needed for the task. Preserve unrelated user changes. Do not reset, clean, stash, amend, rebase, or commit unless explicitly requested.
- If the working tree contains user changes, avoid overwriting them and state any relevant collision before proceeding.

## Technical conventions
- Follow the versions and scripts actually declared in `package.json`, lockfile, TypeScript configs, ESLint config, and existing source. Do not introduce a dependency or test framework when a built-in or existing solution is sufficient.
- Use TypeScript for application logic and React/TSX for UI. Reuse existing components, state patterns, event conventions, helpers, CSS variables, and project structure when suitable.
- Keep UI, audio processing, project state, rendering calculations, and persistence responsibilities appropriately separated. Avoid duplicate time/pixel math and duplicate audio-routing state.
- Preserve established naming, formatting, exports, accessibility, keyboard behavior, and styling conventions unless the task requires a deliberate change.
- Keep changes localized. Avoid unrelated refactors, broad formatting, speculative abstractions, generated-file edits, dependency changes, and changing public behavior outside the acceptance criteria.
- For audio code, consider sample rate, channel count, buffer lifetime, playback/recording state, selection boundaries, offsets, silence, clipping semantics, latency, memory, and cleanup as applicable.
- Do not label samples at or beyond ±1 as proof of historical clipping unless the application has valid clipping provenance. Describe what the code actually measures.

## Verification policy: narrow and explicit
- Do not automatically run build, lint, all tests, a development server, browser automation, benchmarks, or expensive scans after every edit.
- Run only verification required by the current user request or active phase. Prefer the narrowest deterministic check that answers the question.
- A task that explicitly asks for a focused test must run that focused test. Do not avoid a required check by citing the general preference against unnecessary verification.
- Do not configure a new test framework merely because an existing runner does not discover a test format. Check available runtimes and use a compatible direct invocation if appropriate; explain the command used.
- Never claim a check passed unless its command completed successfully. Report skipped checks plainly and briefly.
- Before finishing, inspect the final diff and run `git diff --check` when the task permits/requests a change review. Do not run unrelated checks just to create a longer report.
- Update the relevant project reference or test procedure when a change alters architecture, behavior, or verification steps; keep the documentation index links current.
- Do not commit or push unless explicitly asked.

## Research and reverse engineering
- When the user asks for reverse engineering, actually inspect the specified source/repository. Do not substitute a summary of Needle's own code for investigation of the reference implementation.
- Reference paths: Audacity checkout may be `C:\Users\Benhur\OneDrive\Documents\Hello\audacity`; another documented checkout is `C:\code-projects\audacity-3.7.9`. Confirm which path exists before using it. REA reference: https://github.com/morluto/rea.
- Use REA only for targets and workflows it actually supports. Verify its purpose, setup, platform support, and relevance first. If unavailable or unnecessary, explain why and continue with source navigation, history, symbols, tests, and build metadata. Never claim REA was used unless it was.
- Pin Audacity findings to the intended release. `release-3.7.9` is a branch name; verify the tag/commit instead of assuming a URL identifies a tag.
- Record the exact file, class/function, behavior, and evidence. Separate observed reference behavior from design recommendations for Needle. Check licenses and notices before copying code.

## Efficient workflow and final report
1. Restate the single active goal and explicit exclusions in one sentence.
2. Inspect repository state and only the files needed.
3. Identify acceptance criteria and the smallest implementation/test surface.
4. Make the minimal coherent change; do not stop at superficial UI wiring when behavior is required.
5. Run only authorized, relevant verification.
6. Inspect the final diff and report: changed files, behavior, evidence, exact checks/results, remaining limitations, and one next step.
- Keep progress narration minimal. Do not repeat large source files, the whole project tree, or historical reports unless requested.
- If a blocker prevents safe implementation, explain the blocker and provide the smallest useful alternative rather than inventing a workaround.
