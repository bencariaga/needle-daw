# Google Antigravity

## Tips To Keep The Codebase Clean With Google Antigravity

* Enable next edit predictions.
* Dust off any instances of old logic with targeted prompts.
* Generate unit tests as early as possible.
* Keep your project clean with an `ANTIGRAVITY.md` rulebook.
* Analyze files to clean up any instances of code bloat.

---

## Rules To Keep The Codebase Healthy

Have you ever read a variable name so long it felt like an entire novel? Let's fix that. Good identifier naming is about context, not writing an essay. Here are three rules to keep your code healthy. Your code shouldn't just compile, it should communicate. Keep it clean and keep it readable.

**Rule one:** Keep it short for local scopes. If a variable is only used inside a five-line loop, `u` or even `i` is perfectly fine. You don't need `userEntityIndexPointer`.

**Rule two:** Drop redundant context. If you're inside a `User` class, you don't need a `userName` property. Calling `user.name` is much cleaner than `user.userName`.

**Rule three:** Stop putting variable types in their names. There is no need to add `str` or `string` to a name. Modern code editors already know it's a string, so just call it `title` instead of `strTitle`.

---

## Provide Context With ANTIGRAVITY.md files

Context files, which use the default name `ANTIGRAVITY.md`, are a powerful feature for providing instructional context to the Antigravity model. You can use these files to give project-specific instructions, define a persona, or provide coding style guides to make the AI's responses more accurate and tailored to your needs. Instead of repeating instructions in every prompt, you can define them once in a context file.

### Understand the Context Hierarchy

The CLI uses a hierarchical system to source context. It loads various context files from several locations, concatenates the contents of all found files, and sends them to the model with every prompt. The CLI loads files in the following order:

**Global Context File:**

* **Location:** `~/.antigravity/ANTIGRAVITY.md` (in your user home directory).
* **Scope:** Provides default instructions for all your projects.

**Environment and Workspace Context Files:**

* **Location:** The CLI searches for `ANTIGRAVITY.md` files in your configured workspace directories and their parent directories.
* **Scope:** Provides context relevant to the projects you are currently working on.

**Just-in-Time (JIT) Context Files:**

* **Location:** When a tool accesses a file or directory, the CLI automatically scans for `ANTIGRAVITY.md` files in that directory and its ancestors up to a trusted root.
* **Scope:** Lets the model discover highly specific instructions for particular components only when they are needed.

The CLI footer displays the number of loaded context files, which gives you a quick visual cue of the active instructional context.

### Example `ANTIGRAVITY.md` file

Here is an example of what you can include in a `ANTIGRAVITY.md` file at the root of a TypeScript project:

```markdown
# Project: My TypeScript Library

## General Instructions

- When you generate new TypeScript code, follow the existing coding style.
- Ensure all new functions and classes have JSDoc comments.
- Prefer functional programming paradigms where appropriate.

## Coding Style

- Use 2 spaces for indentation.
- Prefix interface names with `I` (for example, `IUserService`).
- Always use strict equality (`===` and `!==`).

```

## Manage Context With The `/memory` command

You can interact with the loaded context files by using the `/memory` command.

* **`/memory show`**: Displays the full, concatenated content of the current hierarchical memory. This lets you inspect the exact instructional context being provided to the model.
* **`/memory reload`**: Forces a re-scan and reload of all `ANTIGRAVITY.md` files from all configured locations.

## Modularize Context With Imports

You can break down large `ANTIGRAVITY.md` files into smaller, more manageable components by importing content from other files using the `@file.md` syntax. This feature supports both relative and absolute paths.

**Example `ANTIGRAVITY.md` with imports:**

```markdown
# Main ANTIGRAVITY.md File

This is the main content - @./components/instructions.md
More content here - @../shared/style-guide.md

```

For more details, see the [Memory Import Processor](https://www.google.com/search?q=/docs/reference/memport) documentation.

## Customize The Context File Name

While `ANTIGRAVITY.md` is the default filename, you can configure this in your `settings.json` file. To specify a different name or a list of names, use the `context.fileName` property.

**Example `settings.json`:**

```json
{
    "context": {
        "fileName": ["AGENTS.md", "CONTEXT.md", "ANTIGRAVITY.md"]
    }
}
```

---

## Antigravity CLI Project Context

Antigravity CLI is an open-source AI agent that brings the power of Antigravity directly into the terminal. It is designed to be a terminal-first, extensible, and powerful tool for developers.

### Project Overview

* **Purpose:** Provide a seamless terminal interface for Antigravity models, supporting code understanding, generation, automation, and integration via MCP (Model Context Protocol).
* **Main Technologies:**
* **Runtime:** Node.js (>=20.0.0, recommended ~20.19.0 for development)
* **Language:** TypeScript
* **UI Framework:** React (using [Ink](https://github.com/vadimdemedes/ink) for CLI rendering)
* **Testing:** Vitest
* **Bundling:** esbuild
* **Linting/Formatting:** ESLint, Prettier

* **Architecture:** Monorepo structure using npm workspaces.
* `packages/cli`: User-facing terminal UI, input processing, and display rendering.
* `packages/core`: Backend logic, Antigravity API orchestration, prompt construction, and tool execution.
* `packages/a2a-server`: Experimental Agent-to-Agent server.
* `packages/sdk`: Programmatic SDK for embedding Antigravity CLI capabilities.
* `packages/devtools`: Integrated developer tools (Network/Console inspector).
* `packages/test-utils`: Shared test utilities and test rig.
* `packages/vscode-ide-companion`: VS Code extension pairing with the CLI.

### Building and Running

* **Install Dependencies:** `npm install`
* **Build All:** `npm run build:all` (Builds packages, sandbox, and VS Code companion)
* **Build Packages:** `npm run build`
* **Run in Development:** `npm run start`
* **Run in Debug Mode:** `npm run debug` (Enables Node.js inspector)
* **Bundle Project:** `npm run bundle`
* **Clean Artifacts:** `npm run clean`

### Testing and Quality

* **Test Commands:**
* **Unit (All):** `npm run test`
* **Integration (E2E):** `npm run test:e2e`

> **NOTE**: Please run the memory and perf tests locally **only if** you are implementing changes related to those test areas. Otherwise skip these tests locally and rely on CI to run them on nightly builds.

* **Memory (Nightly):** `npm run test:memory` (Runs memory regression tests against baselines. Excluded from `preflight`, run nightly.)
* **Performance (Nightly):** `npm run test:perf` (Runs CPU performance regression tests against baselines. Excluded from `preflight`, run nightly.)
* **Workspace-Specific:** `npm test -w <pkg> -- <path>` (Note: `<path>` must be relative to the workspace root, e.g., `-w @google/antigravity-cli-core -- src/routing/modelRouterService.test.ts`)
* **Full Validation:** `npm run preflight` (Heaviest check; runs clean, install, build, lint, type check, and tests. Recommended before submitting PRs. Due to its long runtime, only run this at the very end of a code implementation task. If it fails, use faster, targeted commands (e.g., `npm run test`, `npm run lint`, or workspace-specific tests) to iterate on fixes before re-running `preflight`. For simple, non-code changes like documentation or prompting updates, skip `preflight` at the end of the task and wait for PR validation.)
* **Individual Checks:** `npm run lint` / `npm run format` / `npm run typecheck`

## Development Conventions

* **Contributions:** Follow the process outlined in `CONTRIBUTING.md`. Requires signing the Google CLA.
* **Pull Requests:** Keep PRs small, focused, and linked to an existing issue. Always activate the `pr-creator` skill for PR generation, even when using the `gh` CLI.
* **Commit Messages:** Follow the [Conventional Commits](https://www.conventionalcommits.org/) standard.
* **Imports:** Use specific imports and avoid restricted relative imports between packages (enforced by ESLint).
* **License Headers:** For all new source code files (`.ts`, `.tsx`, `.js`), include the Apache-2.0 license header with the current year. (e.g., `Copyright 2026 Google LLC`). This is enforced by ESLint.

## Testing Conventions

* **Environment Variables:** When testing code that depends on environment variables, use `vi.stubEnv('NAME', 'value')` in `beforeEach` and `vi.unstubAllEnvs()` in `afterEach`. Avoid modifying `process.env` directly as it can lead to test leakage and is less reliable. To "unset" a variable, use an empty string `vi.stubEnv('NAME', '')`.

## Documentation

* Always use the `docs-writer` skill when you are asked to write, edit, or review any documentation.
* Documentation is located in the `docs/` directory.
* Suggest documentation updates when code changes render existing documentation obsolete or incomplete.
