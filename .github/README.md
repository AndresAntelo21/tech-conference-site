# DevHorizon 2026

A responsive conference website built with React, TypeScript, React Router, Tailwind CSS and Vite for the Frontend Mentor Tech Conference Site challenge.

Browse 20 speakers, explore three days of talks, filter by track and save sessions to a personal schedule. Bookmarks stay in your browser. The site includes keyboard navigation, a speaker dialog and live announcements for schedule updates.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`.

- `npm run lint` checks the source with ESLint.
- `npm run build` type-checks the project and builds the site in `dist/`.
- `npm run preview` serves the production build locally.

## Deployment

Serve the build at the domain root and route direct visits to `/schedule` and `/speakers` to `index.html`. Conference content lives in `public/data.json`.

Design and starter assets provided by [Frontend Mentor](https://www.frontendmentor.io/). Implementation by [AndresAntelo21](https://github.com/AndresAntelo21).
