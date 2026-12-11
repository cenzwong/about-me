import { readFile, writeFile } from 'node:fs/promises';

const data = JSON.parse(await readFile(new URL('../src/data/profile.json', import.meta.url)));
const story = JSON.parse(await readFile(new URL('../src/data/story.json', import.meta.url)));
const escape = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');
const chapter = id => story.find(item => item.id === id);
const layout = id => escape(chapter(id)?.layout ?? 'text');
const heading = id => {
  const item = chapter(id);
  return `<h2>${escape(item.title)}${item.emphasis ? `<br><em>${escape(item.emphasis)}</em>` : ''}</h2>`;
};
const heroHeadline = chapter('intro').headline.map(line =>
  `${line.emphasis ? `<em>${escape(line.text)}</em>` : escape(line.text)}`
).join('<br>');

const links = data.links.map(link =>
  `<a href="${escape(link.url)}">${escape(link.label)} <span aria-hidden="true">↗</span></a>`
).join('');
const navigation = story.slice(1).map(chapter =>
  `<a href="#${escape(chapter.id)}">${escape(chapter.label)}</a>`
).join('');
const career = data.career.map(role => `
  <li>
    <span>${escape(role.period)}</span>
    <div><h3>${escape(role.title)}</h3><p>${escape(role.organization)} · ${escape(role.description)}</p></div>
  </li>`
).join('');
const skillList = data.skills.map(skill => {
  const connections = data.relationships
    .filter(link => link.source === skill.id || link.target === skill.id)
    .map(link => link.source === skill.id ? link.target : link.source)
    .map(id => data.skills.find(item => item.id === id)?.label)
    .filter(Boolean);
  return `<li><strong>${escape(skill.label)}</strong> — ${escape(skill.description)} Connected with ${connections.map(escape).join(', ')}.</li>`;
}).join('');
const projects = data.projects.map((project, index) => `
  <article class="project">
    <span class="number">0${index + 1}</span>
    <div><h3>${escape(project.name)}</h3><p>${escape(project.description)}</p>
      <a href="${escape(project.url)}">Explore on GitHub ↗</a></div>
  </article>`
).join('');
const education = data.education.map(item => `
  <li><span>${escape(item.period)}</span><div><strong>${escape(item.degree)}</strong><p>${escape(item.institution)}</p></div></li>`
).join('');
const articles = data.articles.map(item => `
  <li><time datetime="${escape(item.date)}">${escape(item.date.slice(0, 4))}</time>
    <a href="${escape(item.url)}">${escape(item.title)} <span aria-hidden="true">↗</span></a></li>`
).join('');
const interests = data.interests.map(item => `<li>${escape(item)}</li>`).join('');
const dateRange = `${new Date(data.career[0].date).getUTCFullYear()} — ${new Date(data.career.at(-1).date).getUTCFullYear()}`;

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Cenz Wong: engineering, data and intelligence.">
  <title>Cenz Wong — Engineering, Data, Intelligence</title>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="#intro">${escape(data.name)}<span>.</span></a>
    <nav aria-label="Chapter navigation">${navigation}</nav>
    <a class="header-cv" href="https://cenzwong.github.io/CV/">View CV ↗</a>
  </header>
  <main id="main">
    <section class="hero chapter" id="intro" data-layout="${layout('intro')}">
      <div class="hero-layout">
        <div class="hero-content">
          <h1>${heroHeadline}</h1>
          <p>${escape(data.intro)}</p>
          <p class="role-line">${escape(data.current.title)} <span>at</span> <strong>${escape(data.current.organization)}</strong></p>
          <div class="hero-links">${links}</div>
        </div>
        <div class="hero-visual">
          <svg id="hero-diagram" viewBox="0 0 600 260" role="img" aria-labelledby="hero-diagram-title hero-diagram-description">
            <title id="hero-diagram-title">Engineering to data to intelligence</title>
            <desc id="hero-diagram-description">Three connected ideas: engineering, data and intelligence.</desc>
            <defs><marker id="flow-arrow" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8" fill="none" stroke="currentColor" stroke-width="1.2" /></marker></defs>
            <path class="flow-path" d="M184 130 H266 M334 130 H416" marker-end="url(#flow-arrow)" />
            <circle class="flow-node" cx="120" cy="130" r="64" />
            <circle class="flow-node" cx="300" cy="130" r="64" />
            <circle class="flow-node flow-node-accent" cx="480" cy="130" r="64" />
            <text x="120" y="136">Engineering</text><text x="300" y="136">Data</text><text x="480" y="136">Intelligence</text>
          </svg>
        </div>
      </div>
      <div class="hero-bottom"><span>Engineering ideas into reality.</span><a href="#journey">Scroll to explore ↓</a></div>
    </section>

    <section class="chapter journey section" id="journey" data-layout="${layout('journey')}">
      <div class="section-heading">
        <span class="section-number">${escape(chapter('journey').index)}</span>
        ${heading('journey')}
        <p>${escape(chapter('journey').description)}</p>
      </div>
      <div class="journey-layout">
        <div class="viz-wrap">
          <div class="viz-title">A journey in time <span>${escape(dateRange)}</span></div>
          <div id="timeline" class="visualization" aria-hidden="true"></div>
          <p class="caption">Career details through 2023 are transcribed from the public CV. The current role is listed above; see the CV for its latest version.</p>
        </div>
        <div>
          <ol class="career-list">${career}
            <li class="current-career"><span>Current</span><div><h3>${escape(data.current.title)}</h3><p>${escape(data.current.organization)}</p></div></li>
          </ol>
          <div class="education-block"><h3>Education</h3><ul>${education}</ul></div>
        </div>
      </div>
    </section>

    <section class="chapter skills section dark" id="skills" data-layout="${layout('skills')}">
      <div class="section-heading">
        <span class="section-number">${escape(chapter('skills').index)}</span>
        ${heading('skills')}
        <p>${escape(chapter('skills').description)}</p>
      </div>
      <div class="graph-layout">
        <div><div id="graph" class="visualization graph" aria-hidden="true"></div><p class="caption">Select a discipline below to explore its connections.</p></div>
        <div>
          <div id="skill-controls" class="skill-controls" aria-label="Explore skill connections"></div>
          <p id="skill-detail" class="skill-detail" aria-live="polite">Choose a discipline to see its connections.</p>
          <details><summary>Read all disciplines and connections</summary><ul>${skillList}</ul></details>
        </div>
      </div>
    </section>

    <section class="chapter section" id="projects" data-layout="${layout('projects')}">
      <div class="section-heading">
        <span class="section-number">${escape(chapter('projects').index)}</span>
        ${heading('projects')}
        <p>${escape(chapter('projects').description)}</p>
      </div>
      <div class="project-list">${projects}</div>
    </section>

    <section class="chapter section lab" id="lab" data-layout="${layout('lab')}">
      <span class="section-number">${escape(chapter('lab').index)}</span>
      <div>
        ${heading('lab')}
        <p>${escape(chapter('lab').description)}</p>
        <ul class="interest-list">${interests}</ul>
        <p class="caption">No benchmark results are shown here yet. Any results added later will include the hardware, model and runtime configuration.</p>
      </div>
    </section>

    <section class="chapter section thinking" id="thinking" data-layout="${layout('thinking')}">
      <span class="section-number">${escape(chapter('thinking').index)}</span>
      <div>
        ${heading('thinking')}
        <p>${escape(chapter('thinking').description)}</p>
        <h3 class="writing-heading">Selected writing</h3>
        <ol class="article-list">${articles}</ol>
        <a class="all-writing" href="https://cenz.hashnode.dev/">Read the blog ↗</a>
      </div>
    </section>

    <section class="chapter section next dark" id="next" data-layout="${layout('next')}">
      <span class="section-number">${escape(chapter('next').index)}</span>
      ${heading('next')}
      <p>${escape(chapter('next').description)}</p>
      <div class="hero-links">${links}</div>
    </section>
  </main>
  <footer><span>© ${escape(data.name)}</span><a href="#intro">Back to top ↑</a></footer>
  <script type="module" src="/src/main.ts"></script>
</body>
</html>`;

await writeFile(new URL('../index.html', import.meta.url), html);
