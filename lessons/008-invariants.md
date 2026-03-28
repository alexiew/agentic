# 008 — Invariants

## Previous lesson quiz
1. A boundary is:
   - A. the edge of responsibility for a system part ✅
   - B. a styling choice
   - C. a type of database
   - D. a deployment command

2. Clear inputs and outputs help because they:
   - A. remove all side effects
   - B. make units easier to test and delegate ✅
   - C. replace abstractions
   - D. make validation unnecessary

## Title
Invariants

## Core idea
An invariant is something that must remain true.

Not something that is usually true.
Not something that is true when the system is lucky.

Something that must remain true if the system is still behaving correctly.

## Why it matters
Invariants are one of the fastest ways to judge whether a system is healthy.

With coding agents, this matters even more. A generated solution can look convincing while silently violating what the system must preserve.

If you know the invariant, you know what to check first.

## In practice
Examples:
- every tender must have a stable identifier
- every saved record must belong to a portal
- every lesson unlock must depend on quiz completion
- a function that claims to be pure must not change outside state

Useful questions:
- What must remain true here?
- If this breaks, what deeper rule got violated?
- Which invariant would catch the most expensive bug fastest?

## TinyLab
Use:
`lessons/tinylabs/008-invariants-checker.html`

What to do:
- inspect records that look almost right
- see which ones still fail the invariant check

What to notice:
- “almost correct” is often still wrong
- invariants let you review software with much less hand-waving

## Prompt your agent
```text
Before implementing this feature, identify the invariants.
List:
1. what must remain true,
2. what data must always exist,
3. what relationships must never break,
4. and which invariant would be most important to test first.
```

## Add to your instructions
```text
When implementing or changing a feature, identify the invariants first and preserve them explicitly.
```

## Quick check
1. An invariant is:
   - A. something that must remain true ✅
   - B. a temporary variable
   - C. a UI element
   - D. a naming preference

2. Why are invariants useful with coding agents?
   - A. They help judge whether generated code preserved system truth ✅
   - B. They remove the need for interfaces
   - C. They replace pipelines
   - D. They guarantee perfect output

## Next connection
Next is **Modules**.
Once you know what must remain true, the next question is how to split the system into manageable parts.