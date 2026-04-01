# 017 — Specs vs Prompts

## Core idea

A prompt asks for action.
A spec constrains the shape of the action.

You usually need both.

## Why it matters

A lot of frustration with coding agents comes from asking them to build something with only a prompt and no real spec.

Then the model fills in the blanks itself.
Sometimes well.
Often expensively.

The deeper lesson is:

> if the architecture matters, the constraints must be explicit.

That is what specs are for.

## Mental model

Prompt:
> Build a scraper for this portal.

Spec:
- preserve source link
- store normalized tenders with required fields
- do not write invalid records
- keep filtering separate from extraction
- expose counts and errors in scrape logs

The prompt gives direction.
The spec gives structure.

Without the prompt, the work has no motion.
Without the spec, the work has no spine.

## Tiny example

Weak request:

> Build a lesson delivery system.

Stronger request:

> Build a lesson delivery system that reads a JSON state file, sends the next lesson only, increments the lesson counter by 1, and keeps production files separate from distribution state.

Now the agent has much less room to drift architecturally.

## Common mistake

Thinking the model will automatically infer the intended architecture from your goal.

It might infer something workable.
That is not the same as inferring what *you actually want*.

Another mistake:
writing specs only as implementation detail.

A good spec focuses on:
- boundaries
- invariants
- outputs
- constraints
- failure rules

## Agenting programming angle

This lesson is directly about how to use Codex / Claude Code better.

A strong workflow is:
1. write a short prompt for the goal
2. write a sharper spec for the constraints
3. let the agent implement inside that frame
4. review against the spec, not against vibes

That is how you shift from “hoping the model gets it” to “steering the model intelligently.”

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/017-spec-vs-prompt.html`

What to notice:
- prompts create motion
- specs create reliability
- when the spec is absent, the model must invent architecture

Prompts:
- Which part of this request is goal?
- Which part is constraint?
- What would happen if the agent only saw the prompt and not the spec?
- Which architectural truths belong in the spec instead of the prompt?

## Where we'll use it soon

Every time you ask an agent to:
- add a feature
- refactor a system
- write a route
- build a workflow
- preserve an existing architecture

Specs vs prompts is one of the central skills of agenting programming.