# 001 — State

## Title
State

## Core idea
State is what a system is holding right now.

If something can change over time, there is state.
If nothing can change, there is no state to manage.

State can be simple:
- a counter
- a toggle
- a selected item

Or larger:
- a user session
- a draft document
- a tender review queue
- a project configuration

The important part is not size. The important part is that the system is carrying something forward from one moment to the next.

## Why it matters
A lot of software confusion comes from not knowing what the system is currently holding, what changed it, and what is supposed to happen next.

If you can’t see the state clearly, you can’t reason clearly.

That matters even more with coding agents. If you ask an agent to build a tool without being clear about what the system remembers, it will often produce code that looks busy but has a weak internal model.

## In practice
Examples of state:
- a form that remembers typed input
- a review queue that tracks shortlisted vs discarded tenders
- a chatbot that carries conversation history
- a deployment tool that remembers the current environment

Questions that reveal state:
- What is the system holding right now?
- What changes that state?
- What happens if the state is wrong?
- What should survive a refresh or restart?

## TinyLab
Use:
`lessons/tinylabs/001-state-machine.html`

What to do:
- click the controls
- change the system state
- observe how the behavior changes
- reset and try again

What to notice:
- the same system behaves differently depending on current state
- actions matter because they change what the system is holding
- once state is visible, behavior becomes easier to predict

## Prompt your agent
Copy-paste prompt:

```text
I want to understand the state model of this feature before we build it.
Please describe:
1. what state the system needs to hold,
2. what changes that state,
3. which state should be temporary,
4. which state should persist,
5. and what can go wrong if the state becomes inconsistent.
Do not write implementation code yet. Start with the system model.
```

## Add to your instructions
Add something like this to your instruction file:

```text
Before implementing a feature, identify what state the system must hold, what changes it, and what should persist.
```

## Quick check
1. What is state?
   - A. Any line of code
   - B. What a system is holding right now ✅
   - C. A bug in memory
   - D. A visual design choice

2. Which of these is an example of state?
   - A. A button color in a design screenshot
   - B. A saved shortlist of tenders ✅
   - C. A variable name choice only
   - D. A code comment

## Next connection
Tomorrow’s concept is **Abstraction**.
If state is what the system is holding, abstraction is how we make that complexity thinkable.