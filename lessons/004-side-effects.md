# 004 — Side Effects

## Core idea

A side effect happens when a function does more than just take an input and return an output.
It changes something outside itself.

## Why it matters

Side effects are where code often stops feeling clean and starts feeling slippery.
They are necessary in real software, but they also make reasoning harder.

## Mental model

Yesterday's lesson was about **functions** as small named machines:
- input goes in
- operation happens
- output comes out

A side effect is what happens when that machine also reaches outside itself and changes the world around it.

Examples:
- updating a variable outside the function
- changing the UI
- writing to a database
- sending a network request
- mutating an array or object that other code also uses

So a useful contrast is:

### Pure function
- input → output
- nothing else changes

### Function with side effects
- input → output
- **and** some outside state changes too

That extra change is what makes the function harder to reason about.
Because now, to understand what happened, you have to track:
- the return value
- and the hidden consequences

That is why side effects are such an important concept.
They are one of the main reasons programs feel more complex than the code looks at first glance.

## Tiny example

### Pure version

```js
function addOne(x) {
  return x + 1;
}
```

This is easy to reason about.
For the same input, you always know what comes out.

### Side-effect version

```js
let counter = 0;

function addOneAndTrack(x) {
  counter = counter + 1;
  return x + 1;
}
```

Now the function does two things:
- returns a value
- changes outside state (`counter`)

That means calling it changes the world beyond its return value.

## Common mistake

Thinking side effects are "bad" and pure functions are "good" in some absolute way.

That is too simple.

Real software needs side effects all the time:
- save the form
- send the email
- render the UI
- write the log
- fetch the data

The real lesson is not:
> never use side effects

The real lesson is:
> know when they are happening, isolate them when possible, and do not hide them carelessly inside code that looks pure.

A function with a side effect becomes dangerous when:
- its name does not reveal the side effect
- the side effect changes shared state unexpectedly
- calling it twice behaves differently because of hidden mutation

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/004-side-effects-lab.html`

This lab compares:
- a pure function
- a side-effecting function

You will see:
- the same input can still produce the same output
- but the outside world can change anyway
- repeated calls become harder to reason about when side effects accumulate

Prompts:
- Which part is the output, and which part is the side effect?
- Why does the log or external counter change even when the function seems simple?
- Why are repeated calls more predictable in the pure version?
- When are side effects necessary, and when are they just hidden mess?

## Where we'll use it soon

Everywhere real software touches reality:
- buttons
- forms
- API calls
- saving data
- UI updates
- background jobs

Understanding side effects is one of the keys to understanding why small apps feel easy and larger apps become subtle.
It is also one of the keys to debugging.
