import rss from '@astrojs/rss';
import { getPosts } from '../lib/content';
import sito from '../data/sito.json';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${sito.nome} — Blog`,
    description: 'Articoli e saggi su opera, coro e prassi esecutiva.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.titolo,
      description: post.data.sommario,
      pubDate: new Date(`${post.data.data}T08:00:00Z`),
      link: `/blog/${post.id}/`,
    })),
    customData: '<language>it-it</language>',
  });
}
