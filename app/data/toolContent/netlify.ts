import type { ToolContent } from '~/types/toolContent'

export const netlifyContent: ToolContent = {
  overview: `In a typical Netlify project, the repository holds the source, a build produces the site and a deploy makes that output available at a URL. Keeping those steps distinct helps when something goes wrong. A successful build tells you the code compiled. It says little about whether a production form, redirect or external service behaves as it did in a preview.

## Following a change from Git to a live URL

A preview is especially useful when a designer can review the real page before a merge. Check the data behind it. A preview form pointing at production might send real emails or change live records. Give previews their own test data and verify the rollback path.

## How Netlify works

Netlify integrates directly with GitHub, GitLab, and Bitbucket, automatically building and deploying websites whenever code is pushed to your repository. Every pull request receives its own preview deployment, so teams can review changes in production-like environments before merging. For development teams practicing continuous integration and deployment, Netlify's automation provides the infrastructure for rapid, reliable releases.

Static assets are cached globally, while dynamic requests are routed to optimal origin servers. The platform's intelligent caching and compression further optimize delivery performance. Netlify's serverless functions let developers run backend code without managing servers or infrastructure. You can deploy JavaScript, TypeScript, Go, and other languages as functions that scale automatically based on demand.

Netlify automatically detects forms in your HTML, handles submissions, validates data, prevents spam, and stores submissions in an accessible dashboard. You can configure notifications, integrate with third-party services, and export submission data without writing server-side code. For static sites that need to collect user input, lead information, or feedback, these form features provide complete functionality without backend development.

The platform's identity services provide authentication and user management capabilities without requiring custom implementation. You can integrate authentication into your applications with minimal configuration, providing secure user experiences without building authentication systems from scratch. Netlify's analytics provide insights into website performance and visitor behavior without requiring third-party analytics setup. The platform tracks page views, visitor sources, geographic distribution, and performance metrics directly within the Netlify dashboard. Analytics data is privacy-focused, not requiring cookie consent banners that complicate user experience.

The platform's A/B testing capabilities let teams experiment with different versions of their websites without complex infrastructure. Netlify Split Testing lets you deploy multiple versions of your site simultaneously and route traffic based on configurable percentages. You can test different designs, content variations, or features with real users while maintaining a single codebase.

## Serverless Functions

Netlify's CMS integrations enable content editors to manage website content without requiring developer involvement for every change. The platform integrates with popular headless CMS systems like Contentful, Sanity, Strapi, and Netlify's own CMS solution. The platform's environment variable management provides secure configuration for different deployment contexts. Netlify lets you define environment variables at the site, deploy context, and branch levels. Variables are injected during build and runtime without being exposed in code repositories.

Netlify's edge functions extend serverless capabilities to the edge of the network, enabling ultra-low-latency processing close to users. For applications where milliseconds matter for user experience, edge functions provide performance advantages that traditional serverless functions cannot match.

The platform's preview deployments provide isolated environments for every pull request and branch, enabling thorough testing before production deployment. Each preview deployment receives its own URL, so teams can share work-in-progress with stakeholders, test changes in production-like environments, and conduct quality assurance before merging.

Role-based access controls let teams manage who can deploy, modify settings, and access sensitive information. Netlify's developer experience prioritizes simplicity and speed throughout the workflow. The platform's command-line interface, API, and dashboard provide multiple ways to interact with deployments based on preference and context. Extensive documentation, tutorials, and community resources help developers master platform capabilities quickly.`,
  sources: [
    { label: 'Netlify website', url: 'https://www.netlify.com' },
  ],
}
