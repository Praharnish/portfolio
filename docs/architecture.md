# Architecture

## Project type

This repository is a personal portfolio built with the Next.js App Router. It is a content-focused application with no database, authentication system, or custom backend. Portfolio content is stored in typed TypeScript modules and project detail routes are generated from that data.

## Technical stack

- Next.js `16.4.6` (App Router)
- React `19.2.8`
- TypeScript
- Tailwind CSS `4`
- ESLint `9`
- `@emailjs/browser` for contact-form submissions
- `@vercel/analytics` for analytics

## Repository structure

```text
portfolio/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── projects/
│       ├── page.tsx
│       └── [slug]/
│           └── page.tsx
├── components/
│   ├── about.tsx
│   ├── career.tsx
│   ├── contact.tsx
│   ├── goals.tsx
│   ├── hero.tsx
│   ├── footer.tsx
│   ├── navbar.tsx
│   ├── projects.tsx
│   └── skills.tsx
├── data/
│   ├── career.ts
│   ├── navigation.ts
│   ├── portfolio.ts
│   ├── projects.ts
│   └── skills.ts
├── types/
│   ├── career.ts
│   ├── navigation.ts
│   ├── portfolio.ts
│   ├── projects.ts
│   └── skills.ts
├── public/
│   ├── profile.jpg
│   ├── resume.pdf
│   ├── icons/
│   └── projects/
├── docs/
├── README.md
├── package.json
├── package-lock.json
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── eslint.config.mjs
└── next-env.d.ts
```

## Application architecture

- `app/layout.tsx` sets the document metadata and language, loads Geist fonts, and mounts Vercel Analytics.
- `app/page.tsx` composes the homepage sections in display order.
- `app/projects/page.tsx` renders the full project catalog.
- `app/projects/[slug]/page.tsx` looks up project records by slug and renders the detail page or an in-page not-found message.
- `components/` contains the homepage sections, navigation, contact form, and footer.
- `data/` contains the portfolio copy, career-development content, skills, navigation links, and project records.
- `types/` defines the TypeScript shapes for the shared content.
- `public/` contains the profile image, resume, social icons, and available project previews.
- `app/globals.css` defines the warm neutral color tokens and global styles; Tailwind CSS utilities provide most component styling.

## Routing and rendering

- `/` renders the main portfolio homepage.
- `/projects` renders every record in `data/projects.ts`.
- `/projects/[slug]` renders a detail page for each project slug.
- `generateStaticParams` derives the project detail routes from `data/projects.ts`, so adding a project record adds a generated route.
- An unknown slug renders a project-specific not-found message and a link back to the project list.
- The pages are server-rendered/static-generated; the navbar, skills display, contact form, and footer use client-side behavior where needed.
- The contact form submits directly to EmailJS using the three `NEXT_PUBLIC_EMAILJS_*` variables; there is no application API route.
- Vercel Analytics is included by the root layout.

## Content architecture

Content is kept separate from page presentation:

- `data/portfolio.ts` contains hero, about, goals, and contact content.
- `data/career.ts` contains career-development cards, including education and professional background.
- `data/skills.ts` contains technology categories and skills.
- `data/projects.ts` contains project summaries, detailed descriptions, links, technologies, and highlights.
- `data/navigation.ts` provides the section links shared by the navbar and footer.
- Matching models in `types/` keep the content structures explicit.
- Project previews are optional. A project without an image displays its category in a neutral placeholder.

Update the data modules for copy or project changes; update components and routes when presentation or behavior changes.

## Styling approach

Tailwind CSS utility classes provide the component layout and styling. Global styles define a warm off-white background, charcoal text, muted neutral text, rust accent, subtle separators, and smooth scrolling. Geist Sans and Geist Mono are loaded through `next/font/google` in the root layout.

## Extension points

- Add project records to `data/projects.ts`; the project index and generated detail routes consume the shared list.
- Update `data/portfolio.ts`, `data/career.ts`, or `data/skills.ts` when corresponding copy changes.
- Add or change homepage sections by updating `app/page.tsx` and the relevant component.
- Introduce a CMS or backend only if the portfolio needs remote or frequently edited content.
