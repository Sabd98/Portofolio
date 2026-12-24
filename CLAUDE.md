# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Dev server on http://localhost:3000
npm run build      # Production build, also type-checks
npm run start      # Serve the production build on port 3000
npm run lint       # ESLint, including the import rules between layers
npm run typecheck  # Generate route types, then tsc --noEmit
```

The committed lockfile is `bun.lock`. Add or remove packages with `bun add` and `bun remove`, because the Docker build runs `bun install --frozen-lockfile`.

There is no test runner. Check changes with lint, typecheck, build, and the browser.

### Docker

```bash
./build.sh         # Build the image and run it on port 3000 (same as ./build.sh local)
./build.sh vps     # Build and run detached with a restart policy
```

The `Dockerfile` has three stages: `oven/bun:1-alpine` installs packages, `node:24-alpine` builds, and `node:24-alpine` runs. `output: "standalone"` in `next.config.mjs` keeps the final image to the standalone server, static files, and `public/`.

## Stack

- **Next.js 16** (App Router) and **React 19**, TypeScript in strict mode
- **Tailwind CSS 4**, configured in `src/app/globals.css`. There is no `tailwind.config` file.
- **shadcn/ui** style components in `src/common/ui` (Radix through the `radix-ui` package, `cva`, `cn()`)
- **Framer Motion**, **GSAP** with ScrollTrigger, and CSS for animation
- **i18next** and **react-i18next** for English and Indonesian
- **react-icons**: Feather (`fi`) for interface icons, Font Awesome (`fa`) first for brand and skill logos
- **Instrument Sans** through `next/font`, weights 400 and 600 only, upright and italic

MUI, Emotion, and Iconify were removed. ESLint blocks importing them.

## Architecture

Feature-Driven Architecture. Imports go one way: `app` → `features` → `common`.

```
locales/{en,id}/       # UI labels, one JSON file per namespace
src/
  app/                 # Routes, layout, globals.css
    _components/       # Navbar, footer, scroll progress, theme and language toggles
    _hooks/            # Scroll-spy and history scrolling
    _providers/        # AppProviders, ThemeContext
  features/<name>/     # One folder per page section or page
    index.ts           # The only entry point for app/
    components/ hooks/ utils/ data/ types/   # Only the folders a feature needs
  common/              # Used by app/ or by two or more features
    ui/                # shadcn components
    components/        # Container, SectionHeader, PageHeader, MediaCard, SmartImage, FilterPills, ...
    data/              # Profile, contact, career, projects, skills
    i18n/              # i18next setup, I18nProvider, useLocale
    hooks/ lib/ types/
```

Rules enforced by `eslint.config.mjs`:
- `common/` never imports from `features/` or `app/`.
- Features never import each other. Move shared code to `common/`, and use relative paths inside a feature.
- `app/` imports a feature only through its `index.ts`.

Path aliases: `@/*` → `src/*`, `@locales/*` → `locales/*`.

### Routes
- `/`: Hero, About (intro, stats, career), Services, Skills, Work (carousel of the projects marked `isFavorite`, at least three), FAQ, Quote, Contact
- `/project`: company projects with a year filter and a detail dialog
- `/personal`: personal projects with skill filters, 9 per page
- Both project routes have a `loading.tsx` that renders `ProjectGridSkeleton`.
- `/project`, `/personal`, and the 404 page share `PageHeader`.

Route files only set metadata and compose features.

## Content and languages

- **Labels** live in `locales/<language>/<namespace>.json`. A key that exists in only one language is a type error (`src/common/i18n/config.ts`). A new namespace must be registered in that file.
- **Bilingual content** in data files uses `Localized` (`{ en, id }`).
- Read both through `useLocale()`: `t("home:stats.company")` for labels, `pick(value)` for content.
- The server always renders English. `I18nProvider` applies the saved language after mount, so do not read the language from storage during render.
- `techstacks` is a string, `"Techstacks:Name1,Name2"`, parsed by `parseTechstacks` in `src/common/lib/techstack.ts`.
- `timelineInfo` in `career.ts` is sorted newest first. Its first entry is also the current role in the hero.
- Home page stats are counted from the data files, never typed by hand.
- A new skill in `skills.ts` also needs an entry in `skillIcons.ts`; TypeScript reports it when missing.

## State

- React Context is for state shared across the tree: the theme (`ThemeContext`) and the language (i18next's provider).
- Everything else stays local or in a feature hook, such as `usePersonalProjects` and `useContactForm`.
- Read and write `localStorage` through `src/common/lib/storage.ts`, which survives blocked storage.
- The theme is the `dark` class on `<html>`. An inline script in `src/app/layout.tsx` sets it before first paint, and a first visit follows the system setting.

## Contact form

There is no backend. The form opens WhatsApp (`wa.me`) or email with the message filled in. Email means Gmail in a new tab on computers and the visitor's email app (`mailto:`) on phones and tablets, where Gmail links drop the message. The visitor sends it from there, so the site cannot know whether it was sent. Do not add text that claims delivery. The form stays as it is after sending, and shows a message only when the tab was blocked or the visitor is offline. The phone number, email address, and social links are in `src/common/data/contact.ts`. The draft is kept in `sessionStorage`.

## Styling

- Use the shadcn tokens (`bg-background`, `bg-card`, `text-muted-foreground`, `border`, ...). No hex values in components. The exception is the logo colours in `skillIcons.ts`.
- `brand` (tan) is a fill and pairs with `brand-foreground`. For tan text use `brand-ink`, which stays readable in both themes.
- `band` fills full-width sections and panels, `rule` draws lines on them, `shade` ends the header gradients, `ghost` colours the oversized decorative text.
- Text sizes: `text-display`, `text-h1`, `text-figure`, `text-h2`, `text-role`, `text-quote`, `text-h3`, `text-title`, `text-lead`, `text-base`, `text-compact`, `text-sm`, `text-xs`. Each one carries its own line height, and the headings their letter spacing. A new custom size must also be listed in `src/common/lib/utils.ts`, otherwise `cn()` drops it.
- Shapes: panels `rounded-panel`, cards `rounded-card`, fields `rounded-field`, standalone buttons and links `rounded-full`.
- `globals.css` holds tokens, base styles, and reusable utilities only. Component styles stay in Tailwind classes.
- The desktop layout starts at `lg` (1024px). The links in the navbar need `xl` (1280px); below that they are in the menu.
- The header is transparent over the top of a page and becomes a slim bar after scrolling. `scroll-padding-top` in `globals.css` must match the height of that bar.
- White text on a screenshot goes through `MediaCard`, which blurs and darkens the image behind it. The dark part follows the height of the caption; `--fade` sets the length of the fade above it.
- `Accordion` with `initialRow` starts with that row open on desktop and closed on phones.
- The `large-text:` variant targets phones with an enlarged browser font.

## Animation

| Tool | Used for |
|---|---|
| GSAP ScrollTrigger | Motion tied to the scroll position: hero portrait, quote |
| Framer Motion | Reveals, scroll progress bar, filter changes, form errors |
| CSS / Tailwind | Hover, focus, dialog, menu, accordion, typewriter caret, moving `GhostText` |

- Import GSAP from `src/common/lib/gsap.ts`, which registers the plugins.
- Every animation needs a reduced-motion version. `MotionConfig`, `globals.css`, and `Reveal` cover most cases; GSAP code must handle it itself.
- `TypewriterText` rotates the hero roles and the About titles. With reduced motion it shows only the first text.

## Images

- Content images go through `SmartImage` (skeleton while loading, fallback when missing).
- `images.unoptimized` is on by choice, so Next.js does not shrink anything. Resize and convert large images to WebP before adding them to `public/images/`.
- Preload only the main image of the first screen. Card grids use `rowLoading()`.

## Common tasks

- **Add a home section:** create `src/features/<name>/` with an `index.ts`, give the section an `id`, add that id to `HOME_IDS` in `src/app/_components/navLinks.ts`, and place it in `src/app/page.tsx`.
- **Add a nav link:** add it to `navLinks` and its key to the `NavLink` type in the same file, and its label to `nav` in both `common.json` files.
- **Add a shadcn component:** `components.json` already points to `src/common/ui`. Match the existing tokens and radii afterwards.
- **Filterable lists:** render `EmptyState` when a filter matches nothing.
