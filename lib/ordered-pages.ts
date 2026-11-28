import { source } from '@/lib/docs-source'
import type { Node } from 'fumadocs-core/page-tree'

// Pages in sidebar (meta.json) order, so llms.txt / llms-full.txt read top to bottom like the site.
export function getOrderedPages() {
  const urls: string[] = []
  const walk = (nodes: Node[]) => {
    for (const node of nodes) {
      if (node.type === 'page') urls.push(node.url)
      else if (node.type === 'folder') {
        if (node.index) urls.push(node.index.url)
        walk(node.children)
      }
    }
  }
  walk(source.pageTree.children)
  const pages = source.getPages()
  const rank = (url: string) => {
    const i = urls.indexOf(url)
    return i === -1 ? Number.MAX_SAFE_INTEGER : i
  }
  return [...pages].sort((a, b) => rank(a.url) - rank(b.url))
}
