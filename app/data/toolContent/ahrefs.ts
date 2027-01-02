import type { ToolContent } from '~/types/toolContent'

export const ahrefsContent: ToolContent = {
  overview: `When a guide loses visibility, look at its linking pages, redirects and competing results separately. An estimated traffic drop is a lead to investigate. Confirm what actually happened to clicks in Search Console before rewriting the guide.

## Following an old link

Suppose a site moved a popular tutorial from a blog to a documentation section. Use Site Explorer to look for referring pages that still link to the old address. Follow a few of those links yourself. A redirect to a general help page can leave the visitor searching for the instructions they expected to find.

Next, look at the links inside your own site. Site Audit can help locate references to the retired path. Fixing a shared navigation component may resolve the issue across many pages at once.

## What competing pages can tell you

Look for the specific reason another article earned a citation. Perhaps the author published a small dataset, provided a worked calculation or kept an example up to date. Open the referring page and read the sentence around the link. The reason is often much clearer there than in a table of domain metrics.

For ongoing tracking, keep a small group of queries tied to the same reader need and record the location you care about. Compare changes with your own clicks and conversions. A broad increase in estimated visibility can hide a decline in the one region where you sell.`,
  sources: [
    { label: 'Ahrefs website', url: 'https://ahrefs.com' },
  ],
}
