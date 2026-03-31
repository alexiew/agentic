# 018 — Decomposition

## Core idea

Decomposition is the act of breaking a problem into smaller parts that can be reasoned about and built safely.

## Why it matters

Big vague tasks are where both humans and coding agents start making expensive mistakes.

The problem is not just size.
It is lack of structure.

Good decomposition helps you answer:
- what are the subproblems?
- what order should they happen in?
- what can be checked independently?
- what should be built first?

## Mental model

A lot of programming is not writing code.
It is finding the right cut.

For example, “build a portal scraper” is not one problem.
It is many:
- identify public entry point
- fetch source
- extract rows
- normalize fields
- classify relevance
- persist results
- expose logs and errors

That decomposition matters because each step has a different risk profile.

## Tiny example

Bad task:

> Build the whole app.

Better decomposition:
1. define data shape
2. define boundary inputs/outputs
3. implement fetch stage
4. implement normalization stage
5. implement persistence stage
6. verify invariants

Now each part is reviewable.

## Common mistake

Breaking a task into pieces that are too large, too vague, or mixed at the wrong level.

Another mistake:
decomposing by implementation accident instead of architecture.

A good decomposition usually follows:
- boundaries
- stages
- responsibilities
- risk points

## Agenting programming angle

This is one of the highest-leverage skills for using coding agents well.

The quality of the decomposition often matters more than the model quality.

If you hand the model one giant muddy task, it will usually produce a giant muddy answer.

If you hand it a clean sequence of constrained parts, it becomes much more reliable.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/018-decomposition-cuts.html`

What to notice:
- different decompositions produce very different clarity
- the best cut makes checking easier, not just building easier
- decomposition is really about preserving reasoning

Prompts:
- What are the natural stages here?
- Which subproblem is still too vague?
- Which step has the highest uncertainty?
- If you gave this to a coding agent, what is the smallest useful first slice?

## Where we'll use it soon

This matters whenever you want to:
- build a new feature
- debug a generated system
- refactor safely
- plan work with an agent

Decomposition is the discipline that turns “a big thing” into a tractable system.