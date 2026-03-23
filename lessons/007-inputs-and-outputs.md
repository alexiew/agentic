# 007 — Inputs and Outputs

## Core idea

Every useful piece of code becomes easier to reason about when you can clearly say:
- what goes in
- what comes out

That sounds simple, but it is one of the foundations of architecture.

## Why it matters

A lot of messy code feels confusing because its boundaries are unclear.
You cannot tell:
- what the function expects
- what it returns
- what it mutates
- what it assumes

In agenting programming, this matters because coding agents are much better at building components when the boundary is explicit.

## Mental model

Yesterday was about **data shapes**.
Today is about the boundary around the shape.

Think of a component like a box.

The key questions are:
- What input is allowed in?
- What output is promised out?
- Is there a side effect too?
- What is outside the box, and what is inside it?

For example:

```js
function scoreTender(tender) {
  return tender.title.toLowerCase().includes("textile");
}
```

The input is a tender object.
The output is a boolean.

That clarity matters.
Because once you know the boundary, you can:
- test it
- replace it
- reuse it
- ask an agent to implement it safely

## Tiny example

Bad boundary:

```js
function handleThing(x) {
  // what is x?
  // what does this return?
  // does it mutate anything?
}
```

Clearer boundary:

```js
function filterRelevantTenders(tenders) {
  return tenders.filter(tender => tender.relevant);
}
```

Now we know:
- input: list of tenders
- output: smaller list of tenders
- behavior: filtering

That is much easier to compose into a bigger system.

## Common mistake

Letting functions pretend to be transformations when they are really doing multiple kinds of work.

For example:
- validate input
- save to DB
- update UI
- return a status object
- log an error

…all inside one boundary

That makes it hard to tell what the function *is*.

## Agenting programming angle

When you work with Codex or Claude Code, one of the cleanest prompts you can give is:

> Build a function that takes X and returns Y. No side effects.

Or:

> Build an API route that accepts this input shape and returns this response shape.

This works because agents do better when the box is well-defined.

Bad prompts create fuzzy boxes.
Fuzzy boxes create fuzzy systems.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/007-io-boundaries.html`

What to notice:
- some versions have crisp boundaries
- some versions mix transformation and outside-world changes
- clearer boundaries make both debugging and agent collaboration easier

Prompts:
- What exactly is the input here?
- What exactly is the output?
- Is there a hidden side effect?
- If you gave this task to a coding agent, what would need to be specified explicitly?

## Where we'll use it soon

This concept shows up everywhere:
- helper functions
- scripts
- API routes
- prompt-to-JSON workflows
- UI handlers
- scraper stages

When the boundary is explicit, the system becomes easier to build and easier to trust.