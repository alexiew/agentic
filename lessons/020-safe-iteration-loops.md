# 020 — Safe Iteration Loops

## Previous lesson quiz
1. Good debugging means:
   - A. fixing the symptom immediately
   - B. locating the first broken stage ✅
   - C. rewriting everything
   - D. turning off validation

2. Why does stage-based debugging help?
   - A. It finds the real cause faster ✅
   - B. It removes the need for observability
   - C. It guarantees no future bugs
   - D. It replaces contracts

## Title
Safe Iteration Loops

## Core idea
A safe iteration loop is a build cycle that keeps progress visible, checkable, and reversible.

A good loop is short:
- plan
- build
- inspect
- test
- correct

## Why it matters
Long blind runs feel productive but create expensive surprises.
Short loops create controllable progress.

This is one of the highest-leverage habits in agentic engineering.

## In practice
Good loop examples:
- define a contract
- implement a small slice
- inspect output
- run one real check
- fix the first issue
- repeat

Bad loop examples:
- ask for everything at once
- don’t inspect structure
- only notice problems when the whole feature is “done”

## TinyLab
Use:
`lessons/tinylabs/020-iteration-loop.html`

What to do:
- build an iteration loop by choosing slice size, inspection timing, testing, and correction style
- simulate the loop
- compare a blind loop with a safe loop

## Prompt your agent
```text
Help me structure this task as a safe iteration loop.
Show:
1. smallest useful first slice,
2. what to inspect after that slice,
3. what to test,
4. and how to decide whether to continue, correct, or stop.
```

## Add to your instructions
```text
Prefer short build-review-correct loops over long blind implementation runs.
```

## Quick check
1. A safe iteration loop should be:
   - A. long and opaque
   - B. short, inspectable, and easy to correct ✅
   - C. free of testing
   - D. purely automatic

2. Why are short loops better with agents?
   - A. They reduce the cost of drift and make correction easier ✅
   - B. They remove the need for prompts
   - C. They make architecture irrelevant
   - D. They replace modules

## Next connection
Final lesson: **Shipping Real Tools with Agents**.
Once you can iterate safely, the last question is how to turn that into something genuinely useful.