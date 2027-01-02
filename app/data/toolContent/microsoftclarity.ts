import type { ToolContent } from '~/types/toolContent'

export const microsoftclarityContent: ToolContent = {
  overview: `A shop can investigate repeated taps on a disabled checkout button. Watch the steps leading up to it, then try the same path with an incomplete address. If the missing field is above the fold, a clear inline message may be more helpful than changing the button itself.

## How Microsoft Clarity works

Teams record and playback user sessions to see exactly how visitors navigate websites, where they struggle, and what causes confusion or frustration. Scroll heatmaps reveal how far users read content. Clarity detects rage clicks (users repeatedly clicking in frustration), dead clicks (clicks on non-interactive elements), excessive scrolling (indicating confusion), and quick backs (users immediately returning from pages).

Clarity links directly to Google Analytics properties, enabling combined analysis. Teams can filter Clarity sessions by Google Analytics segments — seeing behavior of users from specific campaigns, geographic regions, or device types. Adding Clarity to websites requires pasting a small JavaScript snippet into page templates. The lightweight script (under 15KB) loads asynchronously without impacting site performance. No complex configuration or data layer setup required — Clarity works immediately after installation.

## Insights Dashboard

Overview pages show top pages, recent sessions, and automatically detected issues. The insights dashboard highlights rage clicks, dead clicks, and other UX signals requiring attention. Multiple team members access the same Clarity account, sharing interesting sessions and insights.

Clarity doesn't collect personal data by default, provides IP address masking, and offers data retention controls. The Microsoft ecosystem integration provides some benefits but isn't as deep as Google's ecosystem.`,
  sources: [
    { label: 'Microsoft Clarity website', url: 'https://clarity.microsoft.com' },
  ],
}
