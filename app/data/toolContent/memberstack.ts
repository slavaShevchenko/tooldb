import type { ToolContent } from '~/types/toolContent'

export const memberstackContent: ToolContent = {
  overview: `A design studio can keep its public portfolio and give clients a separate area for project files. Decide which pages are public samples, which need a login and which files belong to just one client.

A hidden link is easy to overlook in a review. The file itself needs the right access rules.

## How Memberstack works

Memberstack provides hosted sign up and log in pages plus modal versions you can trigger from any element, so a design-tool site can present an authentication flow that matches its styling without writing a back end. Members get email verification, password reset and, depending on current configuration, social sign in options.

Because the processor is Stripe, currency support, card brands and payment methods follow whatever your Stripe account supports rather than a Memberstack-specific list.

On a static site this enforcement happens in the browser, after the HTML has been delivered. It reliably stops casual access and is fine for community pages, blog archives and marketing content, but it is not the same as server-side authorisation. Anything sensitive, such as unlisted video files, downloadable assets or API keys, should live behind an access-controlled origin, a signed URL or a server-rendered route rather than relying on client-side removal alone.

Webhooks into a serverless function are the usual way to provision access to an external resource. Webflow is the flagship case, with documented setup and marketplace distribution, and WordPress has a plugin. Framer, Ghost and static HTML sites are supported through the script snippet. The integration list is shorter than a suite vendor's and changes between releases, so a specific connector should be confirmed before it becomes a requirement.

## Client Authentication

Vendor dependence is real, because both your authentication and your subscription state sit in a third party, and while member data can be exported, recreating access rules and billing history elsewhere is manual work.

Memberstack fits designers and front-end developers who have built a marketing site, a resource library, a paid newsletter archive, a job board, a template marketplace or a lightweight SaaS front end in a tool such as Webflow or Next.js and need members, subscriptions and gating without writing a back end. It fits agencies that deliver member-enabled sites to clients and want a maintainable, configurable system. It does not fit businesses selling a structured video curriculum with assessments, communities that need forums and moderation, merchants with inventory and shipping, or products where protected content is high-value enough to require server-side enforcement and signed asset delivery.

Kajabi, Kartra and Podia own the whole experience and take your site with them. Clerk and Auth0 offer more flexible identity at the cost of building billing and gating yourself. Memberstack's position is that it delivers the smallest amount of custom code for a membership site built in a design tool, and its weak point is that the same client-side model which makes it easy to deploy is not suitable for protecting sensitive assets.`,
  sources: [
    { label: 'Memberstack website', url: 'https://www.memberstack.com' },
  ],
}
