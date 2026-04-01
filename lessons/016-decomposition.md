# 016 — Decomposition

## Previous lesson quiz
1. A prompt mainly:
   - A. asks for action ✅
   - B. defines all invariants automatically
   - C. replaces modules
   - D. validates input

2. Why does a spec matter?
   - A. It constrains what the agent must preserve ✅
   - B. It removes the need for prompts
   - C. It makes review unnecessary
   - D. It only changes wording style

## Title
Decomposition

## Core idea
Decomposition is the act of breaking a problem into smaller parts that can be reasoned about and built safely.

## Why it matters
Large vague tasks cause both humans and agents to produce vague solutions.

The quality of the decomposition often matters more than the quality of the model.

## In practice
Instead of:
- build the whole scraper

Break it into:
- identify public entry point
- fetch listing
- extract records
- normalize fields
- classify relevance
- persist results

Useful questions:
- what are the natural stages?
- which step has the most uncertainty?
- what is the smallest useful first slice?

## TinyLab
Use:
`lessons/tinylabs/016-decomposition-cuts.html`

What to do:
- assign responsibilities to stages
- compare a muddy cut with a cleaner decomposition
- see how inspectability and safety change

What to notice:
- a bad cut creates muddy work
- a good cut makes progress inspectable

## Prompt your agent
```text
Decompose this feature into safe implementation steps.
For each step, give:
1. objective,
2. input/output,
3. dependencies,
4. and what can be validated before moving on.
```

## Add to your instructions
```text
Break large tasks into clear stages with explicit validation points before implementation.
```

## Quick check
1. Decomposition is about:
   - A. making a task sound bigger
   - B. breaking a problem into buildable parts ✅
   - C. avoiding architecture
   - D. removing modules

2. A good decomposition should:
   - A. make checking easier, not just coding easier ✅
   - B. hide all stages
   - C. always maximize file count
   - D. avoid uncertainty

## Next connection
Next is **Contracts for Generated Code**.
Once the work is split into parts, the next question is what each generated part must preserve.