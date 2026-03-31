# 019 — Debugging Agent-Built Systems

## Previous lesson quiz
1. Reviewing agent output should focus first on:
   - A. random lines of code
   - B. structure, contracts, and what changed ✅
   - C. emoji usage
   - D. color themes

2. Why is structural review useful?
   - A. It helps catch architectural breakage faster ✅
   - B. It removes the need for debugging
   - C. It replaces prompts
   - D. It guarantees correctness

## Title
Debugging Agent-Built Systems

## Core idea
Debugging agent-built systems means finding the first broken stage, not just the loudest symptom.

## Why it matters
Agent-built systems often fail in layered ways. The visible problem may be far downstream from the actual cause.

If you debug by symptom only, you waste time.
If you debug by stage, you regain control.

## In practice
Useful debugging questions:
- where does the bad output first appear?
- what was the last known good stage?
- is this a parsing problem, a contract problem, a state problem, or a side-effect problem?
- what evidence do we already have?

## TinyLab
Use:
`lessons/tinylabs/019-debug-stage-hunt.html`

What to do:
- start from a symptom
- inspect stages one by one
- try to find the first broken stage before wandering too far downstream

## Prompt your agent
```text
Help me debug this system by stages.
Identify:
1. the observed symptom,
2. the likely pipeline stages involved,
3. the first stage that should be checked,
4. the evidence needed to confirm or reject each hypothesis.
Do not jump straight to a fix.
```

## Add to your instructions
```text
When debugging, find the first broken stage and the last known good stage before proposing fixes.
```

## Quick check
1. Good debugging starts with:
   - A. the loudest symptom only
   - B. the first broken stage and the last known good stage ✅
   - C. changing random code
   - D. rewriting the whole feature

2. Why is stage-based debugging useful?
   - A. It narrows the real cause faster ✅
   - B. It removes the need for logs
   - C. It makes contracts irrelevant
   - D. It replaces validation

## Next connection
Next is **Safe Iteration Loops**.
Once you can debug failures, the next question is how to structure your build cycle so failures become cheaper.