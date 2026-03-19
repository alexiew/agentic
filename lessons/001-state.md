# 001 — State

## Core idea

State is the information a system is currently holding onto.

## Why it matters

If you don't know what state exists, it's very hard to understand why software behaves the way it does.

## Mental model

State is the system's memory of "where things currently are."

A program takes in inputs, changes state, and produces outputs.
A bug is often just state being different from what you think it is.

## Tiny example

```js
let count = 0;
count = count + 1;
console.log(count); // 1
```

The variable `count` is state.
The program changed it from `0` to `1`.

## Common mistake

Confusing the current state with the intended state.

Example:
- you think a user is logged in
- but the session state has already expired
- the UI and reality drift apart

## Tiny build / reality check

Build a tiny counter with three actions:
- increment
- decrement
- reset

Then ask:
- what is the state?
- where does it live?
- what changes it?
- what reads it?

## Where we'll use it soon

Everywhere: UI, filters, forms, APIs, databases, auth, and debugging.
