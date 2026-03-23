# 015 — Error Handling

## Core idea

Error handling is not about hiding failure.
It is about designing how failure is represented, contained, and responded to.

## Why it matters

A system without error handling usually works beautifully right until reality touches it.
Then it becomes vague, brittle, and hard to debug.

Error handling matters because failure is part of the architecture.
Not an exception to architecture.

## Mental model

Every real system has failure paths:
- invalid input
- missing records
- network timeouts
- duplicate saves
- parse failures
- unexpected upstream changes

The question is not whether failure will happen.
The question is whether the system knows what to do when it does.

## Tiny example

```js
async function loadTender(id) {
  const tender = await db.find(id);
  if (!tender) {
    return { ok: false, reason: "not found" };
  }
  return { ok: true, tender };
}
```

That is already better than pretending the tender will always exist.

It gives the caller a structure for failure.

## Common mistake

Using error handling only as a last-minute `try/catch` blanket.

That catches explosions.
It does not design behavior.

Another mistake:
letting failures become ambiguous.
If the caller cannot tell whether the issue was validation, persistence, parsing, or network, debugging gets slower.

## Agenting programming angle

Coding agents often produce the happy path first.
So one of the highest-value review questions is:

> What are the failure modes, and how does this code expose them?

Useful prompt patterns:
- return structured failure states
- do not swallow errors silently
- distinguish validation errors from infrastructure errors
- log enough context to debug without leaking nonsense everywhere

This makes generated systems much more trustworthy.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/015-error-paths.html`

What to notice:
- the same task can fail in different ways
- better error handling makes the next move clearer
- a clean failure path is part of system quality, not just defensive coding

Prompts:
- What kinds of failure can happen here?
- Which ones should stop the flow immediately?
- Which ones should be surfaced to the user vs logged internally?
- If an agent wrote this code, what failure path would you inspect first?

## Where we'll use it soon

Directly in:
- scraping
- API routes
- persistence boundaries
- agent-built feature work
- delivery systems that should not silently drift

Good error handling does not make failure disappear.
It makes failure legible.