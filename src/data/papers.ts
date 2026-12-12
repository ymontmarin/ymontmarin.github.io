import { getCollection } from 'astro:content';
import raw from './papers.yaml?raw';

// Papers in the order they are written in papers.yaml (newest first).
const order = [...raw.matchAll(/^- id: (\S+)/gm)].map((m) => m[1]);
export const getPapers = async () =>
  (await getCollection('papers')).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
