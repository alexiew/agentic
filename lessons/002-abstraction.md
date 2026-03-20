# 002 — Abstraction

## Core idea

Abstraction means giving a complex rule, process, or system a simpler shape so you can think about it at the right level.

## Why it matters

Without abstraction, even simple programs become mentally noisy.
With it, you can focus on the idea first and the machinery second.

## Mental model

Yesterday's lesson was about **state**: what the system is currently holding.
Today's lesson is about **how we stop drowning in all the details around that state**.

A useful abstraction is like a handle.
You grab the handle instead of carrying every internal detail in your head at once.

A function is one of the most common abstractions in programming.
It lets you say:
- "check whether this user is allowed"
- "calculate the shipping cost"
- "reset the counter"

instead of repeating the whole rule every time.

So a good way to think about abstraction is:

**state tells you what is true right now**  
**abstraction helps you work with that truth without touching every detail directly**

## Tiny example

```js
function getsFreeShipping(cart) {
  return cart.total > 50;
}

if (getsFreeShipping(cart)) {
  shipping = 0;
}
```

This is more abstract than writing:

```js
if (cart.total > 50) {
  shipping = 0;
}
```

Why?
Because the second version hardcodes the rule in place.
The first version gives the rule a name.
Now the code reads more like the meaning than the mechanics.

## Common mistake

Using abstraction to hide confusion instead of clarify it.

Bad abstractions often sound like:
- `handleThing()`
- `processData()`
- `doLogic()`

These are not really helping you think.
They are just putting fog around the real idea.

A good abstraction should make the code easier to read and easier to change.
If it makes both worse, it is probably fake abstraction.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/002-abstraction-shipping.html`

What to look for:
- the system has the **same state** in both versions
- the difference is not what the rule does
- the difference is **how clearly the rule is expressed**

Prompts:
- Which version tells you the meaning faster?
- Which version is easier to update if the rule changes?
- When does a function become a helpful abstraction instead of unnecessary ceremony?

## Where we'll use it soon

Very soon in functions, UI separation, business rules, and data flow.
As projects grow, abstraction is what stops state and logic from becoming a pile of tangled conditionals.
