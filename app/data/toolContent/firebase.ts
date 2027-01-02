import type { ToolContent } from '~/types/toolContent'

export const firebaseContent: ToolContent = {
  overview: `A collaborative checklist can store one document per item so two people can update different tasks independently. Sketch the reads needed for the home screen and an archive before settling on that model.

An activity feed that repeatedly loads the same documents has a different usage pattern from an occasional settings page.

## How Firebase works

The data layer has two options and choosing between them is the first real decision. Authentication supports email and password, phone and SMS, anonymous sign-in, and identity federation with Google, Apple, Facebook, Microsoft, X and any OpenID Connect or SAML provider. It issues tokens that Firestore rules and Cloud Functions can inspect, and it handles password reset flows, email verification and multi-factor authentication.

Cloud Functions run Node.js, Python and Go code in response to HTTP requests, database writes, storage events, authentication events and Cloud Pub/Sub messages. Cloud Run is the newer sibling for services that need containers, longer timeouts or streaming. Hosting serves static files and single-page applications on a global CDN with automatic TLS and preview channels for pre-production URLs. Cloud Storage handles user uploads with the same rules-based access control.

Analytics provides event-based reporting tied to a Google Analytics property, with audiences that feed Remote Config, A/B testing and push notification targeting. Remote Config changes app behaviour without a release. Cloud Messaging delivers push notifications to iOS, Android and the web. Performance Monitoring reports startup time, screen render time and network latency.

Firebase services run on Google Cloud infrastructure, so you get the reliability and network of a hyperscaler, and you can graduate to BigQuery for analytics, Cloud SQL for relational data, Vertex AI for machine learning and the rest of the platform as your needs grow, without changing vendors.

Supabase offers an open-source, Postgres-based backend with relational integrity and portability, and it appeals to teams that find a document model limiting. For pure database needs, PlanetScale, Neon and managed Postgres from any hyperscaler are alternatives.

No joins means denormalisation, and denormalised data is harder to keep consistent. Data residency options exist through Cloud but are less flexible than a self-hosted stack. Firebase fits mobile-first consumer applications, prototypes and MVPs that need to reach users fast, internal tools, real-time collaborative features, and small teams without backend engineers. It fits products where crash reporting, analytics and push notifications are first-class requirements rather than afterthoughts.`,
  sources: [
    { label: 'Firebase website', url: 'https://firebase.google.com' },
  ],
}
