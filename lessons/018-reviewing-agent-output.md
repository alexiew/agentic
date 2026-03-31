# 018 — Reviewing Agent Output

## Previous lesson quiz
1. A generated-code contract defines:
   - A. only variable names
   - B. the promises the code must keep ✅
   - C. the deployment target only
   - D. the lesson order

2. Why does a contract matter?
   - A. It helps check whether generated code preserved what matters ✅
   - B. It removes the need for review
   - C. It makes side effects irrelevant
   - D. It replaces modules

## Title
Reviewing Agent Output

## Core idea
Reviewing agent output is not reading every line equally.
It is checking the right things in the right order.

## Why it matters
If you review generated code as a wall of text, you burn energy and still miss structure.
A better review starts with boundaries, contracts, invariants, side effects, and failure behavior.

## In practice
Review questions:
- what changed?
- which boundaries moved?
- did the contract drift?
- are side effects now worse?
- what got harder to observe?

## TinyLab
Use:
`lessons/tinylabs/018-review-lens.html`

What to do:
- pick review lenses before reading the change as a wall of code
- run the review and see which structural issues you catch
- compare shallow review to architectural review

## Prompt your agent
```text
Review this generated change using an architectural lens.
Check:
1. interfaces,
2. invariants,
3. side effects,
4. failure behavior,
5. observability,
6. and whether the change still matches the contract.
```

## Add to your instructions
```text
Review generated code structurally: check boundaries, interfaces, invariants, side effects, and failure behavior before focusing on line-by-line details.
```

## Quick check
1. Reviewing agent output should start with:
   - A. reading every line equally
   - B. structural questions about what changed and what was preserved ✅
   - C. styling only
   - D. renaming variables

2. A strong review lens checks:
   - A. only syntax
   - B. contract, boundaries, and side effects ✅
   - C. only performance
   - D. only comments

## Next connection
Next is **Debugging Agent-Built Systems**.
Once you can review output structurally, the next step is finding the first broken stage when the system misbehaves.