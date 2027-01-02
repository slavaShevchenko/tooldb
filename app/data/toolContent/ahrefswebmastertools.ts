import type { ToolContent } from '~/types/toolContent'

export const ahrefswebmastertoolsContent: ToolContent = {
  overview: `A publisher can compare an audit with the pages that matter most to readers. A broken navigation link shared across several hundred articles may need only one template fix, while a single broken checkout link deserves immediate attention.

## How Ahrefs Webmaster Tools works

The site audit tool crawls websites identifying technical SEO problems — broken links, crawl errors, performance issues, metadata problems, and optimization opportunities. Website owners track keyword rankings over time, understanding which terms drive traffic and how rankings change.

The tool analyzes backlink profiles showing referring domains, anchor text distribution, and link quality.

## Turning a long audit into a short repair list

Group warnings by the page that creates the problem. A retired article might still receive links from a category page, an old newsletter and the global footer. Updating the footer once could resolve hundreds of rows in the next crawl. The newsletter may require a redirect instead.

Compare two crawls with the same starting URL and scope. Inspect a repaired page in a browser and follow the link through to its destination. A lower error count can also mean the crawler stopped discovering a section, so keep an eye on how many pages it reached.`,
  sources: [
    { label: 'Ahrefs Webmaster Tools website', url: 'https://ahrefs.com/webmaster-tools' },
  ],
}
