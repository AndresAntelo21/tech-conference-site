# DevHorizon 2026

A three-day conference planner for the [Frontend Mentor](https://www.frontendmentor.io/) Tech Conference Site challenge. Explore 20 talks, get to know the speakers and build a personal schedule that stays in your browser.

[Live site](https://tech-conference-site-smoky.vercel.app/) · [Schedule](https://tech-conference-site-smoky.vercel.app/schedule) · [Speakers](https://tech-conference-site-smoky.vercel.app/speakers)

![DevHorizon homepage with the featured keynote, four conference tracks and speaker cards](docs/homepage.png)

## Try it

1. Choose a track on the homepage. The schedule opens on Day 01 with that track selected.
2. Add a second track to see talks from either category. Expand a talk to find its description and room.
3. Save a talk, reload the page and select **My Schedule**. The day and track filters still apply.
4. On the Speakers page, open a profile with Enter. Save a session there or press Escape to return to the speaker card.

## Built with

- React 19 and TypeScript for shared speaker profiles, session cards and filters.
- React Router 7 for navigation and shareable filter URLs.
- Tailwind CSS 4 and custom CSS for responsive layouts, typography and interaction states.
- Native HTML dialogs and disclosure controls, with live status messages for changes to the schedule.
- Vite 8 for development and production builds, with Vercel serving the deployed app.

The app reads [conference data](public/data.json) and joins each talk to a speaker and a track by ID. Saved talk IDs live in localStorage and are specific to the current browser. No account or API key is required.

## What I learned

### Choosing where state belongs

I wanted a link to a filtered schedule to work for someone else without sharing my bookmarks. I put the day and tracks in the URL and kept saved talk IDs in browser storage. The same talk can be saved from a profile or the schedule, so both views use the same selection in the shared layout.

### Keeping keyboard focus useful

The trickiest case was removing a saved talk while filtering by **My Schedule**. The button disappeared with its card, leaving focus on the document body. The schedule now moves focus to a neighboring bookmark or back to the filter when the list becomes empty. Testing that sequence with the keyboard caught a problem that the automated accessibility scan missed.

### Testing direct links

Navigation inside the app worked, but refreshing a nested route initially returned a 404 on Vercel. I added explicit rewrites for the two routes and a deployment check that requests them directly. It also checks that the JavaScript bundle and JSON data remain available.

## Run locally

Use Node.js 24 and npm. From the repository root, run `npm ci` followed by `npm run dev`. Open the local URL printed by Vite.

| Command                                           | Purpose                                             |
| ------------------------------------------------- | --------------------------------------------------- |
| `npm run lint`                                    | Run ESLint                                          |
| `npm run build`                                   | Type-check and build the production site in `dist/` |
| `npm run preview`                                 | Preview the production build                        |
| `node tests/deployment.mjs`                       | Check the public deployment over HTTP               |
| `node tests/deployment.mjs http://localhost:4173` | Check a local preview at the specified address      |

## What I would improve next

The mobile Lighthouse audit identified the homepage title as the largest visible element during loading. I would compare WOFF2 fonts and earlier loading of the conference data, then repeat the measurements on the public site. I would also add automated keyboard tests for removing the last bookmark and restoring focus after a dialog closes.

## Credits

Design and starter assets by [Frontend Mentor](https://www.frontendmentor.io/). Implementation by [AndresAntelo21](https://github.com/AndresAntelo21).
