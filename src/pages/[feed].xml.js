import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { BLOG_ENABLED } from '../data/site';

// Serves /rss.xml only when the blog is enabled.
export const getStaticPaths = () => (BLOG_ENABLED ? [{ params: { feed: 'rss' } }] : []);

export async function GET(context) {
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Yann de Mont-Marin · Blog',
    description: 'Notes on geometry, robotics and simulation.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
  });
}
