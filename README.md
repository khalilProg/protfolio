# Mohamed Khalil Boujemaa · Portfolio

A Next.js App Router portfolio for software engineering, full-stack development, Linux, cloud, and DevOps.

## Run locally

Use Node.js 20.9 or newer and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run the following checks before deployment.

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Layout and components

- `app/layout.tsx` sets shared fonts, metadata, and the theme provider. `PageLayout` provides the navigation, skip link, main landmark, and footer across routes.
- `app/page.tsx` assembles homepage sections. `SectionContainer` and `SectionHeading` set a shared width, anchor behavior, spacing, and heading hierarchy.
- `components/projects` contains the project preview and the full project layout used by `app/projects/[slug]/page.tsx`.
- `components/sections/experience-timeline.tsx` shares timeline presentation between education and professional experience. Buttons, skill labels, and social links have their own focused components.

## Manage content

Edit `lib/data.ts` for the profile, about copy, skills, education, projects, and experience.

1. **Add a project.** Add an entry to `projects` with a unique `id` and a stable, URL-safe `slug`. Add the title and include a subtitle, description, category, and technologies when available. Put images under `public/projects` and give each image meaningful alt text. The first image is the homepage preview. Supply a detailed description, features, GitHub URL, demo URL, and date when available. A date can use `YYYY` or `YYYY-MM`. Set `featured: true` to give the project a full-width preview. Featured projects come first. Within each group, array order controls display. The next build creates the detail page at `/projects/<slug>` and includes it in the sitemap.
2. **Add experience.** Add an entry to `experiences` with a unique ID, organization, position, and start date. Add a description when available. Add the end date, location, responsibilities, achievements, and technologies when available. Use `YYYY-MM-DD` dates for exact days or `YYYY-MM` for month-only dates. Omit `endDate` for a current role. The section and its navigation link appear after the first entry. Entries sort by start date, newest first.

## Theme

In `app/tokens.css`, edit the palette values and their light and dark semantic mappings. Shared layout and component dimensions live in the same file. See [DESIGN.md](DESIGN.md) for the visual rules. `app/globals.css` maps semantic tokens to Tailwind utilities and defines focus and motion defaults. The Bricolage Grotesque, Instrument Sans, and Geist Mono Latin variable fonts and their OFL licenses are in `app/fonts`.

## Rendering and loading

The homepage, project routes, sitemap, and robots file are generated at build time from local TypeScript data. Rebuild and deploy to publish content updates. There are no API reads, runtime data caches, or revalidation intervals to manage. The navigation, theme controls, and contact form handle client interactions. The form opens a prefilled draft in the visitor’s email app. Production deployments on Vercel retain the existing Analytics integration.

The first project detail image is preloaded. The portrait and project previews lazy-load with responsive sizes through Next.js image optimization. Fonts are served locally, and Geist Mono loads without preloading. Static page content renders immediately, with no separate loading skeleton for local data.
