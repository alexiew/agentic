# 011 — Validation

## Previous lesson quiz
1. An interface is:
   - A. the agreement between parts of a system ✅
   - B. a file extension
   - C. a type of abstraction only
   - D. a message queue

2. What do interfaces help with?
   - A. clean handoffs between system parts ✅
   - B. removing all contracts
   - C. replacing modules
   - D. making every system pure

## Title
Validation

## Core idea
Validation checks whether incoming data is acceptable before the rest of the system trusts it.

It is a boundary defense.

## Why it matters
Without validation, systems start carrying bad input inward. Once that happens, bugs become harder to locate because the real mistake happened earlier.

Agents also tend to build happy-path code unless validation is specified clearly.

## In practice
Examples:
- reject missing identifiers
- reject malformed request payloads
- reject invalid configuration
- reject incomplete normalized records

Useful questions:
- what must be present?
- what counts as acceptable?
- which checks are structural vs business rules?

## TinyLab
Use:
`lessons/tinylabs/011-validation-gate.html`

What to do:
- compare accepted vs rejected records
- see which invalid rows should never pass the boundary

## Prompt your agent
```text
Add validation rules for this feature.
Show me:
1. required fields,
2. invalid cases,
3. what should be rejected immediately,
4. and the error shape returned when validation fails.
```

## Add to your instructions
```text
Validate at boundaries before persisting, transforming, or acting on input.
```

## Quick check
1. Validation is mainly about:
   - A. checking whether input is acceptable before trusting it ✅
   - B. formatting comments
   - C. replacing interfaces
   - D. reducing file count

2. Why is early validation useful?
   - A. It stops bad input from spreading deeper into the system ✅
   - B. It removes the need for observability
   - C. It makes side effects disappear
   - D. It replaces invariants

## Next connection
Next is **Parsing vs Meaning**.
Validation tells us whether data is acceptable. The next lesson distinguishes between reading structure and actually understanding significance.