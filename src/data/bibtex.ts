import type { CollectionEntry } from 'astro:content';

type Paper = CollectionEntry<'papers'>;
type Person = CollectionEntry<'people'>['data'];

const STOP = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'with', 'and', 'to', 'in']);
const ascii = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]/g, '').toLowerCase();

// "Ajay Suresha Sathya" -> "Sathya, Ajay Suresha" (people.yaml `bib` wins when set).
const bibName = (p: Person) => {
  if (p.bib) return p.bib;
  const parts = p.name.split(' ');
  return `${parts.at(-1)}, ${parts.slice(0, -1).join(' ')}`;
};

/** BibTeX entry for a paper, generated from papers.yaml + people.yaml. */
export function bibtex(paper: Paper, people: Record<string, Person>): string {
  const p = paper.data;
  if (p.bibtex) return p.bibtex.trim();
  const authors = p.authors.map((id) => (people[id] ? bibName(people[id]) : id));
  const first = authors[0].split(',')[0];
  const word = p.title.split(/[\s:]+/).find((w) => !STOP.has(w.toLowerCase())) ?? 'paper';
  const key = `${ascii(first)}${p.year}${ascii(word)}`;
  const url = Object.values(p.links)[0];
  const arxiv = Object.values(p.links).map((l) => l.match(/arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/)?.[1]).find(Boolean);

  const fields: [string, string][] = [
    ['title', `{${p.title}}`],
    ['author', authors.join(' and ')],
    ['year', String(p.year)],
  ];
  if (p.type === 'article') fields.push(['journal', p.venue]);
  if (p.type === 'inproceedings') fields.push(['booktitle', p.venue]);
  if (p.type === 'phdthesis') fields.push(['school', p.venue]);
  if (p.type === 'misc' && arxiv) fields.push(['eprint', arxiv], ['archivePrefix', 'arXiv']);
  if (p.type === 'misc') fields.push(['note', 'Preprint']);
  fields.push(['url', url]);

  const width = Math.max(...fields.map(([k]) => k.length));
  return `@${p.type}{${key},\n${fields.map(([k, v]) => `  ${k.padEnd(width)} = {${v}}`).join(',\n')}\n}`;
}
