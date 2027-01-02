import type { ToolContent } from '~/types/toolContent'

export const vercelContent: ToolContent = {
  overview: `A preview is useful for reviewing a new checkout layout, but the page may still call a live backend if its environment is configured incorrectly. Use test accounts and separate service settings for review builds.

For server-rendered pages, inspect the initial HTML as well as the hydrated browser view.

## How Vercel works

You import a repository, Vercel detects the framework, installs dependencies, runs the build and deploys the output. Frameworks beyond Next.js are supported including Vite, Astro, Nuxt, SvelteKit, Remix, Angular, Gatsby and Hugo, plus plain static sites. Deployment is atomic: each one gets an immutable URL, and rolling back is a matter of pointing production at a previous deployment. Comments can be attached to a specific preview.

Static assets are cached at points of presence close to users. Dynamic rendering and server logic run either in serverless functions, which are stateless Node.js invocations with millisecond-scale cold starts and hard execution time limits, or on the edge runtime, which executes a lighter JavaScript subset closer to the user with lower latency and stricter API constraints. Vercel also offers long-running compute for workloads that need persistent connections or longer execution. Image optimisation resizes and converts images on demand and serves modern formats. Speed Insights and Analytics provide real-user monitoring of Core Web Vitals and traffic reporting without the cookie banner overhead of a traditional analytics script.

Environment variables are encrypted and scoped per environment, with protection preventing production values leaking into previews. Deployment protection can require authentication to view a preview URL. Domains, TLS certificates and DNS are managed in the platform. Enterprise agreements add single sign-on, audit logs, advanced access controls, custom contracts, longer support response times and the ability to run workloads in specific regions for data residency.

Self-hosting Next.js on a VPS or Kubernetes is entirely viable and removes per-seat costs. Serverless execution time limits and cold starts rule out long-running processes, WebSocket-heavy applications and CPU-bound batch jobs unless you move to the long-running compute offering. Debugging edge and serverless behaviour differs from debugging a server, and observability tooling is less mature than for containers.

Vercel fits frontend and full-stack JavaScript teams, marketing and product sites, documentation, ecommerce storefronts, dashboards, AI application frontends, and any workflow where preview deployments per pull request accelerate review. It fits startups that want to ship this week and revisit infrastructure next year.`,
  sources: [
    { label: 'Vercel website', url: 'https://vercel.com' },
  ],
}
