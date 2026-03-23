# 010 — Interfaces

## Core idea

An interface is the agreement between parts of a system.

It says:
- what one part may ask for
- what another part promises to provide
- what shape the handoff takes

## Why it matters

You can have clean functions and decent modules and still have a messy system if the agreements between parts are vague.

That is where interfaces come in.

A strong interface reduces accidental complexity because each part does not need to know the full internals of the others.

For agenting programming, this is one of the highest-leverage concepts.
If you can specify the interface clearly, a coding agent can often implement the inside safely.

## Mental model

A module is a room.
An interface is the door.

The point is not to hide everything.
The point is to make the interaction controlled and understandable.

For example:

```js
saveTender(tender)
```

That function is part of an interface.
The caller should know:
- what shape `tender` must have
- what happens if it is invalid
- what comes back
- whether it mutates anything else

That agreement matters more than the exact internal SQL or helper logic.

## Tiny example

Weak interface:

```js
handleData(x)
```

Strong interface:

```js
saveTender({ id, title, deadline, deepLink })
```

Now the contract is more visible.
The rest of the system can depend on it with less fear.

## Common mistake

Thinking interfaces are only a TypeScript thing.

Types can help express them, but the deeper concept is architectural.
Even in plain JavaScript, you still have interfaces.
Every boundary has one, whether you document it or not.

Another mistake:
changing interfaces casually.
That creates ripple damage across the system.

## Agenting programming angle

If you want coding agents to be useful, define the interface before asking for the implementation.

For example:
- this function receives normalized tenders and returns saved row ids
- this route accepts this JSON shape and returns this response shape
- this parser must output records with these fields only

That keeps the agent from inventing a different contract than the one the architecture needs.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/010-interface-contracts.html`

What to notice:
- weak interfaces create ambiguity
- strong interfaces make composition easier
- once the contract is visible, you can inspect implementation changes more confidently

Prompts:
- What is this part promising to the rest of the system?
- Which fields are part of the interface, and which are internal detail?
- If a coding agent rewrote the internals, what must stay stable?
- Which interface here would be most expensive to break?

## Where we'll use it soon

Everywhere:
- helper functions
- modules
- API routes
- DB adapters
- prompt output contracts
- tool wrappers for coding agents

Interfaces are one of the main reasons bigger systems can stay understandable instead of turning into soup.