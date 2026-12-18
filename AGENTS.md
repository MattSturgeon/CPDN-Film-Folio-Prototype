# AGENTS.md

## What this repository is

A static learning prototype for Creative Process Software Development
Bootcamp Brief 3: Film Folio.

The prototype presents one fictional film and explores a clear visual hierarchy
for its story, essential facts, credits and achievements.

This is an independent learning prototype, not production software for the
live Directors Notes website.

## Brief

The intended visitor is someone reading about a film who wants to understand
its key details, credits and achievements.

The Starting Point is:

- Present one fictional film.
- Include its title, short description, runtime, form and country.
- Include a short credit list.
- Organise the information into a clear visual hierarchy.

Possible Directions include festivals, achievements, expandable sections,
another film, copyable credits or display preferences. Add them only after
the Starting Point works and can be explained.

Do not recreate an interview page, video player or content-management system.

## Layout

```text
README.md
index.html
package.json
vite.config.ts
public/
  images/
src/
  index.tsx
  main.tsx
  App.tsx
  components/ # Reusable react components
  lib/ # Reusable typescript modules
  style/ # CSS
    index.css
```

Keep the prototype small and avoid adding unnecessary top-level folders,
frameworks or build tools.

## How to work

- Work tasks are typically tracked as GitHub [issues](https://github.com/MattSturgeon/CPDN-Film-Folio-Prototype/issues) and listed on a GitHub [Project](https://github.com/users/MattSturgeon/projects/1/views/1)
- Work on one GitHub issue at a time.
- Its **Done when** list is the finish line.
- Start with a short plan and wait for approval before changing files.
- Make one small change at a time and explain it in plain language.
- Do only what the issue asks.
- Prefer clear, explicit React components and CSS over clever shortcuts.
- Say when you are unsure. Do not invent properties, attributes or APIs.
- Explain any assumptions before implementing them.
- Check the result in the browser and report how it was checked.
- Commit only when requested, using a short message that names the issue.

## Content and data

Use the fictional film archive for film details, credit names and artwork.
The current prototype uses **The Quiet Cartographer** as an example.

- Runtime is measured in seconds in the archive. Format it readably, such as
  `11:24`.
- Keep the description and any additional writing in the prototype's own
  words.
- Do not use real film stills, Directors Notes logos, article text, interview
  text or archive records.
- Use placeholder artwork, course-provided fictional artwork or your own
  work.
- Record the source and licence for any third-party material that is used.

Do not add credentials, private information or personal data.

## HTML and CSS

- Use semantic HTML within React components.
- Give the page one <h1> in the root component.
- Use <section> or <article> for meaningful content groups.
- Use heading levels in a logical order.
- Use definition lists for labelled film facts and credits.
- Use alt text for meaningful images.
- Keep CSS focused and readable; use CSS modules or styled components as appropriate.
- Prefer semantic/structural selectors over verbose class names (for example, avoid BEM-style chains like `.film-article__sub-element` when element structure, a semantic element, or a small role hook is clearer). Scope selectors only when the style is context-specific.
- Reuse existing design tokens (`--color-*`, `--space-*`, fonts) instead of ad-hoc values. When a value must be fixed (for example, text over always-dark artwork that should not change with theme), use a purpose-named local CSS variable rather than a raw hex value.
- Name classes and hooks by role or content purpose, not incidental presentation (for example, `titlewrap` or `film-article-header`, not `banner` or `overlay`).
- Preserve the current page structure unless an issue asks for a structural
  change.

## Quality checks

- Every interactive element works with a keyboard.
- Interactive elements have a visible focus style.
- Text is readable and has sufficient contrast.
- The page works on a narrow phone screen without sideways scrolling.
- The layout is clear at desktop and mobile widths.
- Images, labels and links behave as expected.
- Validate or review the final HTML and CSS for obvious syntax problems.
- Compare the result with the issue's **Done when** list.

## Before finishing

- Explain what changed and why.
- Read back the relevant final code before ending.
- Report the checks performed and anything that could not be verified.
- If a simpler approach is available, choose it rather than adding unnecessary
  complexity.
