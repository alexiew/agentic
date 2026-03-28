# 007 — Inputs, Outputs, and Boundaries

## Previous lesson quiz
1. A data shape describes:
   - A. only the values inside a list
   - B. the structure of the information ✅
   - C. just the UI layout
   - D. the deployment process

2. Why is explicit shape useful?
   - A. It makes later stages easier to trust and reason about ✅
   - B. It removes the need for interfaces
   - C. It replaces pipelines
   - D. It only matters in TypeScript

## Title
Inputs, Outputs, and Boundaries

## Core idea
Every useful unit in a system becomes easier to reason about when you can say:
- what goes in
- what comes out
- where the boundary is

A boundary is the edge of responsibility.
It tells you what this part of the system owns and what it does not.

## Why it matters
Messy software often has fuzzy boundaries.
You can’t tell:
- what a function expects
- what it returns
- whether it mutates anything else
- where one responsibility stops and another starts

Agents do much better when the boundary is explicit.

## In practice
Examples:
- a validator receives raw input and returns validated data
- a saver receives validated data and writes it to storage
- a filter receives tenders and returns a smaller list

Useful questions:
- what exactly is the input?
- what exactly is the output?
- what should this unit not be responsible for?
- where is the clean handoff to the next part?

## TinyLab
Use:
`lessons/tinylabs/007-io-boundaries.html`

What to do:
- compare a clean input/output boundary with a messy mixed one
- observe which version is easier to reason about

What to notice:
- the cleaner the boundary, the easier it is to test and delegate
- fuzzy boundaries are where systems start leaking responsibilities

## Prompt your agent
```text
For this feature, define the boundaries before writing code.
For each unit, tell me:
1. what input it accepts,
2. what output it returns,
3. what it is responsible for,
4. and what it should explicitly not do.
```

## Add to your instructions
```text
Make boundaries explicit: define clear inputs, outputs, and responsibility for each unit before implementation.
```

## Quick check
1. A boundary is:
   - A. a file extension
   - B. the edge of responsibility for a system part ✅
   - C. a side effect only
   - D. a deployment environment

2. Why do explicit inputs and outputs help?
   - A. They make units easier to test, inspect, and delegate ✅
   - B. They remove the need for validation
   - C. They make all code pure automatically
   - D. They eliminate architecture decisions

## Next connection
Next comes **Invariants**.
Once a boundary is clear, the next question is: what must remain true on either side of it?