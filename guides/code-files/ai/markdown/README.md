# Needle DAW AI engineering references

This directory is the entry point to concise, project-specific facts and procedures for coding sessions. The checked-out source and executed checks remain authoritative; audit notes are time-bounded evidence, not substitutes for inspecting current code.

## Start here

1. Read [Copilot repository instructions](../../../../.github/copilot-instructions.md) for durable scope, evidence, safety, and verification rules.
2. For a new engineering task, use the [Needle DAW master prompt](../../../../.github/prompts/needle-daw.prompt.md); execute one phase or bounded task at a time.
3. Read this index, then choose the project reference and test procedure matching the task.
4. Confirm source paths and claims against the current checkout before changing code or reporting behavior.

## Choose references by task

| Task | Read |
|---|---|
| Understand modules, state ownership, and data flow | [Project architecture](project-architecture.md) |
| Import, represent, mix, or route audio; reason about samples, channels, gain, or levels | [Audio reference](audio-reference.md) |
| Implement or assess filters, compression, playback-rate effects, and processing | [DSP reference](dsp-reference.md) |
| Change waveform geometry, zoom, scrolling, selection, playhead, cache, or clipping marks | [Waveform contract](waveform-reference.md), then [waveform test plan](needle-daw-waveform-tests.md) |
| Compare waveform behavior with upstream Audacity | [Audacity reference comparison](needle-daw-audacity-reference.md) |
| Investigate known waveform defects or performance risks | [Waveform audit](needle-daw-waveform-audit.md); re-verify each lead in source |

## What is authoritative?

- **Project-specific facts:** [Project architecture](project-architecture.md), [audio reference](audio-reference.md), [DSP reference](dsp-reference.md), and [waveform contract](waveform-reference.md) summarize current source. Re-check the linked implementation when the task depends on exact behavior.
- **Reference material:** the [Audacity comparison](needle-daw-audacity-reference.md) distinguishes Audacity source behavior from Needle's implementation and recommendations. Broader imported guides remain source material, not project requirements.
- **Audit evidence:** [Waveform audit](needle-daw-waveform-audit.md) records findings at a specific repository state and separates reproduced defects, source-confirmed limitations, and unmeasured risks.
- **Verification procedure:** [Waveform tests](needle-daw-waveform-tests.md) gives executable cases and manual checks, including explicit limits of what automated tests prove.

## Related broader guides

Consult these selectively; extract a project rule only when it changes an implementation or verification decision.

- [Audacity redesign discussion](../../../audio-programming/audio-editors-and-daws/audacity-redesign.md) and [DAW engineering trade-offs](../../../audio-programming/audio-editors-and-daws/why-you-should-not-write-a-daw.md).
- [Audio pipeline discussion](../../../project-management/artificial-intelligence/designing-an-audio-pipeline.md) and [AI-assisted app development](../../../project-management/artificial-intelligence/building-apps-with-ai.md).
- [Application performance guide index](../../../project-management/application-performance-enhancer/index.md).
- [Test-driven development guide](../../../test-driven-development-and-unit-testing.md).

## Maintenance

Update this index when a project reference is added, renamed, repurposed, or becomes stale, or when the recommended onboarding path changes. Keep detailed facts and procedures in their owning documents; do not copy them into this index.
