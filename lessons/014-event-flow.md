# 014 — Event Flow

## Core idea

Event flow is the order in which things happen and trigger other things.

It is the shape of causality inside the system.

## Why it matters

Many bugs are not about bad data or bad functions.
They are about bad sequence.

Something happened:
- too early
- too late
- twice
- in the wrong order
- without the system being ready

That is an event-flow problem.

## Mental model

A real app is not just static logic.
It is full of events:
- a button click
- an API response
- a timer firing
- a scrape finishing
- a validation failure
- a user submitting a form

Event flow asks:
- what triggered this?
- what happened next?
- what state changed?
- what side effect followed?

This is why event flow matters architecturally.
It gives you a timeline, not just code fragments.

## Tiny example

```js
click button
→ validate input
→ save record
→ update UI
```

That is a tiny event flow.

If the UI updates before save succeeds, that is a different flow.
If validation happens after save, that is a broken flow.

## Common mistake

Thinking of code as isolated blocks while ignoring the order they run in.

Another mistake:
letting event-triggered code mutate shared state from multiple directions without a clear sequence model.

That is when systems start to feel haunted.

## Agenting programming angle

Agents can generate individual handlers easily.
The harder part is keeping the full event flow coherent.

That means when prompting a coding agent, it helps to specify not only pieces but sequence:
- first validate
- then transform
- then persist
- only then update visible state

You are not just asking for functions.
You are asking for a causal story.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/014-event-flow-timeline.html`

What to notice:
- the same components can produce different outcomes when the order changes
- bugs often come from sequence, not syntax
- event flow is easier to debug when the timeline is visible

Prompts:
- What event started this chain?
- Which step depends on earlier state being correct?
- Which side effect should happen last?
- If an agent implemented this, what ordering constraints must be explicit?

## Where we'll use it soon

This matters in:
- UI interactions
- async routes
- scrape pipelines
- automation workflows
- notifications and retries

If pipelines are about transformation stages, event flow is about the order in which the world nudges those stages into motion.