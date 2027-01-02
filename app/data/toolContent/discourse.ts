import type { ToolContent } from '~/types/toolContent'

export const discourseContent: ToolContent = {
  overview: `A software project can move recurring support questions out of chat and into topics that future readers can find. Give each thread a descriptive title and update old answers when the product changes. A searchable archive is valuable only while people can tell which guidance still applies.

## How Discourse works

The open-source platform provides civilized community discussions through features like trust levels, real-time updates, and mobile-first design. New members start with basic permissions that expand automatically as they demonstrate positive participation — reading posts, receiving likes, spending time in discussions. Active members gain abilities to flag inappropriate content, edit wiki posts, and moderate discussions.

Discourse was built responsive from inception, providing excellent experiences on phones and tablets without separate mobile sites or apps. Touch-optimized interfaces, readable typography, and efficient navigation work across all screen sizes. Organizations can self-host Discourse on their infrastructure for complete control or use official hosting for managed convenience.

Discourse combines traditional forum categories with flexible tagging systems, enabling both hierarchical organization and cross-cutting topic discovery. Users find relevant discussions through category browsing, tag exploration, or search. Discourse handles images, videos, code blocks with syntax highlighting, LaTeX mathematical notation, embedded content, and markdown formatting.

## Real-Time Discussions

Full-text search across all discussions with filtering by category, tags, author, and date enables finding relevant information quickly. Users receive email notifications about mentions, replies, and watched topics, then reply directly from email to participate without visiting the forum.

Moderators access detailed user activity logs, content moderation queues, spam detection, and analytics. The admin interface enables efficient community management without requiring technical expertise or database access. Discourse supports plugins adding features like chat, calendars, gamification, and integrations with external services. The plugin architecture enables customization for specific community needs while maintaining core platform stability.

Discourse integrates with existing user databases through SAML, OAuth, and custom SSO implementations. Organizations unify community authentication with their existing systems rather than maintaining separate user accounts. The opinionated design philosophy may not suit all communities. Discourse makes specific design and workflow decisions that work well for most communities but may not match every organization's preferences. Teams wanting complete visual and functional control might find Discourse's approach limiting.`,
  sources: [
    { label: 'Discourse website', url: 'https://discourse.org' },
  ],
}
