import type { ToolContent } from '~/types/toolContent'

export const instaveilContent: ToolContent = {
  overview: `A social editor checking public posts about an event can compare the viewer with the original profile. Third-party views may be incomplete or delayed. Confirm the date, caption and creator at the original source before quoting a post or seeking permission to reuse it.

## How InstaVeil works

Users enter any public Instagram username or profile URL to view available content including current Stories, recent posts, Reels, and Highlights without triggering view notifications, appearing in follower suggestions, or leaving any trace of their observation.

Users save public profiles to watchlists and track changes over time — new Stories appearing, bio updates, new Reels or posts, and content additions to Highlights. The platform records when changes occur and provides change briefs showing what updated since the last observation.

CSV export capabilities transform observational data into actionable reports. The caption and hashtag counter analyzes text length and hashtag usage without uploading content. The engagement rate calculator estimates post performance using manually entered metrics. All tools run locally in browsers without data transmission, maintaining user privacy while providing practical creator assistance.

The embeddable tool feature enables publishers and bloggers to integrate these utilities into their own content. Independent blogs, creator education resources, and social media agencies can embed any of the four tools on their websites without payment, mandatory backlinks, or attribution requirements beyond the tool's built-in credits.

Brands evaluating potential influencer partnerships can assess content quality, posting consistency, and audience engagement before outreach. Journalists and researchers can monitor public accounts for newsworthy content or trend analysis. Content creators can gather inspiration and analyze successful accounts in their niche without algorithm influence from authenticated viewing.

The platform's ethical positioning distinguishes it from tools attempting to circumvent Instagram's privacy settings or terms of service. InstaVeil explicitly respects the boundary between public and private content, refusing to provide access to private profiles or authenticated data.`,
  sources: [
    { label: 'InstaVeil website', url: 'https://instaveil.com' },
  ],
}
