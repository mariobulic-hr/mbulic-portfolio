---
title: 'I Deleted My CMS: Migrating a Payload + Supabase Portfolio to Static Markdown'
subtitle: Why a database for six projects and one blog post was the wrong tool
publishedDate: '2026-08-28T09:00:00.000Z'
updatedAt: '2026-08-28T09:00:00.000Z'
status: draft
---

<!--
  WRITING NOTES (delete this block before publishing)

  Frontmatter above drives the page title, meta description fallback, OG card,
  and sitemap. `publishedDate` sets the sort order on /stories.
  The filename is the slug, so this renders at /stories/deleting-my-cms.

  Markdown you can use: ## headings, **bold**, _italic_, `code`, fenced code
  blocks with a language, > quotes, - lists, [links](/path), | tables |.
  Headings get anchor links automatically.
-->

TODO: Open with the moment you decided to do this. One or two sentences. Name the
stack you were running and the size of the site it was running for, so the mismatch
is obvious right away.

## What I was running, and why it made sense at the time

TODO: Describe the original stack: Payload CMS, Supabase Postgres, the container, the
admin UI. Be fair to the past decision, list what genuinely attracted you to it.

- TODO: Reason 1 you reached for a CMS (e.g. expected to publish often)
- TODO: Reason 2 (e.g. wanted a typed content API)
- TODO: Reason 3 (e.g. it is what you use on client work)

TODO: Close this section with the honest version: you were building for a publishing
cadence that never arrived.

## The actual cost

TODO: This is the heart of the argument. Quantify it. What did you have to run, pay
for, patch, and think about?

- TODO: Infrastructure: a Postgres instance and a container, for content that changes
  a few times a year
- TODO: Code surface: collections, a global, revalidation hooks, generated types.
  Count the files you deleted
- TODO: Operational load: backups, migrations, dependency upgrades, an admin login
  to secure
- TODO: Build and runtime: what the site could not do statically because content was
  fetched at runtime

TODO: Give the real numbers if you have them. How many content entries actually
existed, versus what the system was built to handle.

## The migration

TODO: Walk through it concretely. This is the part people will search for and copy.

### Getting the content out

TODO: How you exported from Payload and Supabase. Mention the shape you landed on and
why one file per entry rather than one big file.

```ts
// TODO: the export snippet, or the shape you landed on
```

### From Lexical JSON to Markdown

TODO: The interesting wrinkle. You first kept Lexical's JSON because the renderer
already understood it, then found it was unwritable by hand and converted to Markdown.
Worth saying plainly: keeping the old format was right for moving the content and
wrong for authoring new content.

> TODO: optional pull-quote. Something like: the editor was disposable, and so, it
> turned out, was its file format.

### Replacing the revalidation hooks

TODO: The hooks existed to tell a running server that content changed. With content in
the repo, the rebuild is the invalidation. Describe what replaced what.

### Typing the content layer

TODO: How `src/content/index.ts` replaced generated `payload-types.ts`. Frontmatter
plus hand-written types, with accessors so sorting and typing stay in one place.

## What got better

- TODO: Every page prerenders. State how many routes are static and what the single
  remaining dynamic route is
- TODO: No database to run, back up, or upgrade
- TODO: Content changes are reviewable in a pull request with real diffs
- TODO: Local development needs no services running
- TODO: Writing a post is now opening a `.md` file instead of hand-editing a JSON tree

## What I gave up

TODO: Be genuinely honest here. This section is what makes the post credible instead
of promotional.

- TODO: No editing UI, content changes are code changes
- TODO: No non-technical contributors, which rules this out for most client work
- TODO: Publishing requires a deploy, so no scheduled posts without extra work
- TODO: No image management, uploads, or media library

## When I would still reach for a CMS

TODO: Draw the line clearly. This is the takeaway readers will quote. Think in terms
of who edits, how often, and how many entries.

| Situation | Static Markdown | CMS |
| --- | --- | --- |
| TODO: who edits | TODO | TODO |
| TODO: how often | TODO | TODO |
| TODO: entry count | TODO | TODO |

## The takeaway

TODO: Land the plane. The point is not that CMSes are bad, it is that infrastructure
should match the actual publishing cadence, and it is worth re-checking that match
once the real cadence is known.
