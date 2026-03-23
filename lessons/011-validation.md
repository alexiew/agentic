# 011 — Validation

## Core idea

Validation is the act of checking whether incoming data is acceptable **before** the rest of the system trusts it.

It is a boundary move.
Not a cleanup move after the damage.

## Why it matters

A lot of bad systems fail because they let invalid data drift too far inward.
Then the bug becomes harder to locate because the real mistake happened earlier.

Validation matters because it answers:
- is this input structurally usable?
- does it satisfy the rules we care about?
- can the next stage safely assume it is dealing with something real?

## Mental model

By now we have:
- **data shapes**
- **inputs and outputs**
- **invariants**
- **modules**
- **interfaces**

Validation is what protects those things at the boundary.

A shape can be defined.
An interface can be documented.
An invariant can be named.

But unless something checks the boundary, all of that can still be violated by bad input.

## Tiny example

```js
function validateTender(record) {
  if (!record.identifier) return { ok: false, reason: "missing identifier" };
  if (!record.title) return { ok: false, reason: "missing title" };
  if (!record.deepLink) return { ok: false, reason: "missing source link" };
  return { ok: true };
}
```

That is not glamorous.
But it is architectural.

It protects the rest of the system from garbage.

## Common mistake

Treating validation as optional polish.

Or worse:
letting invalid input get halfway through the system and then patching the symptom later.

Another mistake:
confusing validation with transformation.

These are different jobs:
- transformation changes shape
- validation checks acceptability

They can sit close together, but they are not the same thing.

## Agenting programming angle

Agents often generate happy-path code first.
That means validation is one of the places where you need to be explicit.

Good instruction:
- reject records missing required fields
- do not save invalid objects
- return structured validation errors

Without that, a coding agent will often build something that looks functional but accepts nonsense.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/011-validation-gate.html`

What to notice:
- some records look close enough but still fail
- validation reduces downstream ambiguity
- the system gets simpler when the boundary is strict

Prompts:
- What should be rejected immediately?
- Which checks are structural vs business-rule checks?
- Which later bug disappears if validation happens early?
- What would you want a coding agent to validate by default vs only if asked?

## Where we'll use it soon

Directly in:
- scraper normalization
- API inputs
- config parsing
- lesson delivery state
- prompt-produced JSON

Validation is one of the cheapest ways to stop a system from becoming slippery.