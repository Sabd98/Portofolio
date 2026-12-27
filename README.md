# Sabda Avicenna — Portfolio

A personal portfolio site showcasing professional experience, skills, and projects, both company work and personal side projects. Built with Next.js, with light and dark themes and two languages.

> Author: Sabda Avicenna
> Status: Production portfolio, actively maintained

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS 4 with colour tokens |
| UI components | shadcn/ui style components on Radix |
| Animations | Framer Motion, GSAP ScrollTrigger, CSS |
| Languages | i18next (English and Indonesian) |
| Icons | react-icons |
| Font | Instrument Sans (Google Fonts) |
| Package manager | Bun (lockfile committed) |
| Container | Docker (Bun for packages, Node 24 Alpine for build and runtime) |

---

## Features

- **Home page** with hero, about, stats, career, services, skills, work, FAQ, and contact sections
- **Featured Projects** (`/project`): company work with a year filter and a detail dialog
- **Personal Projects** (`/personal`): side projects, 9 per page, with skill filters
- **Contact form** that opens WhatsApp or Gmail (the email app on phones) with the message filled in
- **Light and dark themes** that follow the system on the first visit and are saved after that
- **English and Indonesian**, with the choice saved
- **Scroll animations** that respect the "reduce motion" system setting
- **Loading skeletons and empty states** on the project pages
- **Responsive navigation** with active-section highlighting
- **Downloadable CV** from the hero section

---

## Project Structure

Code follows a feature-driven structure. Imports go one way: `app` → `features` → `common`, and ESLint enforces it.

```
.
├── locales/                   # UI labels: en/*.json and id/*.json
├── public/                    # Images, icons, CV
├── src/
│   ├── app/                   # Routes, layout, navbar, footer, theme, global styles
│   ├── features/              # One folder per section: hero, about, skills, projects, contact, ...
│   └── common/                # Shared by several features
│       ├── ui/                # shadcn components
│       ├── components/        # Shared components
│       ├── data/              # Profile, contact, career, projects, skills
│       ├── i18n/              # Language setup
│       └── hooks/ lib/ types/
├── components.json            # shadcn configuration
├── eslint.config.mjs          # Lint and import rules
├── Dockerfile
├── build.sh                   # Build the image and run it
└── next.config.mjs            # output: "standalone" for Docker
```

---

## Running Locally

### Prerequisites
- Node.js 20.9 or newer (the Docker image uses Node 24)
- Bun
- Docker (optional, only for the container workflow)

### Option 1: Local development

```bash
# Install dependencies
bun install

# Start the dev server
bun run dev          # http://localhost:3000

# Build and run the production version
bun run build
bun run start        # http://localhost:3000

# Check the code
bun run lint
bun run typecheck
```

### Option 2: Docker

```bash
# Build the image and run it on port 3000
./build.sh local

# Build and run in the background with a restart policy, for a server
./build.sh vps

# Or step by step
docker build -t portofolio .
docker run --rm -p 3000:3000 portofolio
```

For the `vps` container:

```bash
docker logs -f portofolio
docker stop portofolio
```

---

## Editing Content

| What | Where |
|---|---|
| Name, hero roles, short description, CV link | `src/common/data/profile.ts` |
| About text and titles | `src/features/about/data/about.ts` |
| Career history (newest first) | `src/common/data/career.ts` |
| Company projects | `src/common/data/featuredProjects.ts`. `isFavorite` puts a project in the home carousel and in the footer. The carousel needs at least three. |
| Personal projects | `src/common/data/personalProjects.ts` |
| Skills | `src/common/data/skills.ts`, icon in `src/features/skills/utils/skillIcons.ts` |
| Services | `src/features/services/data/services.ts` |
| FAQ | `src/features/faq/data/faq.ts` |
| Phone, email, address, social links | `src/common/data/contact.ts` |
| Buttons, headings, and other labels | `locales/en/*.json` and `locales/id/*.json` |
| CV file | `public/myCV.pdf` |

Good to know:
- Labels and texts with `en` and `id` need both languages. TypeScript reports a missing one.
- The numbers on the home page are counted from the data files.
- Images are served as they are. Resize large ones and save them as WebP before adding them to `public/images/`.

---

## Deployment

For Vercel, push to a Git remote and import the repository. No environment variables are needed.

For a custom Docker host, build and push the image to your registry:

```bash
docker build -t your-registry/portofolio:latest .
docker push your-registry/portofolio:latest
```

---

## License

Private project — all rights reserved by Sabda Avicenna.
