import type { ToolContent } from '~/types/toolContent'

export const amplitudeContent: ToolContent = {
  overview: `Amplitude works with events, the recorded actions people take in an application. Suppose you want to know whether a new sharing feature brings teammates back. Opening the share dialog, sending an invitation and having the recipient accept it describe three different moments. Keeping them separate makes it possible to see which part of the experience needs attention.

## How a product question becomes an event

For onboarding, define the first useful action before building the funnel. Creating an account and sharing a first project measure different things. Follow a test user who starts anonymously on a phone and finishes on a laptop to check identity handling.

## How Amplitude works

Amplitude tracks custom events like button clicks, feature usage, content consumption, and purchase actions, allowing product teams to understand exactly how users engage with specific features and workflows. For product teams building data-driven roadmaps, these granular insights provide the evidence necessary to prioritize development efforts effectively.

Amplitude lets you define cohorts based on any combination of events, user properties, and behavioral sequences. For product teams seeking to understand what drives long-term user value, these cohort analyses provide essential insights that inform retention strategies and feature development.

Amplitude's funnel analysis features help businesses understand where users drop off in critical conversion paths. Behavioral cohorts can be applied to funnels to understand how different user groups progress through the same processes, revealing opportunities to optimize experiences for specific segments. For product teams focused on improving conversion rates and reducing churn, these funnel insights provide a clear roadmap for optimization efforts.

The platform's retention analysis capabilities help businesses understand and improve user retention over time. Amplitude tracks how often users return to your product, which features drive repeat engagement, and what behaviors predict long-term retention. The platform's N-day, unbounded, and custom retention analysis methods provide different lenses for understanding user stickiness. For product teams seeking to build habit-forming products and reduce churn, these retention insights are invaluable for identifying the features and experiences that keep users coming back.

Amplitude's experimentation platform enables product teams to run rigorous A/B tests and measure their impact on user behavior. The experimentation features integrate directly with behavioral analytics, so you can measure not just primary metrics like conversion rates but also secondary behaviors and long-term engagement impacts. You can analyze how different variants affect feature usage, retention, and other behavioral metrics beyond simple conversion tracking. For product teams running continuous experimentation programs, these capabilities provide the measurement infrastructure necessary for data-driven product development.

## Behavioral Analytics

The platform's user journey analysis features reveal the paths users take through your product, helping you understand natural usage patterns and identify unexpected behaviors. Amplitude's journey maps show the sequences of events users experience, revealing common paths to conversion as well as paths that lead to churn or abandonment. You can analyze journeys for specific user cohorts, compare paths across different segments, and identify critical decision points where users diverge. For product teams seeking to optimize user flows and reduce friction, these journey insights reveal opportunities that might not be apparent from funnel analysis alone.

Amplitude's data governance and quality features help organizations maintain reliable analytics as they scale. Governance features help prevent tracking drift that can undermine analytics reliability as products evolve. The platform's predictive analytics features use machine learning to identify users likely to convert, churn, or perform other important actions. You can target retention campaigns at users predicted to churn, prioritize outreach to users likely to convert, and personalize experiences based on predicted behavior.

Amplitude's integration capabilities connect the platform with the data infrastructure and business tools you already use. Native integrations with customer data platforms, data warehouses, marketing automation systems, and experimentation platforms let you incorporate behavioral insights into broader business workflows.

The collaboration features help cross-functional teams work together using shared analytics. Amplitude allows product managers, data analysts, marketers, and engineers to collaborate on shared dashboards, annotations, and insights. Teams can create shared definitions for key metrics, maintain consistent tracking standards, and build institutional knowledge around user behavior.

Amplitude's mobile analytics capabilities provide the same depth of behavioral insights for mobile applications as for web products. The platform tracks user behavior across iOS and Android apps with the same event-based architecture, enabling unified analysis of user journeys that span platforms. You can understand how users transition between mobile and web, identify platform-specific usage patterns, and optimize experiences for each platform while maintaining unified measurement.`,
  sources: [
    { label: 'Amplitude website', url: 'https://amplitude.com' },
  ],
}
