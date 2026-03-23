# 009 — Modules

## Core idea

A module is a chunk of code with a clear responsibility and a controlled boundary.

It is one of the main ways we stop systems from collapsing into one giant blob.

## Why it matters

As projects grow, the biggest problem is often not lack of logic.
It is lack of structure.

Modules help by answering:
- what belongs together
- what should stay separate
- what other parts are allowed to depend on

In agenting programming, modules are especially important because coding agents tend to over-centralize unless guided.
Without module thinking, generated code often becomes:
- too large
- too coupled
- too hard to inspect

## Mental model

A function is a small operation.
A module is a small region of responsibility.

For example, a scraper system might have separate modules for:
- fetching HTML
- extracting rows
- normalizing records
- filtering relevance
- saving to the DB

That is stronger than one enormous file doing everything.

A good module usually has:
- one main concern
- a clear interface
- limited knowledge of the rest of the system

## Tiny example

Bad shape:

```js
// one file does fetching, parsing, filtering, saving, and rendering
```

Better shape:

```js
// fetch.js
// parse.js
// filter.js
// save.js
```

This is not about creating lots of files just to feel organized.
It is about making the architecture legible.

## Common mistake

Confusing modules with folders.

A folder is storage.
A module is a responsibility boundary.

Another mistake:
cutting the system into arbitrary pieces that still depend on each other in tangled ways.
Then you have fake modularity.

## Agenting programming angle

When asking an agent to build or change code, module boundaries are one of your best safety tools.

Good instruction:
- add normalization logic only in the normalization module
- do not mix DB writes into the parser
- preserve the public interface of this module

This prevents the model from spraying unrelated logic across the codebase.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/009-module-splitter.html`

What to notice:
- the same system can be split in a cleaner or messier way
- the best split is based on responsibility, not just file count
- once boundaries are clear, debugging and delegation get easier

Prompts:
- What is the job of this module?
- What should not live here?
- If a coding agent edits this file, what neighboring files should remain untouched?
- Which split makes the flow easiest to understand?

## Where we'll use it soon

This matters in every real app:
- frontend state vs UI rendering
- API route vs domain logic
- parser vs persistence
- lesson delivery state vs lesson content

If functions help you think locally, modules help you think structurally.