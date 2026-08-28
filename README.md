# mariobulic.com

Personal portfolio site for Mario Bulic — a static Next.js App Router site.

Content lives in version-controlled JSON under [`src/content/`](src/content/) and is read at
build time, so every content page is prerendered to static HTML. There is no CMS and no
database.

## Development

```bash
pnpm install
pnpm dev          # dev server
pnpm build        # production build
pnpm start        # serve the production build
pnpm lint         # eslint
```

## Editing content

Edit the JSON files directly, then rebuild:

- `src/content/homepage.json` — hero title, description, tech stack
- `src/content/projects.json` — project entries
- `src/content/stories.json` — story/blog entries

Rich text (`description` / `content`) uses the Lexical JSON shape rendered by
[`RichTextRenderer`](<src/app/(frontend)/components/RichTextRenderer.tsx>). Supported node
types: `paragraph`, `heading`, `list`, `listitem`, `quote`, `linebreak`, `text`.

Adding a project or story means adding an object to the array — the routes, static params and
sitemap all derive from the JSON automatically.

## Environment

Only one variable is needed at runtime, and only for the contact form:

```
NEXT_PUBLIC_URL=https://mariobulic.com
RESEND_API_KEY=...
```

## Analytics

Self-hosted Umami, loaded in the frontend layout. No cookies, no consent banner required.
