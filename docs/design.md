# UI/UX Design

## Design intent

The portfolio presents Harnish Prajapati's software background and work in a clear, professional format. The interface prioritizes readable content, direct navigation, and project evidence over decorative effects.

## Current visual system

- Warm off-white page background with charcoal headings and muted gray body text
- Rust-colored accent for links, labels, buttons, and focus indicators
- Thin warm-gray borders and restrained surface treatments
- Geist Sans for primary text and Geist Mono available for monospace text
- Large, tightly tracked headings with uppercase section labels
- Responsive grid layouts, generous spacing, and minimal ornamentation

## Page composition

The homepage is arranged in the following order:

1. Sticky header with brand and section navigation
2. Hero section with introduction, project/career links, summary stats, and profile image
3. About section
4. Career development cards
5. Skills grouped by category
6. Featured project cards
7. Career goals and focus areas
8. Contact form and footer

The homepage shows the first three records from `data/projects.ts`. The all-projects page shows the full catalog, with a back link, heading, project count, and project cards that include preview imagery when available.

Project detail pages follow a focused content flow: back link, category and date, title, optional preview, overview, highlights, technologies, optional live-site and repository links, career connection, and a link to all projects.

## Typography

Geist Sans is used for the interface, with a clear hierarchy between large headings, section labels, and body copy. The layout uses generous line-height and spacing to keep longer project descriptions readable.

## Interaction and accessibility

- Header and footer controls scroll to the homepage sections.
- The header remains sticky; the section navigation is hidden below the small-screen breakpoint.
- Project cards use native links and provide hover feedback.
- Contact fields have visible labels, required-field and length constraints, and polite inline submission status; the send button is disabled while sending.
- The profile image has descriptive alternative text; icon-only social and contact links have accessible labels.
- Keyboard focus indicators are provided for navigation controls.
- External social, live-project, and repository links open in a new tab where appropriate.
- Layouts adapt across screen sizes, with responsive image and content grids.

## Brand personality

Practical, curious, and career-focused. Content should emphasize concrete skills, project work, and learning goals without inflated claims.
