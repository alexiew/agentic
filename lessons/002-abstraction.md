# 002 — Abstraction

## Previous lesson quiz
1. In software, state is best described as:
   - A. The color of a UI element
   - B. What the system is holding right now ✅
   - C. A set of comments in the code
   - D. A deployment log

2. Why does state matter?
   - A. Because systems with state are automatically better
   - B. Because state makes code shorter
   - C. Because behavior depends on what the system is currently holding ✅
   - D. Because state replaces architecture

3. Which of these is a state question?
   - A. What font should we use?
   - B. What is the system remembering right now? ✅
   - C. Which keyboard shortcut is fastest?
   - D. What color should the button be?

## Title
Abstraction

## Core idea
Abstraction is how we compress detail into something we can think with.

A good abstraction does not remove reality. It hides unnecessary detail so the important structure becomes easier to see.

Without abstraction, every system becomes a wall of particulars.
With abstraction, you can hold the right shape of the problem in your head.

## Why it matters
You cannot build useful software by staring at raw complexity forever.

At some point, you need handles:
- “this is the state layer”
- “this is the validation step”
- “this is the persistence boundary”
- “this is the agent contract”

That is abstraction.

Coding agents especially need good abstractions around them. If your problem is still a messy pile of detail, the agent will produce a messy pile of code.

## In practice
Examples of abstraction:
- calling something a “queue” instead of reciting every row in it
- thinking of a feature as “input → transform → save” instead of 40 small operations
- naming a module `validation` instead of repeating every rule everywhere

Questions that reveal abstraction quality:
- What detail matters here?
- What detail is noise at this layer?
- Is this concept helping me think more clearly, or hiding too much?

## TinyLab
Use:
`lessons/tinylabs/002-abstraction-shipping.html`

What to do:
- move between different abstraction levels
- compare a raw description with a cleaner model
- see which version helps you reason better

What to notice:
- abstraction is not vagueness
- a better abstraction makes systems easier to understand and direct
- the wrong abstraction hides what actually matters

## Prompt your agent
```text
Before writing code, help me abstract this problem at the right level.
Describe it in terms of:
1. the main system parts,
2. the key transformations,
3. the boundaries between parts,
4. and the level of detail we can safely ignore for now.
Do not jump into implementation yet.
```

## Add to your instructions
```text
When planning a solution, first describe the system at the right abstraction level before proposing code.
```

## Quick check
1. What is abstraction for?
   - A. Making things sound more advanced
   - B. Compressing detail into something you can reason with ✅
   - C. Hiding all complexity permanently
   - D. Avoiding system design

2. A bad abstraction usually:
   - A. helps you see structure clearly
   - B. preserves the right level of detail
   - C. hides what actually matters ✅
   - D. improves debugging automatically

## Next connection
Tomorrow is **Functions and Transformations**.
Abstraction helps you see the shape of the system. Functions help you express what the system does.