# Tasks & Progress

## Current status

The portfolio is an active MVP. The homepage, project index, and project detail routes are implemented and use the shared typed content model.

## Completed

- [x] Initialize the Next.js App Router portfolio project.
- [x] Build the responsive homepage with hero, about, career, skills, projects, goals, and contact sections.
- [x] Add owner identity, profile image, summary content, and contact details.
- [x] Add four featured project case studies with dedicated dynamic routes.
- [x] Add the all-projects index route at `/projects`.
- [x] Add shared sticky navigation and footer links, including social profiles and resume download.
- [x] Centralize portfolio and project content through `data/` and `types/` files.
- [x] Reuse components to create a maintainable portfolio structure.
- [x] Apply the warm neutral visual system and responsive layout.
- [x] Add the EmailJS contact form and Vercel Analytics integration.
- [x] Align the README and project documentation with the current implementation.
- [x] Generate project detail routes from the centralized project records.
- [x] Add footer links for GitHub, LinkedIn, email, and the downloadable resume.

## Planned enhancements

- [ ] Improve metadata with canonical, Open Graph, and social preview configuration.
- [ ] Add richer project media and measurable outcomes in the case studies.
- [ ] Review the contact flow for future privacy-conscious enhancements.
- [ ] Expand the project catalog as new work is added.
- [ ] Run a final presentation-focused polish pass before major portfolio milestones.

## Release checks

Run `npm run lint` and `npm run build` before publishing. Project detail route
generation is driven by `data/projects.ts`; see `docs/architecture.md` for the
current route and rendering model. Planned enhancements are not release
blockers for the current portfolio.
