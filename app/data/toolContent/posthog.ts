import type { ToolContent } from '~/types/toolContent'

export const posthogContent: ToolContent = {
  overview: `A team changing a signup form can use a feature flag to expose one variant and compare completion rates. Record which variant a visitor actually saw. A flag assignment made before the form loads can include people who never reached the experiment.

## How PostHog works

Product analytics provide event tracking, funnels, paths, retention analysis, and cohort analysis. Session replay captures user sessions with console logs and network activity. Organizations can self-host PostHog on their infrastructure for complete data control and zero licensing costs.

PostHog captures custom events — "Signed Up," "Completed Onboarding," "Made Purchase" — providing visibility into feature usage and user behavior. The event-based approach reveals what users actually do in products rather than just which pages they visit.

Teams build funnels from any sequence of events, seeing conversion rates at each step and identifying drop-off points. Funnels segment by user properties, enabling analysis of how different user groups convert differently. PostHog records user sessions with console logs, network requests, and user interactions. Developers debug production issues by watching sessions where errors occurred. Product teams understand user confusion by watching sessions where users struggle.

PostHog's experimentation platform calculates statistical significance, handles multiple variants, and provides clear results interpretation. Product teams run experiments with confidence that results are statistically valid rather than making decisions based on insufficient data. Organizations install PostHog on their infrastructure using Docker, Kubernetes, or other deployment methods. Self-hosted PostHog has no usage limits, no licensing fees, and complete data sovereignty.

PostHog Cloud provides managed hosting for teams not wanting infrastructure management. The cloud service handles updates, scaling, and maintenance while providing the same PostHog experience. PostHog was built by engineers for engineers, providing the technical depth and flexibility that engineering teams need. SQL access, API-first design, self-hosting options, and documentation serve technical users while maintaining accessibility for product managers and analysts.`,
  sources: [
    { label: 'PostHog website', url: 'https://posthog.com' },
  ],
}
