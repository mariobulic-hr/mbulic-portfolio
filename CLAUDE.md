# CLAUDE.md

This is the guide for Claude Code when working on this project.

## Project Overview

Personal portfolio website for Mario Bulic — a **static Next.js 16 site**. Content is stored as
version-controlled **Markdown with YAML frontmatter** in `src/content/` and rendered to HTML at
build time. There is **no CMS and no database**; the site was migrated off Payload CMS +
Supabase, and its Lexical JSON was subsequently converted to Markdown for authoring.

**Live URL:** https://mariobulic.com

## Tech Stack

- **Framework:** Next.js 16.1.x with Turbopack (App Router)
- **Content:** Markdown + frontmatter in `src/content/`, parsed at build time
  (gray-matter, remark/rehype, shiki via rehype-pretty-code)
- **Language:** TypeScript 5.7, strict mode
- **React:** 19.x with Server Components
- **Styling:** CSS Modules (no Tailwind) + CSS custom properties
- **Email:** Resend, via the single `/api/send-email` route
- **Analytics:** Umami (self-hosted, script tag in the frontend layout)
- **Forms:** React Hook Form
- **Animation:** Motion (formerly Framer Motion) — `motion/react`
- **Icons:** Phosphor Icons (`@phosphor-icons/react`)
- **Package Manager:** pnpm (>=9)
- **Node:** ^18.20.2 || >=20.9.0

## Project Structure

```
src/
├── content/                  # ← all site content (no CMS)
│   ├── index.ts              # typed accessors: getProjects, getStories, getHomepage, …
│   ├── homepage.json         # hero title, description, techStack
│   ├── markdown.ts           # remark/rehype pipeline + collection reader
│   ├── projects/             # one .md file per project
│   │   └── <slug>.md         # frontmatter + markdown body
│   └── stories/              # one .md file per story (the blog)
│       └── <slug>.md         # frontmatter + markdown body
│
├── app/
│   ├── (frontend)/           # Public website
│   │   ├── layout.tsx        # Root layout, metadata, fonts, Umami script
│   │   ├── page.tsx          # Homepage (hero, projects)
│   │   ├── styles.css        # Global styles + CSS variables + @font-face
│   │   ├── error.tsx / loading.tsx / not-found.tsx
│   │   ├── context/          # React Context (MobileMenu)
│   │   ├── components/       # All frontend components
│   │   ├── projects/         # /projects and /projects/[slug]
│   │   ├── stories/          # /stories and /stories/[slug]
│   │   ├── contact/          # /contact (QuoteForm)
│   │   └── thank-you/        # /thank-you
│   │
│   ├── api/send-email/       # Resend endpoint (the only dynamic route)
│   ├── lib/                  # utils.tsx, strings.tsx, site.ts, og.tsx, structured-data.tsx
│   ├── robots.ts             # SEO robots.txt
│   └── sitemap.ts            # Sitemap derived from src/content
```

## Commands

```bash
pnpm dev              # Start dev server (Turbopack)
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # ESLint (flat config)
pnpm devsafe          # Clean .next cache then start dev
```

## Environment Variables

```
NEXT_PUBLIC_URL           # Public site URL (https://mariobulic.com)
RESEND_API_KEY            # Resend API key — only used by /api/send-email
```

## Editing Content

All content edits are code edits — change the Markdown, commit, redeploy.

- Routes, `generateStaticParams`, and the sitemap all derive from `src/content` automatically,
  so adding an entry to the array is all that's needed for a new page to exist.
- To add a story or project: create `src/content/<stories|projects>/<slug>.md`. That's the whole
  step — the folder is read from disk, so there is no index or array to register it in.
- **The filename is the slug**, and therefore the route segment and the React key. It is unique
  by construction.
- Frontmatter is required. Stories need `title`, `subtitle`, `publishedDate`, `updatedAt`;
  projects need `title`, `subtitle`, `role`, `timeStart`, `timeEnd`, `technologies`, `updatedAt`
  plus optional `projectURL` / `githubURL`. The types live in `src/content/index.ts`.
- **`status: draft` keeps an entry in the repo but off the site.** It is filtered out of the
  indexes, the sitemap, and `generateStaticParams`, so a production build never creates its
  route. Omitting `status` means published — only the literal `draft` hides an entry. To publish,
  flip it to `published` (or delete the line) and redeploy.
- Drafts remain reachable by direct URL in `pnpm dev` so a work-in-progress can be previewed.
  That is the only place they resolve; `getProjects` / `getStories` never return them.
- Ordering is automatic: stories sort by `publishedDate`, projects by `timeStart`, descending.
- Bodies are GitHub-Flavored Markdown: headings, **bold**, _italic_, `code`, fenced code blocks
  with syntax highlighting, block quotes, lists, tables, strikethrough, and links. Headings get
  `id`s and anchor links automatically.
- **HTML comments (`<!-- ... -->`) are author notes.** They are stripped before rendering and
  before meta-description extraction, so they never reach the page.
- Meta descriptions and read times are derived from the Markdown body automatically; there is no
  `excerpt` field to maintain.
- Read content through the accessors in `src/content/index.ts` (`getProjects`, `getStories`,
  `getProjectBySlug`, `getStoryBySlug`, `getHomepage`) rather than touching the filesystem
  directly, so sorting and typing stay consistent.
- `MarkdownContent` is an async Server Component. It cannot be used inside a Client Component.

## Code Style & Conventions

### Formatting (Prettier)
- Single quotes, no semicolons, trailing commas, 100 char print width

### TypeScript
- Strict mode enabled. Don't use `any` — use proper types or `unknown`.
- Path alias: `@/*` maps to `./src/*`

### Components
- Functional components only. No class components.
- Server Components by default. Add `'use client'` only when needed (hooks, interactivity).
- CSS Modules for all component styling (`.module.css` co-located with component).
- No Tailwind — use CSS custom properties from `styles.css` `:root` block.
- Use `<button>` for interactive elements, never `<div onClick>`.
- Always add `aria-label` to icon-only buttons and links.
- Add `aria-describedby` linking error messages to form inputs.
- Respect `prefers-reduced-motion` in CSS animations.

### CSS Variables (defined in styles.css)
```
--primary-accent: #ff715b      --dark-background: #121f28
--secondary-accent: #922D50    --light-background: #FFEEDB
--dark-accent: #16232c         --light-accent: #83878d
--primary-font: 'Typonine Sans'
--font-mona-sans: 'Mona Sans'
--nav-height: 100px
--tech-tag-height: 120px
--border-radius: 0
```

### CSS Animations
- Use `transform` and `opacity` for animations (GPU-accelerated). Never animate `width`, `height`, `top`, `left`, `right`, `bottom`.
- Add `will-change` on frequently animated elements.
- Always include `@media (prefers-reduced-motion: reduce)` to disable/simplify animations.

### Data Fetching
- No runtime data fetching for content — it's imported from `src/content` at build time.
- Slug pages export `generateStaticParams` and call `notFound()` for unknown slugs.

## Important Patterns

### PageTransition
Wraps only `{children}` inside `<main>`, not Navigation or Footer. This prevents nav/footer from re-animating on page changes.

### QuoteForm
Multi-step form (**4 steps**: About you / Your project / Scope / Review) using React Hook Form,
with `mode: 'onBlur'`. Steps are declared in the `STEPS` array; each lists the fields it validates
before advancing, so adding a step does not touch the navigation logic. `watch` is used only for
the character counter and prompt personalisation; everything else reads `getValues()` to avoid
re-rendering on each keystroke.
- Budget is **optional**. Timeline, project type, and description are required.
- A failed submit renders an inline error and keeps the user on the review step with data intact.
  Never make the submit path fail silently.

### Draft persistence
`useFormDraft` saves the in-progress enquiry to `localStorage` (400ms debounce, 7-day TTL) so a
reload does not lose answers. On return the user is **offered** a restore rather than having
fields silently repopulated. Every storage call is wrapped in try/catch: private browsing and
blocked site data both throw, and the form must keep working when they do. The draft is cleared
only on a successful submit.

### Label
`Label` takes an explicit `href` prop for link values. Do **not** infer linkability from the
label text, and do **not** prepend a scheme unconditionally: `projectURL` frontmatter may hold
either a bare domain or a full URL, and `toAbsoluteUrl` normalises both.

### Email API
`/api/send-email` receives the **raw form fields**, not a rendered email body, and builds the
template server-side with `escapeHtml`. Never send client-composed HTML through it. It also sets
`replyTo` to the enquirer's address, validates required fields, enforces per-field length caps,
and rate limits to 5 requests/minute per IP. It is the only non-static route.

## Accessibility

- **`--primary-accent` (#ff715b) is a light colour: text on it must be `--dark-background`**
  (6.20:1, AA). White on coral is only 2.70:1 and fails. This applies to every filled button,
  including hover states where a coral sweep slides in behind text.
- Form errors use amber (`#ffc857`), not red, because the brand accent is already a warm red and
  a red error state would not read as distinct.
- Every input pairs `aria-invalid` with an `aria-describedby` pointing at either its error
  (`role="alert"`) or its hint.

## SEO

- `src/app/lib/site.ts` is the single source of truth for site name, URL, and social profiles.
- Every route exports `metadata` (or `generateMetadata`) with a unique title, description, and
  canonical. Do not add a route without one.
- Structured data helpers live in `src/app/lib/structured-data.tsx`. `Person` and `WebSite` are
  emitted site-wide from the layout; pages add `BlogPosting`, `CreativeWork`, and `BreadcrumbList`.
- OG images are generated at build time by `opengraph-image.tsx` routes using the shared card in
  `src/app/lib/og.tsx`. Every index and detail route has one.

## Security Notes

- `.env` is in `.gitignore` — never commit secrets
- Security headers configured in `next.config.mjs` (X-Frame-Options, etc.)
- `/admin` and `/api` paths blocked in `robots.ts`
- Dockerfile runs as non-root `nextjs` user

## Gotchas

- `Glob` tool cannot match `[slug]` brackets in file paths — use `find` via Bash instead
- Next.js 16 auto-sets `jsx: "react-jsx"` in tsconfig — don't change it back to `preserve`
- Next.js 16 removed `next lint`; the `lint` script runs `eslint .` against the flat config in
  `eslint.config.mjs`, which imports `eslint-config-next/core-web-vitals` and
  `eslint-config-next/typescript` as subpath exports (the package is CommonJS — a named
  `flatConfig` import does not work).
- `resolveJsonModule` must stay enabled in tsconfig — `homepage.json` is still imported directly.
- `src/content/markdown.ts` uses `node:fs`, so it is server-only. Importing it (directly or via
  `@/app/lib/utils`) into a Client Component breaks the build.
- `remark-parse` must be a direct dependency; relying on it transitively through `remark` fails
  Turbopack module resolution.
- `rehype-autolink-headings` types want `properties.className` as an **array**, and chained
  `.use()` calls lose plugin option types — declare options in typed consts (see `markdown.ts`).
- `/thank-you` is dynamic by design: it reads `searchParams` to personalize the message.
