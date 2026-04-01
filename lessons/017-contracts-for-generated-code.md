# 017 — Contracts for Generated Code

## Previous lesson quiz
1. Decomposition is mainly about:
   - A. making a problem buildable in smaller parts ✅
   - B. hiding the system structure
   - C. replacing prompts
   - D. removing validation

2. Why does decomposition matter with agents?
   - A. Because models are weak at syntax
   - B. Because clear cuts make the work safer and easier to inspect ✅
   - C. Because it removes the need for specs
   - D. Because all tasks should be done in one pass

## Title
Contracts for Generated Code

## Core idea
A contract is the set of promises generated code must keep.

Not just what it tries to do.
What it must preserve.

## Why it matters
Generated code can satisfy the visible task while quietly breaking the system.
Contracts stop “looks fine” from replacing “fits the architecture.”

## In practice
A contract might say:
- preserve source links
- do not change the DB schema
- keep interfaces stable
- reject invalid input
- keep filtering separate from extraction

Useful questions:
- what may change?
- what must stay stable?
- what would count as a dangerous success?

## TinyLab
Use:
`lessons/tinylabs/017-generated-code-contracts.html`

What to do:
- choose the contract clauses that matter
- test different generated changes against that contract
- watch how weak contracts let dangerous changes slide through

## Prompt your agent
```text
Before implementing this task, write the contract for the generated code.
Include:
1. what may change,
2. what must stay stable,
3. required inputs/outputs,
4. forbidden side effects,
5. and failure conditions.
```

## Add to your instructions
```text
Before changing a system, define what the generated code must preserve in addition to what it must accomplish.
```

## Quick check
1. A contract for generated code is about:
   - A. stylistic preference only
   - B. the promises the code must keep ✅
   - C. making code longer
   - D. replacing tests

2. Why do contracts matter?
   - A. They stop plausible output from drifting away from system requirements ✅
   - B. They eliminate all debugging
   - C. They replace decomposition
   - D. They make prompts optional

## Next connection
Next is **Reviewing Agent Output**.
Once you know the contract, you can inspect whether the generated code actually kept it.