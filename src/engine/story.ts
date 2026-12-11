export interface StoryContext { chapterId: string; progress: number; direction: 'forward' | 'backward' | 'none'; isActive: boolean; reducedMotion: boolean }
export interface Visualization { update(context: StoryContext): void; resize(width: number, height: number): void; destroy(): void }
export function startStory(chapters: HTMLElement[], onUpdate: (context: StoryContext) => void) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const intersecting = new Set<HTMLElement>(); let active = chapters[0]; let previousY = window.scrollY; let frame = 0;
  const update = () => {
    frame = 0; const y = window.scrollY; const direction = y > previousY ? 'forward' : y < previousY ? 'backward' : 'none'; previousY = y;
    const center = innerHeight / 2;
    const candidates = [...intersecting];
    if (candidates.length) active = candidates.sort((a,b) => Math.abs((a.getBoundingClientRect().top + a.getBoundingClientRect().bottom)/2-center) - Math.abs((b.getBoundingClientRect().top+b.getBoundingClientRect().bottom)/2-center) || chapters.indexOf(a)-chapters.indexOf(b))[0];
    const rect = active.getBoundingClientRect(); const progress = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight + rect.height)));
    for (const chapter of chapters) { const isActive = chapter === active; chapter.classList.toggle('is-active',isActive); onUpdate({chapterId: chapter.id, progress: isActive ? progress : 0, direction, isActive, reducedMotion: motion.matches}); }
    document.querySelectorAll<HTMLAnchorElement>('nav a').forEach(link => { if (link.hash === `#${active.id}`) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const observer = new IntersectionObserver(entries => { for (const entry of entries) entry.isIntersecting ? intersecting.add(entry.target as HTMLElement) : intersecting.delete(entry.target as HTMLElement); schedule(); }, {rootMargin:'-40% 0px -40% 0px'});
  chapters.forEach(c => observer.observe(c)); window.addEventListener('scroll',schedule,{passive:true}); window.addEventListener('resize',schedule); motion.addEventListener('change',schedule); schedule();
  return () => { observer.disconnect(); window.removeEventListener('scroll',schedule); window.removeEventListener('resize',schedule); motion.removeEventListener('change',schedule); cancelAnimationFrame(frame); };
}
