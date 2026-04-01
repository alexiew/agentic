# 30-Day Curriculum — Agenting Programming

## Purpose

This curriculum is designed around a specific goal:

> Help Alex understand programming well enough to design, steer, debug, and improve real tools and apps built with coding agents like Codex or Claude Code.

So the target is **not** "learn syntax in isolation."
The target is:
- think clearly about systems
- describe architecture well
- break work into stages
- judge whether generated code makes sense
- debug by model, not by panic
- collaborate with coding agents instead of blindly delegating to them

## Production / distribution rule

We separate **production** from **distribution**.

- Production = design and write the lesson sequence in advance
- Distribution = send one lesson per day

Daily delivery should be simple:
1. read `lessons/DELIVERY_STATE.json`
2. send lesson `current_lesson + 1`
3. update state

That means the lesson standard is preserved by files, not by fragile daily recall.

## Style constraints

Every lesson should:
- stay concept-first
- explain why the concept matters for architecture
- connect to real tool/app building
- explicitly link to **agenting programming** when relevant
- include a TinyLab, tiny demo, or reality check
- remain consistent in structure, length, and rhythm

## Core framing

Alex does not just need to know how to write code.
He needs to know how to:
- frame a problem so an agent can implement it
- choose what should be specified vs discovered
- separate architecture from implementation detail
- inspect generated code without drowning in it
- detect when an agent is producing local correctness but system-level nonsense

That means the curriculum should repeatedly reinforce these questions:
- What is the system holding?
- What transforms the state?
- Where are the boundaries?
- Where do side effects happen?
- What are the invariants?
- What is the pipeline?
- What should a coding agent be told explicitly?
- What should be checked after the agent is done?

---

## Arc overview

### Arc 1 — Computation and structure
Build the mental primitives for reasoning about programs.

1. State
2. Abstraction
3. Functions
4. Side effects
5. Pipelines
6. Data shapes
7. Inputs and outputs
8. Invariants

### Arc 2 — Boundaries and architecture
Move from local code to system design.

9. Modules
10. Interfaces
11. Validation
12. Parsing vs meaning
13. Persistence
14. Event flow
15. Error handling
16. Observability

### Arc 3 — Building with agents
Learn how to turn architectural understanding into good agent collaboration.

17. Specs vs prompts
18. Decomposition
19. Contracts for generated code
20. Reviewing agent output
21. Debugging generated systems
22. Refactoring with agents
23. Test strategy for agent-built code
24. Safe iteration loops

### Arc 4 — Product loops
Tie code, architecture, and user reality together.

25. User flows
26. Internal tools vs public apps
27. Automation vs leverage
28. Reliability over cleverness
29. Shipping small systems
30. Designing the next project

---

## Detailed day-by-day plan

### 001 — State
The system must hold something.
Without state, there is nothing to reason about.

### 002 — Abstraction
Abstraction is a handle for complexity.
You compress detail so thought can move.

### 003 — Functions
Functions are named operations.
They let you express transformation cleanly.

### 004 — Side effects
This is where programs touch reality.
Vital for understanding real apps.

### 005 — Pipelines
Programs become understandable when work is staged.
Important for both scraping and agent-built workflows.

### 006 — Data shapes
Before an agent writes code, the shape of the data should be clear.
Objects, lists, records, entities, and transformed forms.

### 007 — Inputs and outputs
Every component is easier to reason about when its boundary is explicit.
This helps with API routes, functions, scripts, and prompts.

### 008 — Invariants
What must remain true?
This is one of the most important concepts for checking agent output.

### 009 — Modules
How do we split a system into understandable pieces?
Helps prevent giant generated blobs.

### 010 — Interfaces
An interface is the agreement between parts.
Agents are much more useful when the agreements are crisp.

### 011 — Validation
Do not trust inputs.
Validate at boundaries, not deep inside panic code.

### 012 — Parsing vs meaning
Raw input is not yet usable meaning.
This matters in scraping, APIs, and LLM outputs.

### 013 — Persistence
What deserves to survive the current run?
Files, DBs, caches, state stores.

### 014 — Event flow
What happened, in what order, and why?
Useful for UI, automation, and async systems.

### 015 — Error handling
Not "catch everything," but model failure paths explicitly.
Agents often under-design this.

### 016 — Observability
Logs, traces, checkpoints, and visible stage boundaries.
If you cannot see the system, you cannot steer it.

### 017 — Specs vs prompts
A prompt asks for action.
A spec constrains the shape of the action.
Agenting improves when both are separated.

### 018 — Decomposition
How to break work into steps an agent can execute safely.
The quality of decomposition often matters more than the model.

### 019 — Contracts for generated code
What must the code do, not do, return, preserve, and expose?
This is how you stop vague agenting.

### 020 — Reviewing agent output
How to inspect generated code without reading every line equally.
Look for boundaries, invariants, flow, failure paths.

### 021 — Debugging generated systems
Find the first broken stage, not the loudest symptom.

### 022 — Refactoring with agents
Use agents to reshape structure, not just add features.
Requires a clear architectural target.

### 023 — Test strategy for agent-built code
You do not need maximal tests.
You need tests that protect assumptions and interfaces.

### 024 — Safe iteration loops
Short-loop collaboration beats long blind runs.
Plan → generate → inspect → test → correct.

### 025 — User flows
Architecture should reflect what a user is actually trying to do.
This is where many generated apps drift.

### 026 — Internal tools vs public apps
These are different species.
Speed, polish, error tolerance, and architecture differ.

### 027 — Automation vs leverage
Not everything should be fully automated.
Sometimes the right move is a better human-in-the-loop tool.

### 028 — Reliability over cleverness
A boring tool that keeps working beats a dazzling unstable one.
Important when working with generated code.

### 029 — Shipping small systems
What makes a project real enough to use?
Cut scope, preserve structure.

### 030 — Designing the next project
End the cycle by applying the whole mental model to a real project choice.

---

## Lessons most important for agenting programming

If the sequence ever needs compression, preserve these at all costs:
- 005 Pipelines
- 006 Data shapes
- 008 Invariants
- 010 Interfaces
- 011 Validation
- 016 Observability
- 017 Specs vs prompts
- 018 Decomposition
- 019 Contracts for generated code
- 020 Reviewing agent output
- 021 Debugging generated systems
- 024 Safe iteration loops

These are the concepts that most directly help Alex build tools and apps with Codex / Claude Code without becoming dependent on magic.

## Delivery note

Whenever a daily lesson is sent, it should briefly answer:

1. What is this concept?
2. Why does it matter in a real system?
3. Why does it matter specifically when working with coding agents?
4. What tiny experiment makes it tangible today?

That keeps the curriculum grounded in the actual goal: not just coding, but architecting and steering systems with agents.
