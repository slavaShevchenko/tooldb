import type { ToolContent } from '~/types/toolContent'

export const herokuContent: ToolContent = {
  overview: `A web process can accept an export request while a worker prepares the file. Keep the job record and final output somewhere a process restart will not erase them.

Scaling the web and worker processes independently helps when signups are quiet but background jobs are accumulating.

## How Heroku works

An application is a collection of process types declared in a Procfile, such as web, worker and clock. Each process type runs in one or more dynos, which are containers on Heroku's infrastructure. Dyno types differ in memory and CPU, and there are dedicated options for compute-heavy workloads. Scaling is a matter of changing the number and size of dynos, either manually, through an API, or automatically based on metrics.

Official buildpacks exist for Node.js, Python, Ruby, Go, Java, PHP, Scala and Clojure, and a large community supplies others. Heroku Redis and Heroku Kafka provide managed caching and streaming. Consolidated billing across infrastructure and a dozen SaaS tools is a real administrative benefit for a small company.

Google Cloud Run and Vercel serve the serverless and frontend end. Platform.sh, Coolify, Dokku and CapRover appeal to teams that want to self-host the platform layer. Kubernetes is what Heroku avoids entirely, and for many organisations that avoidance remains worth paying for.

Dyno filesystems are ephemeral, so anything written to disk disappears on restart, which forces external storage for uploads. Build times for large applications can be slow compared with modern caching build systems. Being part of Salesforce means the roadmap is oriented toward Salesforce customers, and independent developers have less influence than they once did.`,
  sources: [
    { label: 'Heroku website', url: 'https://www.heroku.com' },
  ],
}
