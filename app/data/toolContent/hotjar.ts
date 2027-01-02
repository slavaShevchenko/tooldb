import type { ToolContent } from '~/types/toolContent'

export const hotjarContent: ToolContent = {
  overview: `A pricing page may attract attention to a row that looks clickable but has no interaction. Use a heatmap to locate the pattern and a short survey to ask what readers hoped to find. Someone who never reaches the row will have a different problem and may need a separate question.

## How Hotjar works

The platform's visual approach to analytics makes user behavior insights accessible to marketers, designers, and product managers without requiring technical analytics expertise. Hotjar's combination of quantitative behavior data and qualitative feedback provides understanding of user experience.

Click heatmaps show where users click most, revealing popular elements and unexpected interactions. Move heatmaps track mouse movement patterns, indicating where users hover and focus attention. Scroll heatmaps reveal how far users read down pages, showing content engagement levels.

Teams record and playback user sessions to see exactly how people navigate websites, where they struggle, and what causes confusion or frustration. Teams watch recordings to debug issues, understand drop-offs, and identify UX problems. Hotjar tracks form completion rates, showing which fields cause abandonment. Teams see how long users spend on each field, which fields generate errors, and where users give up.

## Session Recordings

Marketers understand campaign landing page performance through heatmaps. Designers see how users interact with interface elements. Product managers identify conversion funnel issues through recordings. Teams create surveys asking specific questions at specific moments — post-purchase surveys, exit-intent polls, or feature feedback requests. The survey builder provides question templates, targeting rules, and response analysis.

Teams define funnels tracking user progression through key flows — signup, checkout, lead generation. Hotjar shows conversion rates at each step and enables watching recordings from specific funnel stages. Organizations without dedicated UX researchers or time for session review may underutilize recording capabilities despite having access.

Data sampling at higher volumes means not every session is recorded. Very high-traffic sites may record only a percentage of sessions, potentially missing specific user behaviors.`,
  sources: [
    { label: 'Hotjar website', url: 'https://contentsquare.com/hotjar/' },
  ],
}
