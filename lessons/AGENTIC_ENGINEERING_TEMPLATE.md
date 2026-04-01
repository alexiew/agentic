# Agentic Engineering for Builders — Canonical Unit Template

## Official app objective

**Agentic Engineering teaches the concepts, architectures, and workflows needed to get useful, reliable results from coding agents when building real software.**

---

## Unit structure

### Lesson 1

1. Title
2. Core idea
3. Why it matters
4. In practice
5. TinyLab
6. Prompt your agent
7. Add to your instructions
8. Quick check
9. Next connection

### Lesson 2+

1. **Previous lesson quiz**
2. Title
3. Core idea
4. Why it matters
5. In practice
6. TinyLab
7. Prompt your agent
8. Add to your instructions
9. Quick check
10. Next connection

---

## Progression rule

For every lesson after Lesson 1, the **Previous lesson quiz** comes first.

If the user does **not** answer the quiz, they do **not** move on to the next lesson.

The app should treat this as a hard progression gate, not an optional warm-up.

Default quiz behavior:
- 4 options per question
- 2–3 questions total
- submit once all are answered
- show explanations/feedback after submission
- then unlock the lesson content
- if the user gets 2 questions wrong, the next lesson is locked for 24 hours

---

## Section definitions

### 1. Previous lesson quiz
- 2–3 questions
- multiple choice only
- 4 options per question
- concept-checking, not trivia
- based on the immediately previous lesson
- required to unlock the next lesson
- all questions must be answered before progression
- feedback appears after submission

### 2. Title
- short, concrete concept name

### 3. Core idea
- explain the concept simply
- define the term
- give the mental model

### 4. Why it matters
- short, practical explanation
- what goes wrong without this concept
- what gets easier with it

### 5. In practice
- concrete examples from tools, apps, debugging, architecture, or agent workflows

### 6. TinyLab
- a real interactive mini exercise
- the user must be able to click, toggle, type, reset, compare, or test something
- not just a reflection prompt or journaling question

### 7. Prompt your agent
- one copy-pasteable prompt
- usable with Codex, Claude Code, or another coding agent
- tied directly to the lesson concept

### 8. Add to your instructions
- one short durable rule for `CODEX.md`, `INSTRUCTIONS.md`, `AGENTS.md`, or similar
- should help the user make the concept persist in future agent behavior

### 9. Quick check
- short understanding check for the current lesson
- should be fast and concrete

### 10. Next connection
- one short bridge to the next concept

---

## TinyLab rubric

Reference-quality TinyLabs already exist in this project:
- **State**
- **Abstraction**

These are the calibration artifacts for interaction level, clarity, and learning feel.

A TinyLab only counts if the user can **do something** and **observe a result**.

### Required properties
- interactive, not passive
- small enough to complete quickly
- centered on one core concept
- visible cause → effect relationship
- allows the user to test a prediction
- gives immediate feedback through system behavior
- teaches through interaction, not extra explanation

### Strong TinyLab patterns
- buttons
- toggles
- counters
- branching outcomes
- constrained state changes
- compare A vs B
- input → output
- change one rule and observe what happens
- reset and try again

### Completion standard
A TinyLab is complete when the user can:
1. interact with the mechanism
2. see behavior change
3. connect that change to the lesson concept

### TinyLab design rule
A TinyLab should feel like a **tiny mechanism**, not an exercise sheet.

The learner should think:
- “Oh, I see what changed.”
- “That rule mattered.”
- “That system behaves differently now.”

Not:
- “I read a prompt and thought about it.”

### Not enough on their own
- journaling prompts
- vague reflection
- “think about an app you use”
- conceptual questions without interaction
- explanation disguised as interactivity

### Preferred complexity level
TinyLabs should be:
- small
- fast
- concrete
- slightly playful
- mechanically clear

They should **not** feel like mini-projects.
They are learning instruments, not assignments.

### Rebuild rule
If a TinyLab does not reach the level of the **State** and **Abstraction** TinyLabs, it should be revised or replaced.

---

## Raccoon guide specification

The guide character is already named:

# Code the Raccoon

Code the Raccoon is the app’s interactive guide.

He is **not** the lesson itself. He is the guide layer around the lesson.

### Code’s jobs

1. **Frame** the lesson at the start
2. **Run** the previous-lesson quiz
3. **Guide** the TinyLab with short hints
4. **Bridge** concept → agent prompt
5. **Suggest** what belongs in the user’s persistent instructions
6. **Give short feedback** on progress, errors, and completion

### Where Code appears
- lesson opening
- previous-lesson quiz
- TinyLab guidance
- Prompt your agent
- Add to your instructions
- short feedback/progress moments

### Where Code stays mostly silent
- long concept explanation
- dense architecture content
- detailed examples
- places where too much mascot voice would weaken clarity

### Tone rules

Code should feel:
- clever
- alert
- slightly mischievous
- practical
- lightly funny
- technically grounded

Code should **not** feel:
- childish
- cutesy
- overtalkative
- randomly jokey
- performative
- like a mascot interrupting serious content

### Good example lines
- “Try the wrong version first.”
- “That belongs in your instructions.”
- “Your agent will mess this up if the boundary is fuzzy.”
- “Nice. You caught the hidden side effect.”

### Bad example lines
- “Yay! Great job, superstar!”
- “Oopsie! Let’s try again, buddy!”
- “Coding is magic!”

### Design rule

Code the Raccoon should be:
- present
- useful
- memorable
- disciplined

He should make the app feel guided, not childish.

---

## Product style rules

Keep units:
- concise
- practical
- concept-first
- architecture-aware
- agent-oriented
- light on fluff

Avoid:
- poetic language
- “course theater”
- video-course tone
- long motivational framing
- passive content consumption style

---

## Canonical curriculum shape

# 21 Days of Agentic Engineering for Builders

## Week 1 — Thinking in systems
1. State
2. Abstraction
3. Functions and Transformations
4. Side Effects
5. Pipelines
6. Data Shapes
7. Inputs, Outputs, and Boundaries

## Week 2 — Structuring software
8. Invariants
9. Modules
10. Interfaces
11. Validation
12. Parsing vs Meaning
13. Persistence and Event Flow
14. Error Handling and Observability

## Week 3 — Working with agents to build real software
15. Specs vs Prompts
16. Decomposition
17. Contracts for Generated Code
18. Reviewing Agent Output
19. Debugging Agent-Built Systems
20. Safe Iteration Loops
21. Shipping Real Tools with Agents

## Product working rule

The curriculum should be dense, not padded.
Every lesson should earn its place.
If a concept is weak, merge it.
If a lesson feels like filler, cut it.

## Core product principle

This is not a traditional programming course.

It is a structured learning and practice system for people who want to get better results from coding agents when building real software.
