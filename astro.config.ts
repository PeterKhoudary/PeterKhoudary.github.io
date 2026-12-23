import { defineConfig } from 'astro/config'
import type { RemarkPlugins } from 'astro'
import sitemap from '@astrojs/sitemap'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

// Promote standalone single-line `$$...$$` paragraphs to display math
// (remark-math parses single-line `$$...$$` as inlineMath by default).
const remarkStandaloneDisplayMath: RemarkPlugins[number] = () => (tree) => {
  tree.children = tree.children.map((node) => {
    if (
      node.type === 'paragraph' &&
      node.children.length === 1 &&
      node.children[0].type === 'inlineMath'
    ) {
      const value = (node.children[0] as { value?: string }).value ?? ''
      return {
        type: 'math',
        value,
        data: {
          hName: 'pre',
          hChildren: [
            {
              type: 'element',
              tagName: 'code',
              properties: { className: ['language-math', 'math-display'] },
              children: [{ type: 'text', value }],
            },
          ],
        },
      } as unknown as (typeof tree.children)[number]
    }
    return node
  })
}

export default defineConfig({
  site: 'https://peterkhoudary.com',
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [remarkMath, remarkStandaloneDisplayMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      theme: 'github-dark',
    },
  },
})
