# 008 — Invariants

## Core idea

An invariant is something that must remain true.

Not usually true.
Not true on a good day.

**Must remain true.**

## Why it matters

Invariants are one of the strongest tools for reasoning about systems.
They tell you what the architecture is trying to protect.

And for agenting programming, they are gold.
Because when a coding agent writes code, the fastest way to judge whether the code belongs in the system is to ask:

> Does it preserve the invariants?

## Mental model

State changes.
Pipelines transform.
Functions produce outputs.

But if a system has no protected truths, it becomes mush.

Examples of invariants:
- every tender must have an identifier
- every saved record must belong to a portal
- a score must be between 0 and 100
- a lesson index can only move forward by 1
- a function that claims to be pure must not mutate shared state

These are architectural truths.
They make the system coherent over time.

## Tiny example

Suppose we store tenders.
A possible invariant is:

> Every tender must have a stable identifier and a source link.

That means this is invalid:

```js
{ title: "Laundry service" }
```

And this is valid:

```js
{
  identifier: "115224115",
  title: "Textile Vollversorgung",
  deepLink: "https://..."
}
```

The invariant tells you what *must* be there before the record is trustworthy.

## Common mistake

Thinking invariants are the same thing as implementation details.

They are not.

Implementation detail:
- a helper uses `Array.map`

Invariant:
- the output array contains only normalized objects with `id`, `title`, and `source`

Agents can change implementation details freely.
They should not violate invariants.

## Agenting programming angle

If you want good results from coding agents, name the invariants.

Instead of saying:
> add a feature

Say things like:
- every result must preserve the original source link
- no stage may write to the DB before validation passes
- every item in the returned list must include `id`, `title`, `status`
- this function must stay pure

That gives the model a spine.
Without that spine, it can produce code that looks plausible but breaks system truth.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/008-invariants-checker.html`

What to notice:
- some records pass because they preserve required truths
- some fail even if they look almost correct
- invariants make review faster because they replace vague taste with explicit checks

Prompts:
- What must remain true here?
- Which values are optional, and which are structural?
- If an agent changed this code, what would you check first?
- Which invariant would catch the most expensive bug?

## Where we'll use it soon

Directly in:
- scraper normalization
- API validation
- lesson delivery state
- prompt contracts for agents
- code review of generated changes

Invariants are one of the bridges between abstract architecture and practical debugging.