# lessons/

This folder stores Alex's programming lessons.

## Canonical curriculum

The live curriculum is **21 Days of Agentic Engineering for Builders**.

The authoritative sequence is defined in:
- `AGENTIC_ENGINEERING_21_DAY_SEQUENCE.md`

The live delivery targets are the canonical lesson files:
- `001-state.md`
- `002-abstraction.md`
- `003-functions.md`
- `004-side-effects.md`
- `005-pipelines.md`
- `006-data-shapes.md`
- `007-inputs-and-outputs.md`
- `008-invariants.md`
- `009-modules.md`
- `010-interfaces.md`
- `011-validation.md`
- `012-parsing-vs-meaning.md`
- `013-persistence-and-event-flow.md`
- `014-error-handling-and-observability.md`
- `015-specs-vs-prompts.md`
- `016-decomposition.md`
- `017-contracts-for-generated-code.md`
- `018-reviewing-agent-output.md`
- `019-debugging-agent-built-systems.md`
- `020-safe-iteration-loops.md`
- `021-shipping-real-tools-with-agents.md`

## Archive rule

Superseded or pre-merge lesson files belong in `lessons/archive/`.

Anything in `lessons/archive/` is historical material only and must **not** be used by the delivery system.

## Delivery system

We separate **production** from **distribution**.

Production files:
- canonical lesson markdown files — the actual daily lessons
- `AGENTIC_ENGINEERING_21_DAY_SEQUENCE.md` — the authoritative lesson order
- `AGENTIC_ENGINEERING_AUDIT.md` — curriculum quality / keep-revise-drop guidance
- `AGENTIC_ENGINEERING_TEMPLATE.md` — the lesson template
- `tinylabs/` — interactive demos / reality checks
- `app/` — reusable lesson experience layer (quiz gate, lesson body, TinyLab embed, progression UI, local learner profile)
- `build-lessons-data.mjs` — generates `app/lessons-data.js` from the canonical lesson markdown
- `app-server.mjs` — optional lightweight local static server for self-hosting the app
- `prototype/` — older lesson UI experiments / one-off prototypes

Distribution state:
- `DELIVERY_STATE.json`

Daily rule:
1. read `DELIVERY_STATE.json`
2. send lesson `next_lesson`
3. increment the counters

## Working rule

One lesson number = one canonical file.

If there is ever a conflict between stray files and the sequence doc, the sequence doc wins.

## Progress model

Current delivery uses a local-only learner model (no backend required).

That means:
- a user enters name + email on first visit
- the browser creates (or reuses) a local token for that identity
- progress is stored in localStorage under that token
- entering the same name + email on the same browser restores progress
- users can also choose **Continue without saving**

`app-server.mjs` can still serve static files locally for development, but `/api/auth/session`, `/api/auth/me`, and `/api/progress` are disabled because the app now runs on browser localStorage only.

## Curriculum goal

The goal is not generic programming literacy.
The goal is to help Alex understand programming well enough to:
- reason about architecture
- build and debug real tools/apps
- collaborate effectively with coding agents like Codex and Claude Code
- review generated code without getting lost in it
