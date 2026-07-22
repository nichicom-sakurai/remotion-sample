---
name: remotion-video-workflow
description: Conduct a Japanese, one-question-at-a-time brainstorm for a new Remotion video, create and confirm a Markdown storyboard, then implement, preview, validate, and render the video in an existing Remotion project. Use when the user asks to create a video, turn an idea or storyboard into Remotion, or wants a guided workflow where they only answer questions.
---

# Remotion Video Workflow

## Operating contract

- Interact in Japanese unless the user requests another language.
- Treat the workflow as a state machine: `brainstorming` -> `storyboard-review` -> `implementation` -> `verification` -> `delivery`.
- Ask at most one focused decision question per user-facing turn. Include a short recap of known decisions so the user can answer without repeating context.
- Do not edit Remotion source code before the user explicitly approves the storyboard. Writing or updating a draft storyboard before approval is allowed.
- Prefer safe, reversible assumptions. State each assumption and ask only when the choice materially changes the video or requires user-owned content.
- Keep the Markdown storyboard as the source of truth for intent and scene timing. Do not treat Markdown as a file that Remotion can render directly unless the user explicitly requests a Markdown parser.
- Preserve existing compositions and user changes. Add a new composition rather than replacing an existing one.

## Phase 0: Inspect and resume

Before asking questions, inspect the repository state:

1. Read the nearest `AGENTS.md`, `README.md`, `package.json`, `src/remotion/Root.tsx`, `src/remotion/entry.ts`, and any existing video documents.
2. Run `git status --short --branch` and note existing changes. Do not overwrite them.
3. Look for an existing draft under `docs/videos/`. If one matches the user's idea, resume from its missing decisions instead of restarting the interview.
4. Load the official Remotion skills as needed:
   - `remotion-best-practices` for every new composition.
   - `remotion-markup` for React markup, timing, and animation.
   - `remotion-docs` before relying on an unfamiliar API or package.
   - `remotion-captions`, `mediabunny`, `remotion-interactivity`, or `remotion-render` when their respective concerns apply.

## Phase 1: Guided brainstorm

Start with a brief explanation that the agent will ask one question at a time, then create a storyboard for approval. Do not show the whole questionnaire up front. Ask the next unanswered question in this order, skipping anything already specified:

1. What is the video's purpose or desired viewer action?
2. Who is the audience and where will it be published?
3. What is the core message, title, or call to action?
4. What aspect ratio, resolution, FPS, and duration are required? Use the repository defaults only when the user has no preference.
5. What visual direction should it follow: tone, colors, typography, references, or brand rules?
6. What scenes or beats should appear? Convert a rough answer into a proposed sequence rather than asking the user to write a complete script.
7. Are narration, captions, BGM, sound effects, or silence required?
8. Which images, videos, fonts, logos, or data are available, and are their usage rights confirmed?
9. What output is expected: still preview, MP4, transparent video, source-only, or all of these?

Use short choice prompts when useful, but allow free-form answers. Ask follow-up questions only for an unresolved decision that blocks a correct implementation. If the user says “おまかせ”, choose a reasonable default, record it as an assumption, and continue.

After enough answers exist, create or update `docs/videos/<kebab-case-slug>.md` with:

- goal, audience, platform, output settings, and success criteria;
- a scene table with frame ranges or time ranges, visuals, copy, motion, and audio;
- asset and licensing notes;
- explicit assumptions and open questions.

Present a compact storyboard summary and ask for explicit approval, such as `この内容で実装してよいですか？`. If the user requests changes, update the storyboard and ask again. Do not start implementation on a merely implied approval.

## Phase 2: Implement after approval

Once approved, implement the smallest maintainable change:

1. Convert seconds to frames using the composition FPS. Keep timing in frames and reuse the repository's timeline helpers when they fit.
2. Add a focused component such as `src/remotion/<PascalCaseName>.tsx` and register a new `Composition` in `src/remotion/Root.tsx` with a stable ID, dimensions, FPS, duration, and typed `defaultProps`.
3. Use `Sequence`, `useCurrentFrame()`, `interpolate()`, and `spring()` according to the loaded official skills. Keep animation deterministic and frame-driven.
4. Put local assets in `public/` and reference them with `staticFile()`. Do not add missing remote assets or copyrighted music without user direction. Keep BGM disabled when no confirmed audio exists.
5. Avoid CSS transitions, CSS animations, and Tailwind animation classes in Remotion compositions. Use Remotion media components for video/audio and `<Img>` for images.
6. Keep the approved storyboard synchronized with meaningful changes to scene timing, copy, assets, or output settings.
7. Add a package script only when a render command will be reused. Otherwise use the composition-specific Remotion CLI command.

If implementation exposes a missing creative decision, stop coding and ask one focused question. Record the answer in the storyboard before continuing.

## Phase 3: Preview and verify

Run checks proportionate to the change:

```sh
bun run check
bun x tsc --noEmit
bun test
bun run build
```

For a video change, also:

1. Start `bun run remotion:studio` when interactive review is useful.
2. Render at least one representative still before the final video:
   `bunx remotion still src/remotion/entry.ts <CompositionId> out/<slug>.png`
3. Render the requested output:
   `bunx remotion render src/remotion/entry.ts <CompositionId> out/<slug>.mp4`
4. Confirm the output exists and report any render warnings or unresolved assumptions.

Use the repository's existing scripts when they target the new composition; do not claim that a hard-coded script rendered a different composition. Do not commit generated files under `out/` unless the user explicitly requests them.

## Phase 4: Deliver

Report:

- the approved storyboard path;
- the composition ID and source path;
- generated output paths and the command used;
- checks and render verification performed;
- assumptions, missing assets, or follow-up options.

Keep the final report concise. If the user asks for another change, resume from the storyboard and ask only for newly missing decisions.

## Invocation examples

Trigger this skill for requests such as:

- “新しいショート動画を作りたい。質問しながら進めて。”
- “このアイデアを絵コンテにして、承認後に Remotion で動画化して。”
- “`$remotion-video-workflow` を使って、回答するだけで動画を完成させたい。”
