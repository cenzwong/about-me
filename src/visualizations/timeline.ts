import { select, scaleTime, extent } from 'd3';
import type { StoryContext, Visualization } from '../engine/story';
type Career = { id: string; date: string; period: string; title: string; organization: string };
export function timeline(container: HTMLElement, data: Career[]): Visualization {
  const svg = select(container).append('svg').attr('viewBox','0 0 600 220').attr('role','presentation');
  const dates = data.map(d => new Date(`${d.date}T00:00:00Z`));
  const scale = scaleTime().domain(extent(dates) as [Date,Date]).range([32,568]);
  svg.append('line').attr('x1',32).attr('x2',568).attr('y1',92).attr('y2',92).attr('stroke','#bbbdbb');
  const progressLine = svg.append('line').attr('x1',32).attr('x2',32).attr('y1',92).attr('y2',92).attr('stroke','#335be8').attr('stroke-width',3);
  const nodes = svg.selectAll('g').data(data).join('g').attr('transform',(_,i)=>`translate(${scale(dates[i])},92)`);
  nodes.append('circle').attr('r',7).attr('fill','#335be8');
  nodes.append('text').attr('y',-20).attr('text-anchor',(_,i)=>i===0?'start':i===data.length-1?'end':'middle').attr('fill','#232827').attr('font-size',14).text(d=>d.period);
  nodes.append('text').attr('y',32).attr('text-anchor',(_,i)=>i===0?'start':i===data.length-1?'end':'middle').attr('fill','#666e6b').attr('font-size',12).text(d=>d.organization);
  return { update(context: StoryContext) { if(context.isActive) { const p = context.reducedMotion ? 1 : context.progress; progressLine.attr('x2',32+536*p); nodes.attr('opacity',(_,i)=>context.reducedMotion || i/(data.length-1)<=p ? 1 : .35); } }, resize() {}, destroy() { svg.remove(); } };
}
