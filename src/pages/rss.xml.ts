import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'

export async function GET(context: APIContext) {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.createdAt.getTime() - a.data.createdAt.getTime(),
  )

  return rss({
    title: 'Peter Khoudary — Writing',
    description: 'Essays, notes, and writing by Peter Khoudary.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.createdAt,
      description: post.data.description ?? '',
      link: `/writing/${post.data.slug ?? post.id}/`,
    })),
  })
}
