import type { ToolContent } from '~/types/toolContent'

export const fathomanalyticsContent: ToolContent = {
  overview: `A publisher can compare the articles that bring readers in with the ones that lead to a guide download. Record a completed download separately from a click if the distinction matters. A simple page report is easier to maintain than a detailed history of every reader’s activity.

## How Fathom Analytics works

Fathom displays essential metrics — top pages, top referrers, visitor countries, device types, and real-time visitors — in a clean, fast interface. Fathom's tracking script is lightweight (under 3KB) and loads asynchronously, adding negligible page load time. For performance-conscious websites, this difference matters for user experience and SEO.

Real-time analytics show current visitors and active pages. The real-time view updates continuously, showing who's on the site right now and what pages they're viewing. Websites can track custom events — newsletter signups, form submissions, purchases — as goals without tracking individual users. Goals appear in dashboards showing conversion rates and trends while maintaining privacy principles.

Multiple team members access the same Fathom account with appropriate permissions. Switching from Google Analytics means losing historical data — Fathom starts tracking from implementation date. Teams with years of Google Analytics data face discontinuity when switching.`,
  sources: [
    { label: 'Fathom Analytics website', url: 'https://usefathom.com' },
  ],
}
