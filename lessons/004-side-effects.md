# 004 — Side Effects

## Previous lesson quiz
1. A transformation is:
   - A. a random code shortcut
   - B. the change from input to output ✅
   - C. a database schema only
   - D. a styling decision

2. Why are clear transformations useful?
   - A. because they remove the need for debugging
   - B. because they are easier to test, compose, and inspect ✅
   - C. because they guarantee correct architecture
   - D. because they replace state

## Title
Side Effects

## Core idea
A side effect is when code changes something outside the function’s local calculation.

Examples:
- saving to a database
- writing to a file
- sending a network request
- changing shared state
- printing logs

Pure transformation changes data.
A side effect changes the world around the code.

## Why it matters
Side effects are where software becomes real.
They are also where many systems become messy.

If transformations and side effects are mixed together carelessly, debugging gets harder and agent-generated code drifts faster.

## In practice
Examples of side effects:
- saving shortlisted tenders
- sending a message to a user
- modifying a settings file
- updating a remote API

Useful questions:
- What is this function changing outside itself?
- Should that change happen here or later?
- Can the transformation happen first and the side effect later?

## TinyLab
Use:
`lessons/tinylabs/004-side-effects-toggle.html`

What to do:
- compare a pure transformation with a version that also changes outside state
- trigger both versions
- observe what becomes harder to predict

What to notice:
- side effects are necessary, but they should be visible
- hidden side effects make code harder to trust

## Prompt your agent
```text
Review this feature design and separate pure transformations from side effects.
Show me:
1. which steps are pure,
2. which steps touch outside systems,
3. where the side effects should happen,
4. and what risks come from mixing them too early.
```

## Add to your instructions
```text
Keep pure transformations separate from side effects whenever possible, and make side effects explicit.
```

## Quick check
1. Which of these is a side effect?
   - A. converting a string to lowercase
   - B. filtering a list
   - C. writing a row into a database ✅
   - D. renaming a variable

2. Why are hidden side effects dangerous?
   - A. They make systems harder to reason about ✅
   - B. They make code shorter
   - C. They remove the need for observability
   - D. They improve reliability

## Next connection
Tomorrow is **Pipelines**.
Once you can separate transformations from side effects, the next step is arranging them into clear stages.