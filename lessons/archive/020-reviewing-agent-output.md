# 020 — Reviewing Agent Output

## Core idea

Reviewing agent output is not reading every line equally.
It is checking the right things in the right order.

## Why it matters

If you review generated code the same way you would stare at an unfamiliar wall of text, you get overloaded fast.

The better approach is architectural triage.

Ask:
- did it preserve the boundaries?
- did it preserve the interfaces?
- did it keep the invariants?
- did it introduce hidden side effects?
- did it expose failure clearly?

That is much more powerful than reading line 1 to line 400 in a fog.

## Mental model

Agent review is not just code reading.
It is model checking.

Start big:
1. What changed?
2. Which modules moved?
3. Did the public contract drift?
4. Where are the new side effects?
5. What is the failure behavior?
6. What evidence or observability did it add or remove?

Only then zoom in.

## Tiny example

Suppose an agent says it “improved filtering.”

Good review questions:
- did it touch extraction too?
- did it change DB writes?
- did it alter the output shape?
- did it preserve source links?
- did it make the system more observable or less?

This is much stronger than vaguely scanning for “weird code.”

## Common mistake

Trying to review everything at the same resolution.

That burns energy and misses structure.

Another mistake:
letting the agent’s confidence level influence your review more than the actual architecture.

Generated code should be judged by system fit, not presentation style.

## Agenting programming angle

This is one of the main meta-skills of building with Codex / Claude Code.

The point is not to distrust the model constantly.
The point is to inspect efficiently.

A strong review flow is:
- compare against spec/contract
- inspect changed boundaries
- check invariants
- inspect error handling and observability
- run small reality checks

That lets you collaborate with the agent without surrendering judgment.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/020-review-lens.html`

What to notice:
- different review lenses catch different classes of mistake
- structural review is often more valuable than line-by-line panic
- you need a sequence, not just effort

Prompts:
- What is the first thing to inspect here?
- Which changed boundary is riskiest?
- Which invariant might have been broken quietly?
- What tiny reality check would give the most confidence fastest?

## Where we'll use it soon

Constantly.
This is one of the core operating skills for agenting programming.

If you can review generated output structurally, you can build much bigger things with much less chaos.