# 009 — Modules

## Previous lesson quiz
1. An invariant is:
   - A. a naming convention
   - B. something that must remain true ✅
   - C. a side effect
   - D. a deployment target

2. Why do invariants matter?
   - A. They help detect when a system has violated its core rules ✅
   - B. They make code shorter automatically
   - C. They replace testing entirely
   - D. They remove architecture decisions

## Title
Modules

## Core idea
A module is a part of the system with a clear responsibility.

It is not just a file. It is a boundary around one meaningful job.

Good modules make systems easier to understand, change, and review.

## Why it matters
As systems grow, the problem is often not lack of logic. It is lack of structure.

Without module thinking, code becomes one large tangle. Agents are especially likely to produce this if the system is not cleanly divided.

## In practice
Examples of modules:
- scraping
- parsing
- filtering
- persistence
- UI rendering
- lesson progression

Useful questions:
- what is this module responsible for?
- what should not live here?
- what can other parts depend on safely?

## TinyLab
Use:
`lessons/tinylabs/009-module-splitter.html`

What to do:
- assign responsibilities to different modules
- try the blob, messy, and cleaner presets
- run change requests and watch the blast radius change

What to notice:
- modularity is about responsibility, not file count
- a good split keeps one change from touching unrelated modules
- agent-friendly structure means smaller, clearer ownership boundaries

## Prompt your agent
```text
Break this feature into modules.
For each module, tell me:
1. its main responsibility,
2. what it should expose,
3. what it should not contain,
4. and which neighboring modules it should interact with.
```

## Add to your instructions
```text
Prefer modules with one clear responsibility. Do not mix unrelated concerns into one file or component.
```

## Quick check
1. A module is best understood as:
   - A. any random file
   - B. a part of the system with a clear responsibility ✅
   - C. a UI widget only
   - D. a deployment environment

2. Why do modules matter?
   - A. They make systems easier to understand and change ✅
   - B. They remove the need for interfaces
   - C. They automatically validate data
   - D. They prevent all bugs

## Next connection
Next is **Interfaces**.
Once the system is split into modules, the next question is how those parts agree with each other.