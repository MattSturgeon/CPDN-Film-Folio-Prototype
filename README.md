# CPDN Film Folio

A prototype exploring how a film's essential details, credits and achievements can be presented clearly alongside its story.

## Context

This is an independent learning prototype developed as part of the Creative Process Software Development bootcamp, in response to Directors Notes' [Brief 3: Film Folio](https://github.com/glowkeeper/creative-process-software-bootcamp-nov26/blob/fdc6746948caf7638984ee8bd30df1804a5c518a/docs/weeks/week-01/project-briefs.md#brief-3-film-folio).

It is not production software for the live [Directors Notes website](https://directorsnotes.com/).

## Opportunity

Important information about a film can be difficult to find when it is buried inside a long interview. Film Folio explores a clear, readable way to bring that information together.

## Intended Visitor

Someone reading about a film who wants to quickly understand its key details, credits and achievements.

## Scope

The initial prototype presents one fictional film as a React single‑page application, including its title, short description, runtime, form, country and a short credit list. The information is organised into a clear visual hierarchy using semantic React components.

## Data and Assets

The prototype uses a vendored snapshot of [course‑provided fictional film archive data and assets](https://github.com/glowkeeper/creative-process-software-bootcamp-nov26/tree/0a0c0abef33f88df656447e219741e8750e67dff/datasets/fictional-film-archive/stage-3-connected-archive). Source, licence and refresh details are recorded in [`src/data/README.md`](src/data/README.md). It does not use real Directors Notes content or assets.

Additional openly licensed assets may be considered if needed.

## Fonts

The prototype uses Montserrat and Open Sans from [Google Fonts](https://fonts.google.com/), both licensed under the SIL Open Font License 1.1.

## Development Setup

1. **Prerequisites** – Node.js (>=22.18) and npm installed.

2. **Install dependencies** – Run `npm install` in the project root.

3. **Start the dev server** – Run `npm run dev`. Vite will start a development server (by default at http://localhost:5173). The app is a React TypeScript SPA.

4. **Build for production** – Run `npm run build`. This validates the archive data, checks types and creates an optimized static bundle in the `dist/` folder.

5. **Preview the production build** – Run `npm run preview` to serve the `dist/` folder locally.

## Status

Initial planning and project setup.

## Before finishing

- Explain what changed and why.
- Read back the relevant final code before ending.
- Report the checks performed and anything that could not be verified.
- If a simpler approach is available, choose it rather than adding unnecessary complexity.