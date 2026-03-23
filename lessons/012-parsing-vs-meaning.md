# 012 — Parsing vs Meaning

## Core idea

Parsing turns raw input into a usable structure.
Meaning is what that structure actually tells the system.

These are related, but not the same.

## Why it matters

A lot of systems break because they successfully parse something and then act as if that means they understand it.

But parsing only answers:
- can I structurally read this?

Meaning answers:
- what does this *actually imply*?

That distinction matters in scraping, APIs, config, forms, and especially LLM outputs.

## Mental model

Suppose you parse this:

```js
{
  title: "Salus Altmark Holding gGmbH, Textile Vollversorgung",
  category: "Dienstleistungen",
  procedure: "Verhandlungsverfahren"
}
```

Parsing succeeded.
Great.

But the next question is meaning:
- is this relevant to our workflow?
- is the category reliable enough to trust?
- does “Dienstleistungen” hide textile relevance?

So parsing gives structure.
Interpretation gives significance.

## Tiny example

```js
const parsed = {
  amount: "0",
  active: "false"
};
```

You parsed the fields.
But you do not yet know what they should mean in the system.

Should `"0"` stay a string?
Should `"false"` become a boolean?
Should either one be considered missing?

That is the layer after parsing.

## Common mistake

Treating parsed data as already normalized, trusted, and semantically clear.

That leads to bugs like:
- category labels being over-trusted
- dates being structurally valid but semantically wrong
- string booleans acting truthy
- scraped text looking relevant but actually being noise

## Agenting programming angle

Coding agents are often fine at parsing logic.
But they can blur the line between:
- “I extracted this field”
- and
- “I correctly understood what this field means in the architecture”

That is why prompts should often separate stages:
- parse raw source
- normalize types
- interpret business meaning
- classify relevance

Each step deserves its own responsibility.

## TinyLab / demo

Use the interactive TinyLab in:

`lessons/tinylabs/012-parse-vs-meaning.html`

What to notice:
- a value can be parsed successfully and still remain ambiguous
- structural success is not semantic clarity
- separating these stages makes review easier

Prompts:
- What has been parsed here?
- What still needs interpretation?
- Which assumptions become dangerous if they stay hidden?
- If an agent merges parsing and meaning into one blob, what do we lose?

## Where we'll use it soon

This matters in:
- tender scraping
- route params and form fields
- config systems
- agent-produced JSON or tool outputs
- relevance filtering

Parsing gets data into the building.
Meaning decides what room it belongs in.