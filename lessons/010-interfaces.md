# 010 — Interfaces

## Previous lesson quiz
1. A module should primarily have:
   - A. one clear responsibility ✅
   - B. many mixed jobs
   - C. no boundaries
   - D. only UI code

2. Why do modules help with agents?
   - A. They reduce the chance of giant tangled generated code ✅
   - B. They make prompts unnecessary
   - C. They eliminate the need for testing
   - D. They remove state from the system

## Title
Interfaces

## Core idea
An interface is the agreement between parts of a system.

It defines what one part expects and what another part promises to provide.

## Why it matters
You can have good modules and still have a messy system if the handoffs between them are vague.

Interfaces are what make software parts composable.
They are also one of the highest-leverage tools for working well with coding agents.

## In practice
Examples:
- a function signature
- a route request/response shape
- a parser output contract
- a save function that guarantees a certain return shape

Useful questions:
- what does this part promise?
- what does it need from others?
- which assumptions are public and which are internal?

## TinyLab
Use:
`lessons/tinylabs/010-interface-contracts.html`

What to do:
- build the contract for `saveTender(...)`
- change the input, failure, and success shapes
- run the compatibility check and watch which consumers break or stabilize

What to notice:
- vague interfaces force downstream guessing
- structured failure and stable success output make systems easier to compose
- a good interface reduces both human ambiguity and agent implementation drift

## Prompt your agent
```text
Define the interface for this feature before implementation.
Show:
1. input contract,
2. output contract,
3. required fields,
4. failure shape,
5. and what should stay internal.
```

## Add to your instructions
```text
Define interfaces explicitly before implementation. Preserve contracts unless a contract change is intentional.
```

## Quick check
1. An interface is:
   - A. the agreement between system parts ✅
   - B. a deployment script
   - C. a side effect
   - D. a styling pattern

2. Why are interfaces important with agents?
   - A. They reduce ambiguity and constrain the implementation correctly ✅
   - B. They make modules unnecessary
   - C. They replace abstractions
   - D. They remove the need for prompts

## Next connection
Next is **Validation**.
Once interfaces are clear, the next question is how to protect those boundaries from bad input.