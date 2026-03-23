# 016 — Observability

## Core idea

Observability is the system’s ability to make its own internal behavior visible enough that you can understand what happened.

Not just that something broke.
What happened.
Where.
In what order.
With what data.

## Why it matters

A system you cannot see is a system you cannot steer.

And this matters even more in agent-built software, because generated code can look plausible while hiding the real point of failure.

Observability gives you handles:
- logs
- traces
- checkpoints
- visible stage outputs
- clear error context

Without that, debugging becomes guessing.

## Mental model

If **event flow** is the timeline,
then **observability** is how you see the timeline.

If **pipelines** are the stages,
then observability is what lets you inspect each stage.

A good question is:

> If this breaks at 2 a.m., what evidence will the system leave behind?

That question is architectural.

## Tiny example

Weak version:

```js
runScrape();
```

Observable version:

```js
console.log("[scrape] fetch start");
console.log("[scrape] extracted 58 rows");
console.log("[scrape] filtered down to 3 relevant tenders");
console.log("[scrape] save complete");
```

Now you can see where the system was when things went wrong.

## Common mistake

Using logs as random noise instead of meaningful checkpoints.

Bad logs:
- too vague
- too noisy
- missing stage names
- missing counts
- missing identifiers

Another mistake:
trying to add observability only after the system is already confusing.

It is better to design visibility in from the start.

## Agenting programming angle

This is one of the most important concepts for working with coding agents.

Why?
Because when an agent builds a feature, you often do not need more code first.
You need more visibility first.

A strong prompt pattern is:
- add stage-level logging
- include identifiers and counts
- expose validation failures clearly
- do not swallow errors silently

Observability often turns "agent wrote weird code" into "I can now see exactly which stage is wrong."

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/016-observability-probe.html`

What to notice:
- the same process feels much more understandable once stage markers appear
- observability turns invisible flow into inspectable flow
- good visibility reduces fear because it reduces mystery

Prompts:
- If this system failed, what would you want to see in the logs?
- Which stage needs a count, identifier, or checkpoint?
- What would help a coding agent debug its own output more effectively?
- Which logs are signal, and which are just noise?

## Where we'll use it soon

Directly in:
- scraping
- API routes
- lesson delivery workflows
- retries and failures
- agent-generated feature work

Observability is how a system becomes steerable instead of opaque.