# 019 — Contracts for Generated Code

## Core idea

A contract is the set of promises generated code must keep.

Not just what it tries to do.
What it must preserve.

## Why it matters

When humans write code manually, a lot of constraint stays implicit in their head.

When a coding agent writes code, that implicit safety disappears unless you state it.

That means generated code needs contracts.
Otherwise the model may:
- solve the visible task
- while quietly violating system expectations

## Mental model

A contract might include things like:
- required input shape
- required output shape
- invariants that must remain true
- side effects that are allowed or forbidden
- modules that may or may not be changed
- failure behavior

This is stronger than a loose request.
It tells the agent what *must not drift*.

## Tiny example

Weak request:

> Improve tender filtering.

Contract-aware request:
- keep the same DB schema
- do not remove source links
- preserve existing portal ids
- auto-discard obvious construction noise
- do not hide validation failures
- keep filtering separate from extraction

Now the agent is less likely to “improve” the feature by breaking the architecture.

## Common mistake

Thinking tests alone are the contract.

Tests can express some of it, but the broader contract often includes architecture, boundaries, and non-obvious preservation rules.

Another mistake:
writing contracts as hand-wavy goals instead of concrete constraints.

## Agenting programming angle

This lesson is directly about how to make coding agents safe and useful.

When giving work to an agent, the contract is often more important than the implementation suggestion.

A good contract says:
- what may change
- what must stay stable
- what counts as success
- what counts as failure

That gives you a review target.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/019-generated-code-contracts.html`

What to notice:
- code can look good while still violating the contract
- explicit preservation rules reduce accidental breakage
- contracts make review faster because you know what to check first

Prompts:
- What promises does this generated code need to keep?
- Which constraints are about behavior vs architecture?
- What would be the most dangerous “successful” failure here?
- Which contract clause would catch it?

## Where we'll use it soon

Whenever an agent edits:
- scraper logic
- routes
- state systems
- data models
- lesson delivery workflows

Contracts are what turn generated code from clever output into reliable contribution.