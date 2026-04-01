# 015 — Specs vs Prompts

## Previous lesson quiz
1. Error handling is mainly about:
   - A. hiding failures
   - B. representing and responding to failure clearly ✅
   - C. avoiding side effects
   - D. reducing file size

2. Observability is mainly about:
   - A. making internal behavior visible enough to inspect ✅
   - B. replacing validation
   - C. avoiding logs entirely
   - D. simplifying color schemes

## Title
Specs vs Prompts

## Core idea
A prompt asks for action.
A spec constrains the shape of the action.

You usually need both.

## Why it matters
A lot of bad agent output is not caused by weak models. It is caused by weak constraints.

If you only give a prompt, the agent fills in too much architecture on its own.
If you pair the prompt with a spec, the work has structure.

## In practice
Prompt:
- build a scraper for this portal

Spec:
- preserve source links
- validate records before saving
- keep extraction separate from filtering
- expose counts and errors

Useful questions:
- what is the goal?
- what are the constraints?
- what must not drift?

## TinyLab
Use:
`lessons/tinylabs/015-spec-vs-prompt.html`

What to do:
- build an agent request by choosing prompt items and spec items
- compare a weak request to a stronger one
- watch drift risk change as constraints are added

What to notice:
- prompts create motion
- specs create reliability
- when the spec is missing, the model invents architecture

## Prompt your agent
```text
Take this feature request and split it into:
1. the prompt (the goal),
2. the spec (constraints and invariants),
3. and the review checklist I should use after implementation.
```

## Add to your instructions
```text
When planning work, separate the goal prompt from the implementation constraints and invariants.
```

## Quick check
1. A prompt mainly:
   - A. constrains architecture fully
   - B. asks for action ✅
   - C. replaces interfaces
   - D. guarantees reliability

2. A spec mainly:
   - A. adds style only
   - B. constrains what the action must preserve ✅
   - C. replaces prompts completely
   - D. removes the need for review

## Next connection
Next is **Decomposition**.
Once you know the goal and constraints, the next question is how to cut the work into pieces an agent can actually handle.