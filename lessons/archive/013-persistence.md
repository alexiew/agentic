# 013 — Persistence

## Core idea

Persistence is about what survives beyond the current run.

If the process stops, refreshes, crashes, or restarts — what remains true?

## Why it matters

Without persistence, a system can only think in the present moment.
That is fine for tiny toy scripts.
It is not fine for most real tools.

Persistence matters because many systems need memory:
- saved records
- user progress
- config state
- logs
- lesson indexes
- scrape history

## Mental model

Think of persistence as the answer to this question:

> What deserves to outlive this execution?

Not everything should persist.
That is important.

Some things are temporary:
- local intermediate variables
- current function calls
- one-off derived values

Some things should persist:
- database rows
- files
- counters that define workflow state
- user choices that need continuity

## Tiny example

```js
let currentLesson = 6;
```

That works only while the process is alive.

If the process restarts, it forgets.

Persistent version:

```js
{
  "current_lesson": 6,
  "next_lesson": 7
}
```

stored in a file.

Now the workflow survives memory loss.

## Common mistake

Persisting too little.
That causes repeated work, confusion, and re-derived state.

Another mistake:
persisting too much.
That creates stale, brittle, over-coupled systems.

The right question is not:
> can we save this?

It is:
> should this survive?

## Agenting programming angle

This matters a lot with coding agents because agents themselves do not have durable memory unless the system gives them one.

So when building with agents, you often need to decide:
- what must be written to files?
- what belongs in a DB?
- what is safe to recompute?
- what state should never depend on short conversational memory?

Good architecture stores the critical truths outside the model.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/013-persistence-ledger.html`

What to notice:
- some state disappears when the app resets
- some state survives because it is written into a ledger
- continuity is an architectural decision, not magic

Prompts:
- Which values here should survive a restart?
- Which ones should stay temporary?
- What goes wrong if the system only “remembers” in active process memory?
- What must be written down if a coding agent is part of the workflow?

## Where we'll use it soon

Directly in:
- lesson delivery
- scraper DB rows
- user preferences
- logs and audit trails
- app settings

Persistence is how a system gets continuity instead of living in perpetual amnesia.