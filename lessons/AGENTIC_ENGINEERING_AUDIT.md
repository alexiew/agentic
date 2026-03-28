# Agentic Engineering for Builders — Lesson Audit

This audit maps the existing lesson set against the canonical 21-day sequence and the new unit template.

Statuses:
- **KEEP** = concept is strong and structurally in the right place
- **REVISE** = concept stays, but the lesson needs rewrite to match the new template/rubric
- **DROP** = remove as a standalone lesson (merge concept elsewhere or discard)

---

## Week 1 — Thinking in systems

1. **State** — **REVISE**
   - Strong concept, strong TinyLab.
   - Needs rewrite into the canonical unit structure.

2. **Abstraction** — **REVISE**
   - Strong concept, strong TinyLab.
   - Needs rewrite into the canonical unit structure.

3. **Functions** → becomes **Functions and Transformations** — **REVISE**
   - Keep the concept, tighten the framing around controlled transformation.

4. **Side Effects** — **REVISE**
   - Keep the concept.
   - Should connect more directly to agent-generated systems and debugging.

5. **Pipelines** — **REVISE**
   - High-value lesson.
   - Should become a stronger anchor for staged reasoning and build loops.

6. **Data Shapes** — **REVISE**
   - High-value lesson.
   - Needs the new unit structure and stronger Prompt your agent / instructions integration.

7. **Inputs and Outputs** → becomes **Inputs, Outputs, and Boundaries** — **REVISE**
   - Keep, but merge boundary thinking directly into the title and lesson shape.

---

## Week 2 — Structuring software

8. **Invariants** — **KEEP / REVISE LIGHTLY**
   - Concept is already strong.
   - Needs template alignment.

9. **Modules** — **KEEP / REVISE LIGHTLY**
   - Good concept.
   - Needs better integration with agent workflows.

10. **Interfaces** — **KEEP / REVISE LIGHTLY**
   - Strong and high-value.

11. **Validation** — **KEEP / REVISE LIGHTLY**
   - Strong, practical, important.

12. **Parsing vs Meaning** — **KEEP / REVISE LIGHTLY**
   - Strong concept.

13. **Persistence** → becomes **Persistence and Event Flow** — **REVISE / MERGE**
   - Persistence is good, but event flow belongs close enough that they should be taught together in the 21-day sequence.

14. **Event Flow** → merged into **Persistence and Event Flow** — **DROP AS STANDALONE**
   - Keep content, merge into Lesson 13.

15. **Error Handling** → becomes **Error Handling and Observability** — **REVISE / MERGE**
   - Strong concept, but observability belongs with it.

16. **Observability** → merged into **Error Handling and Observability** — **DROP AS STANDALONE**
   - Keep content, merge into Lesson 14.

---

## Week 3 — Working with agents to build real software

17. **Specs vs Prompts** — **KEEP**

18. **Decomposition** — **KEEP**

19. **Contracts for Generated Code** — **KEEP**

20. **Reviewing Agent Output** — **KEEP**

21. **Debugging Agent-Built Systems** — **NEW**
   - Not yet fully built in the current lesson set.

22. **Refactoring with Agents** — **DROP AS STANDALONE / MERGE FOR LATER**
   - Useful, but not core enough for the compressed 21-day sequence.

23. **Testing What Agents Build** — **NEW**

24. **Safe Iteration Loops** — **NEW / HIGH VALUE**

---

## Final 21-day curriculum status

### Keep as high-value core
- State
- Abstraction
- Functions and Transformations
- Side Effects
- Pipelines
- Data Shapes
- Inputs, Outputs, and Boundaries
- Invariants
- Modules
- Interfaces
- Validation
- Parsing vs Meaning
- Persistence and Event Flow
- Error Handling and Observability
- Specs vs Prompts
- Decomposition
- Contracts for Generated Code
- Reviewing Agent Output
- Debugging Agent-Built Systems
- Safe Iteration Loops
- Shipping Real Tools with Agents

### Merge points
- Event Flow → merge into Persistence
- Observability → merge into Error Handling

### TinyLab benchmark
Reference-quality TinyLabs:
- State
- Abstraction

All rebuilt TinyLabs should be judged against those.
