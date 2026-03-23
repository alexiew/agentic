# 006 — Data Shapes

## Core idea

A data shape is the structure of the information your program is working with.

Not just the values.
The **shape**.

Examples:
- a single number
- a list of strings
- an object with named fields
- a list of objects
- a nested record with arrays inside it

## Why it matters

Most programming bugs are not really about syntax.
They are about the program expecting one shape and getting another.

And in agenting programming, this matters even more.
If you ask Codex or Claude Code to build something without a clear data shape, you get vague code, accidental complexity, and weird mismatches between parts.

A lot of "bad generated code" is really just:
- fuzzy input shape
- fuzzy output shape
- fuzzy contract between stages

## Mental model

Think of a program as a machine that moves information through stages.

If yesterday's lesson was about **pipelines**, today is about what is actually moving through the pipeline.

For example:

```js
{
  title: "Textile Vollversorgung",
  authority: "Salus Altmark Holding gGmbH",
  deadline: "2026-04-10",
  relevant: true
}
```

That object has a shape.
It says:
- what fields exist
- what each field means
- what the next stage is allowed to rely on

That is why shape is architectural, not cosmetic.

## Tiny example

Raw input:

```js
const raw = "Hospital laundry | healthcare | 45000";
```

Parsed shape:

```js
const tender = {
  title: "Hospital laundry",
  category: "healthcare",
  budget: 45000,
};
```

Now later code can say things like:

```js
if (tender.category === "healthcare") {
  // do something
}
```

That is much easier than repeatedly splitting the raw string everywhere.

## Common mistake

Treating shape as something you can figure out later.

That usually leads to:
- giant functions that both parse and interpret
- random field names
- stages that silently depend on hidden assumptions
- agent-generated code that works locally but does not fit the system

A good rule is:

> Before asking an agent to build a feature, be able to say what the input shape and output shape are.

## Agenting programming angle

When working with coding agents, data shapes are one of the best leverage points.

If you specify:
- input shape
- output shape
- required fields
- optional fields
- invariants

…then the agent has a much better chance of producing code that fits the architecture.

Without that, the model improvises.
And improvisation is where systems drift.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/006-data-shapes-records.html`

What to notice:
- the same information can exist in a messy raw form or a clean structured form
- once the shape is clear, later steps become simpler
- the moment the shape is ambiguous, the rest of the system becomes harder to trust

Prompts:
- What is the smallest useful shape for this data?
- Which fields are truly required?
- Which later stages depend on this shape being stable?
- What would a coding agent need to know about this structure before implementing the next step?

## Where we'll use it soon

Directly in agent-built systems:
- scraper outputs
- API request/response objects
- form state
- config files
- database rows
- prompt inputs and normalized results

If you can see the shape clearly, you can steer the architecture clearly.