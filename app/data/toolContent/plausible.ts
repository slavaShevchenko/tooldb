import type { ToolContent } from '~/types/toolContent'

export const plausibleContent: ToolContent = {
  overview: `An independent publisher may need only the source of each visit and the number of readers who reached a newsletter confirmation page. Define that goal carefully. If the page also appears for existing subscribers, its total will overstate new signups.

## How Plausible works

The platform's radical simplicity, lightweight implementation, and open-source foundation resonate with website owners frustrated by Google Analytics' complexity, privacy invasions, and performance impact. Plausible displays essential metrics — top pages, top referrers, visitor countries, devices, browsers, and real-time visitors — in a clean, single-page interface.

Websites track custom events — newsletter signups, form submissions, purchases — as goals without tracking individual users. Goals appear in dashboards showing conversion rates and trends while maintaining privacy principles. Real-time analytics show current visitors and active pages. The real-time view updates continuously, showing who's on the site right now and what pages they're viewing.

Multiple team members access the same Plausible account with appropriate permissions. Plausible's simple interface doesn't provide the deep historical analysis, custom date comparisons, or advanced time-based segmentation that enterprise analytics platforms offer.`,
  sources: [
    { label: 'Plausible website', url: 'https://plausible.io' },
  ],
}
