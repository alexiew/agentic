# 012 — Parsing vs Meaning

## Previous lesson quiz
1. Validation is about:
   - A. accepting everything
   - B. checking whether input is acceptable before trusting it ✅
   - C. replacing modules
   - D. choosing a framework

2. Why does validation matter?
   - A. It stops bad input from spreading through the system ✅
   - B. It makes interfaces unnecessary
   - C. It replaces persistence
   - D. It guarantees perfect output

## Title
Parsing vs Meaning

## Core idea
Parsing means extracting structure.
Meaning means understanding what that structure implies.

These are related, but not the same.

## Why it matters
Systems often parse something successfully and then act as if they fully understand it.
That is where many mistakes begin.

Agents are especially prone to blurring these layers if the workflow is not clearly separated.

## In practice
Examples:
- a field can be parsed as a string, but still need interpretation
- a category can be extracted, but still be too vague to drive filtering
- a title can be readable, but still not tell you whether the tender is relevant

Useful questions:
- what did we successfully extract?
- what still needs interpretation?
- which assumptions are dangerous if we hide them?

## TinyLab
Use:
`lessons/tinylabs/012-parse-vs-meaning.html`

What to do:
- look at parsed structure
- compare it with the meaning questions still left open

## Prompt your agent
```text
Separate this workflow into parsing and meaning.
Show me:
1. what is just structural extraction,
2. what requires interpretation,
3. where assumptions enter,
4. and where classification should happen.
```

## Add to your instructions
```text
Separate parsing from interpretation. Do not assume extracted structure already carries correct meaning.
```

## Quick check
1. Parsing is:
   - A. extracting structure ✅
   - B. fully understanding significance
   - C. a side effect only
   - D. a type of persistence

2. Why is the distinction important?
   - A. Because structured data can still be semantically unclear ✅
   - B. Because parsing replaces validation
   - C. Because meaning is always obvious
   - D. Because interfaces disappear

## Next connection
Next is **Persistence and Event Flow**.
Once data has shape and meaning, the next questions are what survives and what triggers what over time.