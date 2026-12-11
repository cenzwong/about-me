import { select, forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, type SimulationNodeDatum, type SimulationLinkDatum } from 'd3';
import type { Visualization } from '../engine/story';
type Skill = { id: string; label: string; description: string };
type Node = Skill & SimulationNodeDatum;
type Link = SimulationLinkDatum<Node> & { source: string | Node; target: string | Node };
export function graph(container: HTMLElement, skills: Skill[], relationships: {source:string;target:string}[]): Visualization {
  const nodes: Node[] = skills.map(x=>({...x})); const links: Link[] = relationships.map(x=>({...x}));
  const svg=select(container).append('svg').attr('viewBox','0 0 700 460').attr('role','presentation');
  const line=svg.append('g').selectAll('line').data(links).join('line').attr('stroke','#6f7a80').attr('stroke-width',1);
  const circles=svg.append('g').selectAll('circle').data(nodes).join('circle').attr('r',8).attr('fill','#9ab0ff');
  const labels=svg.append('g').selectAll('text').data(nodes).join('text').attr('fill','#f5f6f3').attr('font-size',15).attr('dx',15).attr('dy',5).text(d=>d.label);
  const sim=forceSimulation(nodes).force('link',forceLink<Node,Link>(links).id(d=>d.id).distance(135)).force('charge',forceManyBody().strength(-450)).force('center',forceCenter(300,220)).force('collision',forceCollide(65)).stop();
  for(let i=0;i<250;i++) sim.tick();
  line.attr('x1',d=>(d.source as Node).x!).attr('y1',d=>(d.source as Node).y!).attr('x2',d=>(d.target as Node).x!).attr('y2',d=>(d.target as Node).y!);
  circles.attr('cx',d=>d.x!).attr('cy',d=>d.y!); labels.attr('x',d=>d.x!).attr('y',d=>d.y!);
  const controls=document.querySelector<HTMLElement>('#skill-controls')!; const detail=document.querySelector<HTMLElement>('#skill-detail')!;
  const buttons=skills.map(skill=>{const button=document.createElement('button'); button.type='button'; button.textContent=skill.label; button.setAttribute('aria-pressed','false'); button.addEventListener('click',()=>{const connected=relationships.filter(l=>l.source===skill.id||l.target===skill.id).map(l=>l.source===skill.id?l.target:l.source); const selected=new Set([skill.id,...connected]); circles.attr('opacity',d=>selected.has(d.id)?1:.18).attr('r',d=>d.id===skill.id?12:8); labels.attr('opacity',d=>selected.has(d.id)?1:.25); line.attr('opacity',d=>(d.source as Node).id===skill.id||(d.target as Node).id===skill.id?1:.12); buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button))); detail.textContent=`${skill.description} Connected to ${skills.filter(s=>connected.includes(s.id)).map(s=>s.label).join(', ')}.`; });controls.append(button);return button;});
  return {update(){},resize(){},destroy(){sim.stop();svg.remove();controls.replaceChildren();}};
}
