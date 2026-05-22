import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts } from '@lib/posts';
import { site } from '@constants/site';

export async function GET(context: APIContext) {
  const posts = await getAllPosts();
  return rss({
    title: site.title,
    description: site.tagline,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description ?? '',
      pubDate: post.data.date,
      link: `/posts/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: `<language>${site.locale}</language>`,
  });
}
