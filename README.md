# Agentic Engineering for Builders

A hosted-ready training app for learning practical software engineering with coding agents.

It combines:
- a 21-lesson curriculum
- gated quizzes
- interactive TinyLabs
- copyable prompts for your agent
- copyable durable instructions
- local progress persistence

This repository is meant to be **cloned, run locally, and later deployed as a webpage**.

## What this project is

This is an **alpha** learning product.

The focus is not academic programming theory or generic tutorial content.
The focus is helping builders learn how to:
- reason about software structure
- work effectively with coding agents
- debug and review generated code
- build real tools with more reliability and less drift

## Current state

Already implemented:
- canonical 21-lesson spine
- reusable lesson app UI
- top-of-lesson quiz gate
- end-of-lesson quick check
- progression rules
- interactive TinyLabs
- phase-1 hosted progress with learner name/email + token-backed resume

## Requirements

- Node.js 20+

No external database or hosted account system is required.

## Install

Clone the repository and enter it:

```bash
git clone <your-repo-url>
cd agentic-engineering-for-builders
```

## Run locally

### Option 1 — simplest

```bash
npm run dev
```

Then open:

```text
http://127.0.0.1:3044/lessons/app/index.html?lesson=1
```

### Option 2 — explicit two-step flow

Generate the app data from the lesson markdown:

```bash
npm run build
```

Start the local app server:

```bash
npm start
```

Then open:

```text
http://127.0.0.1:3044/lessons/app/index.html?lesson=1
```

## How progression works

- Each lesson has a **previous lesson quiz** near the top.
- Each lesson ends with a **Quick check**.
- To move to the next lesson, the current lesson's Quick check must be completed with all answers correct.
- Wrong answers on the previous-lesson quiz can trigger a temporary lock for the next lesson.

## Progress storage

Phase 1 stores users and progress in:

```text
lessons/.data/users.json
```

Flow:
- first visit: user enters name + email
- server creates or resumes the learner record
- browser stores the returned token locally
- future visits resume from that token automatically
- if the user returns without the token, entering the same name + email resumes the same learner record

Browser localStorage is still used as a local cache, but the server-side learner record is the intended source of truth for the hosted version.

That means progress:
- survives closing and reopening the browser
- survives device/browser resets if the learner re-enters the same name + email
- is ready for a real webpage deployment model

## Project structure

- `lessons/` — canonical lesson markdown files
- `lessons/tinylabs/` — interactive lesson labs
- `lessons/app/` — reusable lesson experience layer
- `lessons/app-server.mjs` — lightweight server for the app + hosted phase-1 learner/progress persistence
- `lessons/build-lessons-data.mjs` — generates lesson app data from markdown

## Notes

This repository intentionally ignores local/private workspace files and runtime state.
Those are part of the author's working environment, not part of the public product.
