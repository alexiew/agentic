# 006 — Data Shapes

## Previous lesson quiz
1. A pipeline helps you:
   - A. hide system stages
   - B. see work as a sequence of stages ✅
   - C. avoid side effects completely
   - D. remove the need for abstraction

2. Why is a pipeline useful?
   - A. It makes debugging and stage inspection easier ✅
   - B. It guarantees that every stage is correct
   - C. It replaces validation
   - D. It removes the need for inputs and outputs

## Title
Data Shapes

## Core idea
A data shape is the structure of the information your system is working with.

Not just the values.
The shape.

Examples:
- a single string
- a list of records
- an object with named fields
- a nested structure with arrays inside it

## Why it matters
Most software mistakes are not really syntax mistakes.
They are shape mistakes.

The system expects one structure and receives another.
Or the shape is never clearly defined, so every stage makes up its own version.

Agents are much better when the data shape is explicit.
If the shape is fuzzy, the output usually gets fuzzy too.

## In practice
Examples of shape questions:
- what fields does a tender need?
- which ones are required?
- which ones are optional?
- what does the next stage rely on?

A good shape turns raw information into something the rest of the system can trust.

## TinyLab
Use:
`lessons/tinylabs/006-data-shapes-records.html`

What to do:
- compare messy raw input with structured records
- inspect what becomes easier once the shape is stable

What to notice:
- once the shape is clear, the rest of the pipeline gets simpler
- fuzzy shape creates downstream confusion fast

## Prompt your agent
```text
Before writing the feature, define the data shape.
Show me:
1. the input shape,
2. the normalized internal shape,
3. the output shape,
4. required fields,
5. optional fields,
6. and which later stages depend on each field.
```

## Add to your instructions
```text
Define input, internal, and output data shapes explicitly before implementing logic.
```

## Quick check
1. A data shape is:
   - A. just the raw values
   - B. the structure of the information ✅
   - C. a frontend-only concern
   - D. an optional formatting choice

2. Why do shape mistakes matter?
   - A. Because syntax becomes impossible
   - B. Because later stages may receive the wrong structure ✅
   - C. Because they remove state from the system
   - D. Because they only affect UI color

## Next connection
Tomorrow is **Inputs, Outputs, and Boundaries**.
Once the shape is clear, the next question is where one unit starts and ends.