# Bar Ams Portfolio

Portfolio site built with Wix + Astro + React and styled with Tailwind CSS.

## Stack

- Astro for routing and page composition
- React for page and UI components
- Tailwind CSS for styling
- Wix integrations for local development, build, and project data access

## Project structure

- `src/pages/`
  Astro route entrypoints
- `src/react/pages/`
  React page content for home, about, and projects
- `src/components/`
  Shared UI pieces like header, footer, menu, and project cards
- `src/layouts/`
  Shared Astro layout wrapper
- `src/lib/projects.ts`
  Project data fetching and shaping
- `src/data/portfolio.ts`
  Site metadata, navigation links, and static copy blocks
- `src/styles/global.css`
  Tailwind layers plus shared component classes

## Local development

Install dependencies:

```bash
yarn
```

Start the local dev server:

```bash
yarn dev
```

Build the project:

```bash
yarn build
```

Preview the build:

```bash
yarn preview
```

## Common edits

- Update site metadata and shared links in `src/data/portfolio.ts`
- Adjust page copy and layout in `src/react/pages/`
- Update shared UI in `src/components/`
- Tweak styling tokens and reusable classes in `src/styles/global.css`
- Modify project fetching behavior in `src/lib/projects.ts`

## Notes

- Local secrets belong in `.env.local` and should not be committed
- The repo is set up to use Yarn as the package manager
