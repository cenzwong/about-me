
# Project Handoff — About Me

## 1. Project Overview

**Repository:** `cenzwong/about-me`

**Target deployment:** `https://cenzwong.github.io/about-me/`

**Reference implementation:** https://github.com/cenzwong/w3dding-scrollytelling

Build a modern, interactive, data-driven personal profile website using scrollytelling and narrative visualization.

The website should communicate my professional journey, technical capabilities, projects, research interests and engineering philosophy through interactive visualizations rather than simply presenting a traditional CV.

The website itself should serve as a demonstration of my engineering capabilities.

### Backward Compatibility

This must be a new, independent repository.

Do not replace, restructure or migrate the existing personal website. In particular, preserve the existing `/CV` URL, which is already referenced by numerous external websites, job applications and professional profiles.

The new website should provide a link to the existing CV download rather than duplicate or relocate it.

Do not modify either the existing personal website repository or the wedding scrollytelling repository.

---

## 2. Engineering Philosophy

**Native Web First. D3 for Visualization. AI for Implementation.**

With AI-assisted software development, reducing implementation effort is no longer sufficient justification for introducing additional third-party dependencies.

Prioritize:

- Native browser capabilities.
- Minimal runtime dependencies.
- Long-term maintainability.
- Transparent implementation.
- Data-driven architecture.
- Reusable visualization primitives.
- Static deployment.
- Zero recurring infrastructure costs.

Prefer implementing straightforward functionality directly rather than introducing another dependency.

Use established libraries when they provide meaningful algorithmic or mathematical value.

D3.js is the primary example of such a library.

Do not sacrifice accessibility, correctness or browser compatibility simply to eliminate dependencies.

---

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Document structure | HTML5 |
| Layout and styling | Native CSS |
| Application logic | TypeScript |
| Visualization | D3.js |
| Animation | CSS / Web Animations API / D3 |
| Scroll detection | IntersectionObserver |
| Scroll progress | Native JavaScript |
| Responsive visualization | ResizeObserver |
| Data storage | JSON / CSV |
| Build tooling | Vite, if required |
| Version control | Git |
| CI/CD | GitHub Actions |
| Hosting | GitHub Pages |

### Dependency Constraints

D3.js should be the only intentional direct runtime library dependency for the initial implementation.

Build-time and development dependencies such as TypeScript and Vite are acceptable.

Avoid introducing:

- React
- Next.js
- Vue
- Svelte
- Astro
- Scrollama
- GSAP
- Framer Motion
- Tailwind CSS
- Bootstrap
- React Flow
- Additional charting libraries
- State management frameworks

Additional runtime dependencies should require explicit technical justification.

Do not introduce third-party analytics, remote fonts or CDN dependencies by default.

Bundle the required D3 modules during the build process.

---

## 4. Reference Implementation

Review the existing `w3dding-scrollytelling` repository before implementation.

Relevant files:

- `app/page.tsx`
- `src/components/Hero.tsx`
- `src/components/StoryChapter.tsx`
- `src/data/story.ts`
- `app/globals.css`
- `.github/workflows/deploy.yml`

The existing project demonstrates:

- IntersectionObserver-based chapter detection.
- Data-driven chapter generation.
- Fixed background layers.
- Background crossfade transitions.
- Scroll-driven zoom effects.
- Chapter-based text transitions.
- Separation of story content and presentation.
- GitHub Pages static deployment.

Reuse these architectural concepts, but do not copy the Next.js or React implementation directly.

The new implementation should be independent of UI frameworks.

---

## 5. Application Architecture

Separate the website into four logical layers:

### Data Layer

Contains personal information, professional experience, skills, projects, articles, experiments and relationships.

The data layer is the source of truth.

### Story Engine

Responsible for:

- Chapter registration.
- Chapter activation and deactivation.
- Scroll position tracking.
- Normalized scroll progress.
- State transitions.
- Forward and backward scrolling.
- Visualization lifecycle management.

The story engine should be implemented using native TypeScript and browser APIs.

It should not contain personal profile content or specific visualization logic.

### Visualization Layer

Responsible for rendering data through D3.js.

Each visualization should be independently reusable and configurable.

### Presentation Layer

Responsible for:

- HTML document structure.
- Typography.
- Responsive layout.
- Navigation.
- Accessibility.
- Visual composition.
- Chapter presentation.

The application should maintain a clear separation between data, logic, visualization and presentation.

---

## 6. Scrollytelling Engine

Support two complementary storytelling modes.

### Discrete Scrollytelling

A chapter becomes active when it enters a defined viewport region.

Use IntersectionObserver to detect chapter changes.

Typical applications:

- Changing background images.
- Highlighting career milestones.
- Switching visualization states.
- Revealing chapter content.
- Updating the active navigation indicator.

Ensure chapter selection is deterministic when multiple sections intersect the activation region.

### Continuous Scrollytelling

Each active chapter exposes normalized scroll progress between 0 and 1.

Visualizations can consume this value to continuously update their state.

Examples:

- Moving nodes between layouts.
- Drawing a timeline progressively.
- Animating geographic journeys.
- Transforming a network into a chart.
- Revealing architectural relationships.

The visualization state should be a function of the underlying data and scroll progress.

Scrolling backwards should reverse the corresponding visual state naturally.

Use requestAnimationFrame to coordinate continuous visual updates. Avoid unnecessary DOM updates on every raw scroll event.

Do not implement scroll hijacking.

---

## 7. Visualization Interface

Define a consistent lifecycle contract for reusable visualizations.

A possible interface:

```typescript
interface StoryVisualization<TData, TConfig = unknown> {
  mount(
    container: HTMLElement,
    data: TData,
    config?: TConfig
  ): void;

  update(context: StoryContext): void;

  resize(width: number, height: number): void;

  destroy(): void;
}

interface StoryContext {
  chapterId: string;
  progress: number;
  direction: "forward" | "backward" | "none";
  isActive: boolean;
  reducedMotion: boolean;
}
```

This is a proposed contract rather than a fixed implementation requirement.

Each visualization should:

- Own its rendering container.
- Accept structured data.
- Support resizing.
- Support scroll-driven updates where applicable.
- Clean up event listeners, simulations and observers.
- Avoid unnecessary coupling with other visualizations.

Introduce a lightweight visualization registry that maps visualization identifiers to their implementations.

Avoid building a complex plugin framework.

---

## 8. Data Model

The personal profile should be represented as structured data rather than hardcoded HTML.

Suggested datasets:

| Dataset | Purpose |
|---|---|
| `profile.json` | Personal information |
| `career.json` | Professional experience |
| `education.json` | Educational background |
| `skills.json` | Technical capabilities |
| `projects.json` | Personal and professional projects |
| `relationships.json` | Relationships between entities |
| `articles.json` | Published articles |
| `experiments.json` | Research and technical experiments |
| `story.json` | Narrative configuration |

Use stable entity identifiers so that datasets can reference each other.

For example, a project can reference multiple skills, while a career entry can reference projects and technical capabilities.

This enables the same data to be presented as a timeline, knowledge graph, project explorer or conventional professional profile.

Do not introduce a database or graph database for the initial implementation.

Do not invent professional achievements, performance metrics or employment information. Use verified source material and clearly identify placeholders.

---

## 9. Story Configuration

The narrative should be configurable independently of the visualization implementations.

Example:

```json
{
  "id": "career-journey",
  "title": "My Engineering Journey",
  "layout": "sticky",
  "visualization": {
    "type": "career-timeline",
    "dataSource": "career"
  },
  "steps": [
    {
      "id": "engineering",
      "title": "Where it started",
      "description": "My introduction to engineering.",
      "state": {
        "highlight": "engineering"
      }
    },
    {
      "id": "data-engineering",
      "title": "From engineering to data",
      "description": "Building distributed data systems.",
      "state": {
        "highlight": "data-engineering"
      }
    }
  ]
}
```

Support a small set of reusable chapter layouts:

- Fullscreen
- Sticky visualization
- Split-screen
- Inline visualization
- Text-only

Chapter configuration should remain declarative.

Avoid embedding arbitrary executable JavaScript inside JSON configuration.

---

## 10. Website Narrative

The website should feel like an interactive editorial experience, rather than a generic developer portfolio or analytics dashboard.

### Chapter 1 — Introduction

Introduce who I am, what I do and what I am interested in.

Suggested narrative:

**From Engineering to Data to Intelligence.**

Include immediate access to:

- Download CV
- GitHub
- LinkedIn
- Blog

Visitors should not need to complete the storytelling experience to access essential professional information.

### Chapter 2 — My Journey

Present professional experience through an interactive chronological timeline.

Highlight the evolution from traditional engineering to data engineering and AI systems.

Use D3 time scales and scroll-driven highlighting.

### Chapter 3 — Connected Skills

Present technical capabilities as a connected ecosystem rather than a collection of technology logos.

Potential categories:

- Data Engineering
- Distributed Systems
- Cloud Infrastructure
- Software Engineering
- Artificial Intelligence
- Edge AI
- Developer Tooling

Use D3 force-directed graphs to explore relationships between skills, projects and professional experience.

Do not use arbitrary skill proficiency percentages.

### Chapter 4 — What I Build

Present selected projects through their engineering problems, architectural decisions and outcomes.

Where appropriate, include interactive architecture diagrams.

Focus on:

- What problem was being solved?
- Why was the architecture chosen?
- What technologies were involved?
- What was learned?

### Chapter 5 — The Laboratory

Showcase personal research and technical experiments.

Potential subjects:

- Local LLM inference.
- Snapdragon NPU performance.
- Apple MLX.
- CPU, GPU and NPU benchmarking.
- AI agent systems.
- Distributed data processing.
- Malleable Software.

Visualizations should use actual experiment data where available.

Display relevant hardware, model, runtime and benchmark configurations alongside performance results.

### Chapter 6 — How I Think

Present engineering principles, technical interests and selected articles.

Connect related articles, skills and projects using their underlying data relationships.

### Chapter 7 — What's Next

Present current areas of exploration and future research interests.

Finish with professional contact information and links.

These chapters are proposed content directions. Their implementation should remain flexible and should be refined using available personal data.

---

## 11. Visualization Components

Potential reusable components include:

| Component | D3 capability |
|---|---|
| Career timeline | d3-scale |
| Knowledge graph | d3-force |
| Geographic journey | d3-geo |
| Bar chart | d3-scale / d3-axis |
| Line chart | d3-shape |
| Skill evolution | d3-stack |
| Project treemap | d3-hierarchy |
| Interactive zoom | d3-zoom |
| Interactive dragging | d3-drag |
| Layout transitions | d3-interpolate |
| Color scales | d3-scale-chromatic |

Do not implement every visualization upfront.

Start with the components necessary for the initial narrative and introduce additional components when there is meaningful data to visualize.

Prefer visualizations that communicate evidence rather than decorative charts.

---

## 12. Visual Design

The design should combine:

- Apple-style visual storytelling.
- Editorial typography.
- The Pudding-style narrative visualization.
- Minimalist professional presentation.
- Interactive technical exploration.

Use these as design references, not software dependencies.

Design principles:

- Strong typographic hierarchy.
- Generous whitespace.
- Restrained color palette.
- Smooth but purposeful transitions.
- Consistent visual language.
- High-quality desktop and mobile experiences.
- Visualizations that support the narrative.

Avoid generic portfolio templates, excessive glassmorphism, unnecessary gradients and animations that exist purely for decoration.

The overall impression should be that of an engineer communicating complex information clearly.

---

## 13. Project Structure

```text
about-me/
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── AGENTS.md
│
├── public/
│   ├── data/
│   │   ├── profile.json
│   │   ├── career.json
│   │   ├── education.json
│   │   ├── skills.json
│   │   ├── projects.json
│   │   ├── relationships.json
│   │   ├── articles.json
│   │   ├── experiments.json
│   │   └── story.json
│   │
│   └── assets/
│       ├── images/
│       └── icons/
│
├── src/
│   ├── main.ts
│   │
│   ├── engine/
│   │   ├── scroll.ts
│   │   ├── progress.ts
│   │   ├── state.ts
│   │   ├── story.ts
│   │   └── registry.ts
│   │
│   ├── visualizations/
│   │   ├── types.ts
│   │   ├── timeline.ts
│   │   ├── force-graph.ts
│   │   └── bar-chart.ts
│   │
│   ├── components/
│   │   ├── hero.ts
│   │   ├── chapter.ts
│   │   ├── navigation.ts
│   │   └── footer.ts
│   │
│   └── styles/
│       ├── tokens.css
│       ├── base.css
│       ├── typography.css
│       ├── layout.css
│       ├── story.css
│       └── animation.css
│
└── .github/
    └── workflows/
        └── deploy.yml
```

Treat this structure as a starting point.

Keep the actual implementation proportional to the project's complexity.

Avoid unnecessary abstraction, premature generalization and empty modules.

---

## 14. Performance Requirements

The website should remain lightweight despite its interactive nature.

- Lazy-initialize expensive visualizations.
- Stop force simulations when they are no longer required.
- Avoid loading all high-resolution images upfront.
- Avoid unnecessary DOM reconstruction.
- Use SVG for small and medium-sized visualizations.
- Consider Canvas only when dataset size justifies it.
- Bundle only required D3 modules where practical.
- Clean up observers and event listeners.
- Avoid layout thrashing.
- Ensure smooth scrolling on mobile devices.
- Minimize external network requests.

Performance should be measured rather than assumed.

---

## 15. Accessibility and Progressive Enhancement

The narrative must remain understandable without animation.

Support:

- `prefers-reduced-motion`.
- Keyboard navigation.
- Semantic HTML.
- Accessible visualization descriptions.
- Sufficient color contrast.
- Screen-reader-friendly content.
- Responsive layouts.
- Touch interactions.

Essential professional information should be available as readable HTML.

Where practical, generate essential narrative content at build time from the structured data, rather than requiring JavaScript to render everything.

Interactive visualizations should enhance the content rather than become the only means of accessing it.

Provide a static fallback when visualization initialization fails.

---

## 16. Deployment

Deploy the website through GitHub Actions to GitHub Pages.

Expected workflow:

```text
Push to main
    ↓
Install locked dependencies
    ↓
Type check
    ↓
Build static assets
    ↓
Upload GitHub Pages artifact
    ↓
Deploy
```

Configure Vite for the GitHub Pages project base path:

```typescript
export default defineConfig({
  base: "/about-me/"
});
```

Ensure all assets and data files resolve correctly under this base path.

The existing CV should be linked using its verified canonical URL, independent of the new repository's base path.

Do not deploy this project to the root of `cenzwong.github.io`.

No backend, authentication service, cloud database or paid infrastructure should be required.

---

## 17. Implementation Roadmap

### Phase 1 — Foundation

- Initialize the new repository.
- Configure TypeScript, D3 and Vite.
- Configure GitHub Pages deployment.
- Establish design tokens and responsive layouts.
- Define the initial personal data model.
- Implement chapter configuration.

### Phase 2 — Scrollytelling Engine

- Implement chapter detection.
- Implement normalized scroll progress.
- Support forward and backward scrolling.
- Implement sticky visualization layouts.
- Implement visualization lifecycle management.
- Implement reduced-motion support.

### Phase 3 — Minimum Viable Profile

- Introduction.
- Career timeline.
- Connected skills graph.
- Selected projects.
- Existing CV download link.
- Professional contact links.

### Phase 4 — Narrative Visualization

- Introduce continuous visualization transitions.
- Add benchmark visualizations.
- Add project architecture diagrams.
- Connect related projects, skills and articles.

### Phase 5 — Refinement

- Mobile usability.
- Accessibility testing.
- Performance profiling.
- Cross-browser testing.
- Documentation.
- Dependency review.

Do not attempt to build a general-purpose storytelling platform before validating the personal profile use case.

---

## 18. Acceptance Criteria

The initial release is complete when:

- [ ] The website is deployed independently at `/about-me/`.
- [ ] The existing personal website remains unchanged.
- [ ] The existing `/CV` download URL remains unchanged.
- [ ] The new website links to the existing CV.
- [ ] D3.js is the only intentional direct runtime library dependency.
- [ ] No frontend framework is required.
- [ ] Personal content is stored separately from visualization logic.
- [ ] Discrete scrollytelling works correctly.
- [ ] Continuous scroll progress is available to visualizations.
- [ ] At least one career timeline is implemented.
- [ ] At least one interactive skills graph is implemented.
- [ ] Mobile and desktop layouts work correctly.
- [ ] Reduced-motion preferences are respected.
- [ ] Essential professional content remains accessible without animation.
- [ ] GitHub Pages deployment works automatically.
- [ ] No recurring infrastructure cost is introduced.
- [ ] Architecture and local development instructions are documented.

---

## 19. Long-Term Direction

Although the initial deliverable is a personal profile website, the underlying implementation should explore a broader architectural concept:

**Data Storytelling as a Presentation Layer.**

A narrative is a declarative composition of:

- Data
- Visualizations
- Layouts
- States
- Interactions
- Transitions

Scroll position is simply one possible input that drives the presentation state.

The same data and visualization components could eventually support other presentation modes:

- Interactive articles.
- Technical reports.
- Research publications.
- Personal knowledge explorers.
- Wedding storytelling.
- Presentation slides.
- Malleable Software applications.

However, these are future opportunities, not initial implementation requirements.

Build the personal profile first. Extract reusable abstractions only when their value becomes evident through actual implementation.

## Final Principle

Build a personal website that demonstrates engineering through its architecture, storytelling and implementation — not just through a list of technologies.

Keep it simple, data-driven, dependency-light and independently deployable.

## Design and Architecture References

This is a greenfield project. Do not inherit or depend on any existing scrollytelling repository.

Study the following websites for design inspiration:

- Flourish: https://flourish.studio/examples/
- The Pudding: https://pudding.cool/
- D3 Gallery: https://observablehq.com/@d3/gallery
- Apple: https://www.apple.com/

These are design and implementation references, not application dependencies.

In particular, adopt Flourish's concept of reusable, configurable visualization templates. Implement a lightweight visualization registry using D3.js and native TypeScript.

Each visualization should support structured data, declarative configuration, responsive rendering, interactive states and optional scroll-driven transitions.

Do not embed Flourish visualizations, use its SDK, or introduce dependencies on its hosted services.

All visualizations, application logic and data must remain within the `about-me` repository and be independently deployable through GitHub Pages.

D3.js should remain the only intentional direct runtime library dependency.

The existing personal website and `/CV` endpoint must remain completely unchanged.