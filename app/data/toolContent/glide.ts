import type { ToolContent } from '~/types/toolContent'

export const glideContent: ToolContent = {
  overview: `Replace one paper inspection sheet with a small app. Take it to the actual work area and enter a photo, a note and a follow-up date from a phone. Back at the office, verify that a second person can act on the record without copying it elsewhere.

## How Glide works

Glide's interface builder uses a component-based system optimized for mobile screens: lists, detail views, forms, maps, charts, and actions that modify underlying data. Components are designed for touch interaction with appropriate sizing, spacing, and gestures.

Text generation, image analysis, sentiment detection, and data extraction work without configuring external AI APIs or managing authentication tokens. A field inspection app can analyze photos automatically, a customer feedback tool can categorize sentiment, and an inventory system can extract data from receipt images — all using Glide's native AI blocks rather than custom integrations.

Progressive web app technology means users "install" Glide apps to their home screens with a single tap, creating an app-like experience without App Store or Play Store distribution. Apps work offline, caching data locally and syncing when connectivity returns.`,
  sources: [
    { label: 'Glide website', url: 'https://glideapps.com' },
  ],
}
