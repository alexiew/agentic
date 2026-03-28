# 003 — Functions and Transformations

## Previous lesson quiz
1. Abstraction is mainly about:
   - A. avoiding code completely
   - B. compressing detail into something you can think with ✅
   - C. making software more poetic
   - D. removing all boundaries

2. A good abstraction should:
   - A. hide what matters most
   - B. make systems harder to inspect
   - C. help you reason at the right level ✅
   - D. replace testing

## Title
Functions and Transformations

## Core idea
A function is a named operation that turns some input into some output.

A transformation is the change that happens between those two.

This matters because software is full of transformations:
- raw data becomes structured data
- structured data becomes validated data
- validated data becomes saved data
- user input becomes system state

Functions give those transformations a clean shape.

## Why it matters
If you can describe a piece of software as a transformation, it becomes easier to:
- test
- replace
- compose
- debug
- hand to an agent

Coding agents do much better when work is framed as a clear transformation instead of a vague “handle this somehow” request.

## In practice
Examples:
- parse a row into a record
- score a tender for relevance
- validate an input object
- convert raw form fields into a saved model

Useful questions:
- What is the input here?
- What is the output?
- What should stay unchanged?
- Is this really one transformation, or several glued together?

## TinyLab
Use:
`lessons/tinylabs/003-functions-transformations.html`

What to do:
- run the same input through two different functions
- compare clean transformation vs mixed behavior
- change the input and predict the output

What to notice:
- the cleaner the transformation, the easier the system is to reason about
- when too many things happen at once, the function becomes harder to trust

## Prompt your agent
```text
Take this feature idea and express it as a set of transformations.
For each transformation, tell me:
1. input,
2. output,
3. what changes,
4. and whether it should stay pure or perform side effects.
Keep the answer architectural, not implementation-heavy.
```

## Add to your instructions
```text
Prefer expressing logic as clear transformations with explicit inputs and outputs before adding side effects.
```

## Quick check
1. A function is most useful when:
   - A. it hides every detail automatically
   - B. it performs a clear transformation ✅
   - C. it modifies as many things as possible
   - D. it avoids naming inputs and outputs

2. Which is the better transformation question?
   - A. “Can you just handle this?”
   - B. “What goes in, what comes out, and what changes?” ✅
   - C. “Can you make it more magical?”
   - D. “Can you hide all the steps?”

## Next connection
Tomorrow is **Side Effects**.
Functions help us describe transformations. Side effects show where those transformations touch the outside world.