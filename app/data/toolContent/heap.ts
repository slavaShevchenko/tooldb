import type { ToolContent } from '~/types/toolContent'

export const heapContent: ToolContent = {
  overview: `A team improving onboarding can compare users who create a first project with those who leave during setup. Look for an unexpected detour, such as opening documentation before selecting a template. A longer route can still be successful if it answers an important question.

## How Heap works

Heap shows conversion rates at each step, identifies drop-off points, and segments funnels by user attributes. Heap tracks how often users return and which features drive retention. Product managers and analysts define events through visual selectors — clicking elements on the website to define what to track.

Amplitude and Mixpanel imports enable migration from other analytics platforms. Salesforce integration connects product usage with CRM data. Capturing everything means distinguishing meaningful events from noise requires thoughtful event definition. Teams must define clear event rules to avoid analyzing irrelevant interactions. The abundance of captured data requires discipline in focusing on meaningful metrics.

The platform's automatic event capture, retroactive analytics, and complete data provide flexibility that manual instrumentation can't match. For product teams wanting analytics agility without engineering bottlenecks, Heap provides the foundation for data-driven product decisions without traditional analytics limitations.`,
  sources: [
    { label: 'Heap website', url: 'https://heap.io' },
  ],
}
