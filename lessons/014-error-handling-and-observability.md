# 014 — Error Handling and Observability

## Previous lesson quiz
1. Persistence is about:
   - A. what survives beyond the current run ✅
   - B. file naming style
   - C. replacing event flow
   - D. avoiding state

2. Event flow is about:
   - A. what happens in what order and why ✅
   - B. only data shapes
   - C. only modules
   - D. comments in code

## Title
Error Handling and Observability

## Core idea
Error handling is how a system represents and responds to failure.
Observability is how a system makes its internal behavior visible enough to inspect.

These belong together because failure only becomes manageable when it is both handled and visible.

## Why it matters
A system without error handling fails messily.
A system without observability fails invisibly.

Agents often generate happy-path implementations first. That makes these two concepts essential for making agent-built systems reliable.

## In practice
Examples:
- return a structured validation error instead of crashing vaguely
- log stage counts during a scrape
- show which stage failed and why
- preserve enough context to debug without drowning in noise

Useful questions:
- what failure modes exist here?
- how should they be represented?
- what evidence will the system leave behind?
- what log or checkpoint would make this easier to debug?

## TinyLab
Use:
`lessons/tinylabs/014-error-handling-and-observability.html`

What to do:
- choose how failure is represented
- choose how much evidence the system leaves behind
- run the failing scrape and compare diagnosis quality

What to notice:
- failure needs a shape
- visibility turns guesswork into diagnosis
- handling and observability are much stronger together than apart

## Prompt your agent
```text
Design the error handling and observability for this feature.
Show:
1. major failure modes,
2. how each failure should be represented,
3. what logs/checkpoints should exist,
4. and what evidence would make debugging fast.
```

## Add to your instructions
```text
Represent failures explicitly and make stage-level behavior observable through clear logs or checkpoints.
```

## Quick check
1. Error handling is about:
   - A. hiding all failure
   - B. representing and responding to failure clearly ✅
   - C. removing side effects
   - D. replacing interfaces

2. Observability is about:
   - A. making internal behavior visible enough to inspect ✅
   - B. deleting logs
   - C. preventing all bugs
   - D. choosing a framework

## Next connection
Next we enter the agent-focused block with **Specs vs Prompts**.
Once the system concepts are in place, the next step is learning how to direct agents with structure instead of hope.