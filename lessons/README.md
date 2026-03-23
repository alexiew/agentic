# lessons/

This folder stores Alex's programming lessons.

Each file is one concept-focused lesson that can later be compiled into a booklet.

Naming:
- `001-state.md`
- `002-abstraction.md`
- `003-apis.md`

Keep each lesson concise and include a tiny build or reality check.

## Delivery system

We now separate **production** from **distribution**.

Production files:
- `CURRICULUM-30D-AGENTING.md` — the 30-day curriculum spine
- lesson markdown files — the actual daily lessons
- `tinylabs/` — interactive demos / reality checks

Distribution state:
- `DELIVERY_STATE.json`

Daily rule:
1. read `DELIVERY_STATE.json`
2. send lesson `next_lesson`
3. increment the counters

## Curriculum goal

The goal is not generic programming literacy.
The goal is to help Alex understand programming well enough to:
- reason about architecture
- build and debug real tools/apps
- collaborate effectively with coding agents like Codex and Claude Code
- review generated code without getting lost in it
