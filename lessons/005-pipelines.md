# 005 — Pipelines

## Previous lesson quiz
1. A side effect is:
   - A. any variable name
   - B. a change outside the local calculation ✅
   - C. a UI color choice
   - D. an abstract concept with no behavior

2. Why should side effects be explicit?
   - A. because hidden side effects make systems harder to predict ✅
   - B. because side effects should never exist
   - C. because all code must be pure
   - D. because agents can infer them perfectly

## Title
Pipelines

## Core idea
A pipeline is a sequence of stages where work moves step by step through a system.

Instead of thinking:
- “the app somehow does the thing”

we think:
- input
- parse
- validate
- transform
- save
- display

That staged shape is a pipeline.

## Why it matters
Pipelines make systems easier to:
- understand
- inspect
- debug
- explain to an agent
- improve one stage at a time

A lot of “messy software” is really just software with a hidden or broken pipeline.

## In practice
Examples:
- scrape → normalize → filter → persist
- prompt → generate → review → revise
- user input → validate → save → notify

Useful questions:
- What are the stages?
- Which stage is currently broken?
- What should happen before persistence?
- Which stage should an agent build first?

## TinyLab
Use:
`lessons/tinylabs/005-pipeline-stages.html`

What to do:
- step through the pipeline
- break one stage on purpose
- observe what downstream stages inherit

What to notice:
- later stages depend on earlier correctness
- a visible pipeline makes debugging much faster

## Prompt your agent
```text
Map this feature as a pipeline.
Break it into stages and tell me for each stage:
1. input,
2. output,
3. whether it should be pure or side-effecting,
4. and what must be true before the next stage runs.
```

## Add to your instructions
```text
When designing or implementing a feature, first express it as a pipeline of stages before writing code.
```

## Quick check
1. A pipeline is:
   - A. a sequence of stages in a system ✅
   - B. a styling convention
   - C. a debugging tool only
   - D. a database table

2. Why are pipelines useful?
   - A. They make systems easier to inspect and debug ✅
   - B. They remove the need for validation
   - C. They make every stage independent of the previous one
   - D. They replace functions

## Next connection
Tomorrow is **Data Shapes**.
Once you see the stages, the next question is: what exactly is moving through them?