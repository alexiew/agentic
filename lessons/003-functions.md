# 003 — Functions

## Core idea

A function is a named piece of logic that takes some input, does one clear job, and returns a result or causes a specific effect.

## Why it matters

Functions are one of the main ways code stops being a pile of repeated steps and starts becoming something you can actually think with.

## Mental model

Lesson #001 was about **state**: what the system is holding.
Lesson #002 was about **abstraction**: how we avoid carrying every detail around mentally.

A function is where abstraction becomes operational.

It is a small machine with a label.
You hand it something, it does its job, and it gives you something back.

That means functions help with three things at once:
- they **compress logic** into a named unit
- they **separate responsibilities**
- they make code read more like **intent** than mechanics

A useful way to think about it is:

- **state** = what is true right now
- **abstraction** = the handle for complexity
- **function** = the tool that actually performs the named piece of logic

So when you write a function, you are not just avoiding repetition.
You are saying:

> “This operation deserves its own identity.”

That is a deep programming move.

## Tiny example

```js
function applyDiscount(price, percent) {
  return price * (1 - percent / 100);
}

const finalPrice = applyDiscount(100, 20);
console.log(finalPrice); // 80
```

Why this is better than inlining the formula everywhere:
- the logic gets a name
- the logic becomes reusable
- if the rule changes, you update one place

And more importantly, the code starts to read like meaning:

- `applyDiscount(...)`

instead of:

- `price * (1 - percent / 100)`

That difference is small in size, but big in readability.

## Common mistake

Making a function do too many jobs at once.

Trouble signs:
- it calculates something **and** updates the UI
- it depends on hidden global state
- its name is vague, like `handleStuff()` or `processThing()`
- you cannot explain its purpose in one sentence

A good first heuristic:

A function should usually have:
- a clear name
- a narrow purpose
- obvious inputs
- a predictable output or effect

Not every function has to be tiny.
But every function should be understandable.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/003-functions-machine.html`

This lab is about the basic function pattern:

- **input**
- **operation**
- **output**

What to look for:
- the input changes
- the selected function changes
- the output changes accordingly
- the same input can produce different outputs depending on the function

Prompts:
- If the input is `8` and the function is `double`, what should come out?
- If the input is `100` and the function is `discount 20%`, what should come out?
- Why is `clamp to max 50` still a function even though it does not always transform the input dramatically?
- Which part is the state, and which part is the function?

## Where we'll use it soon

Immediately in event handlers, filters, validation, pricing rules, API transforms, and UI updates.

Very soon, functions will become the main building blocks for how we organize thought in code:
small units we can test, combine, swap, debug, and trust.
