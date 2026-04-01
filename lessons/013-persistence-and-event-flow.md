# 013 — Persistence and Event Flow

## Previous lesson quiz
1. Parsing is:
   - A. extracting structure ✅
   - B. fully understanding meaning
   - C. only saving data
   - D. debugging infrastructure

2. Why is parsing vs meaning important?
   - A. Because extracted structure can still need interpretation ✅
   - B. Because parsing removes the need for validation
   - C. Because meaning is always obvious
   - D. Because pipelines are unnecessary

## Title
Persistence and Event Flow

## Core idea
Persistence is about what survives beyond the current run.
Event flow is about what happens, in what order, and why.

These belong together because real systems are not just static structures. They carry things forward over time, and they react to events in sequence.

## Why it matters
Without persistence, systems forget.
Without event flow, systems become hard to reason about because the order of actions becomes fuzzy.

Agents often build individual parts well, but lose the bigger timeline unless it is made explicit.

## In practice
Examples:
- a lesson state file persists progress across days
- a shortlist persists after a restart
- submit → validate → save → update UI is an event flow
- refresh → read persisted state → restore visible view is another event flow

Useful questions:
- what must survive a restart?
- what can stay temporary?
- what event starts this chain?
- what must happen before the next step?

## TinyLab
Use:
`lessons/tinylabs/013-persistence-and-event-flow.html`

What to do:
- test temporary vs persistent state
- run good and bad event orders
- refresh and compare what survives and what only looked successful

What to notice:
- some values survive, some vanish
- the same system components produce different outcomes depending on order
- visible success is not the same as durable success

## Prompt your agent
```text
Map this feature in terms of persistence and event flow.
Show:
1. what state must survive,
2. what can stay temporary,
3. the main event sequence,
4. and what order constraints must remain true.
```

## Add to your instructions
```text
Explicitly separate what must persist from what is temporary, and make event order visible in the design.
```

## Quick check
1. Persistence is about:
   - A. what survives beyond the current run ✅
   - B. UI styling
   - C. removing state
   - D. replacing validation

2. Event flow is about:
   - A. file names
   - B. what happens in what order and why ✅
   - C. only database writes
   - D. deployment pipelines

## Next connection
Next is **Error Handling and Observability**.
Once a system persists state and reacts over time, the next question is how it behaves when things go wrong and how we see that clearly.