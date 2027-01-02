import type { ToolContent } from '~/types/toolContent'

export const googlesearchconsoleContent: ToolContent = {
  overview: `The first question after a traffic drop is which number changed. A page can lose clicks while appearing just as often in search results. It can also stop appearing altogether. Those situations look similar in a traffic chart and lead to very different investigations.

Google Search Console gives site owners a way to narrow down the change. The Performance report shows clicks, impressions, average position and click-through rate. Start with two periods covering the same days of the week. For a seasonal business, compare the same part of last year too.

## Is the drop confined to one kind of page?

Imagine a directory with product pages, comparison articles and a blog. Filter by each URL prefix in turn. If comparisons still attract readers while product pages lose impressions, start with the template and content those product pages share. A site-wide rewrite would make it harder to work out what helped.

Choose a few URLs that lost visibility and some that held steady. Write down when each changed. A release that affected mobile navigation might be easier to spot after you separate phone and desktop traffic.

## What URL Inspection can tell you

Inspect a complete address and look at the indexed version, the last crawl and the canonical Google selected. Compare that with a live test when you have recently fixed a problem. The live page can be accessible today even though the indexed information still describes yesterday’s version.

A successful live test does not guarantee inclusion in search results. If the page is already indexed, return to its queries. A change in the mix of searches can explain a fall in the average position even when the most valuable queries are holding steady.

## Keeping a useful record

Save the affected URLs, the comparison period and a short description of the change. Check the same group again after Google has had time to revisit it. Keep the stable pages in the report so you can see whether the trend moved across the whole site.`,
  sources: [
    { label: 'Investigating a drop in Google Search traffic', url: 'https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops' },
    { label: 'URL Inspection guide', url: 'https://support.google.com/webmasters/answer/9012289?hl=en' },
    { label: 'Google Search Console website', url: 'https://search.google.com/search-console' },
  ],
}
