# About Me

An independent, static personal profile exploring engineering, data and intelligence. The site is designed for GitHub Pages at `/about-me/`; the existing [CV](https://cenzwong.github.io/CV/) remains independently hosted.

## Develop

Use Node.js 22 or later: `npm ci`, then `npm run dev`. Run `npm run build` for static HTML generation, TypeScript checking and a production Vite build. Preview it with `npm run preview`. The GitHub Actions workflow deploys `dist` on pushes to `main` once Pages is configured to use GitHub Actions.

## Architecture

`src/data/profile.json` holds the profile, education, career, projects, skills, relationships, writing and interests. `src/data/story.json` holds the chapter order, copy, layouts and visualization identifiers. `scripts/generate.mjs` creates readable HTML from both data files at build time; `index.html` is generated and should not be edited directly.

The native story engine uses IntersectionObserver for chapter activation and requestAnimationFrame to publish normalized progress and direction. It deterministically chooses the intersecting chapter closest to the viewport center. A small registry initializes the D3 timeline and skill graph near their chapters. The graph uses a stopped, precomputed force layout and native buttons for keyboard and touch access. SVG viewBoxes adapt to their containers; ResizeObserver hooks remain available to each visualization. The generated HTML keeps profile details readable if JavaScript or a visualization fails. Reduced motion disables the diagram animation and avoids scroll animation.

## Data sources and limits

Career dates and education are drawn from the public [June 2023 CV text](https://github.com/cenzwong/CV/blob/main/resume.txt). The current Data Engineer role at Toyota Connected Europe and professional links were checked against the public [LinkedIn profile](https://uk.linkedin.com/in/cenzwong). Project descriptions and links were checked against the public [Sourcegrove](https://github.com/cenzwong/Sourcegrove) and [cztrading212](https://github.com/cenzwong/cztrading212) repositories. Article links and titles come from the [Hashnode blog](https://cenz.hashnode.dev/). The current role has no published start date here. The career timeline is explicitly a 2023 snapshot. No benchmark results are shown without verified configurations and data.

D3 is the only direct runtime dependency. No frontend framework, external fonts, image CDNs, analytics, backend or database are required. The reference `w3dding-scrollytelling` informed chapter detection and the separation of story data from presentation; this project remains independent of it.
