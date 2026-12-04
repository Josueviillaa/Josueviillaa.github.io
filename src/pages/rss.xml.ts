import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getWriteups, writeupSlug } from '../lib/writeups';
import { getNotes, noteSlug } from '../lib/notes';
import { getTools, toolSlug } from '../lib/tools';
import { getReports, reportSlug } from '../lib/reports';
import { withBase } from '../lib/url';
import { site } from '../config/site';

export async function GET(context: APIContext) {
  const [writeups, notes, tools, reports] = await Promise.all([
    getWriteups(),
    getNotes(),
    getTools(),
    getReports(),
  ]);

  const origin = context.site ?? 'https://josueviillaa.github.io';
  const abs = (path: string) => new URL(withBase(path), origin).href;

  const items = [
    ...writeups.map((w) => ({
      title: `Writeup: ${w.data.title}`,
      pubDate: w.data.date,
      description: w.data.summary,
      link: abs(`/writeups/${writeupSlug(w.id)}/`),
      categories: w.data.tags,
      author: site.email,
    })),
    ...notes.map((n) => ({
      title: `Nota: ${n.data.title}`,
      pubDate: n.data.date,
      description: n.data.summary,
      link: abs(`/notas/${noteSlug(n.id)}/`),
      categories: n.data.tags,
      author: site.email,
    })),
    ...reports.map((r) => ({
      title: `Informe: ${r.data.title}`,
      pubDate: r.data.date,
      description: r.data.summary,
      link: abs(`/informes/${reportSlug(r.id)}/`),
      categories: r.data.scope,
      author: site.email,
    })),
    ...tools.map((t) => ({
      title: `Herramienta: ${t.data.title}`,
      pubDate: t.data.date,
      description: t.data.summary,
      link: abs(`/herramientas/${toolSlug(t.id)}/`),
      categories: t.data.tags,
      author: site.email,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${site.name} · writeups, notas e informes`,
    description:
      'Writeups de HackTheBox, notas técnicas, informes de pentest y herramientas de Josué Villa Camacho.',
    site: origin,
    items,
    customData: `<language>es</language><copyright>© ${new Date().getFullYear()} Josué Villa Camacho</copyright>`,
  });
}
