import type { ToolContent } from '~/types/toolContent'

export const memberfulContent: ToolContent = {
  overview: `A publication offering a paid archive needs a clear rule for what readers retain when a subscription expires. Test the transition on an account that has already bookmarked member articles. Broken bookmarks can look like missing content to former subscribers.

## How Memberful works

Memberful hosts the member dashboard and account pages on its own infrastructure, which you can serve from a subdomain of your site. Your pages embed a JavaScript snippet that renders sign in, sign up and account links, and members can be redirected into the dashboard and back with their session preserved. For custom stacks there is a REST API and webhooks for building your own flows, and single sign-on is supported so a forum such as Discourse can share Memberful's authentication.

Failed recurring payments trigger automated dunning emails that ask the member to update their card, which recovers revenue that would otherwise churn silently. Invoices, receipts and refund handling are exposed in the dashboard, and Stripe remains the system of record for the money.

Private RSS feeds let you publish subscriber-only podcast episodes that a member adds to Apple Podcasts or another podcast app after signing in, which is the standard way to run a paid podcast outside a marketplace. Memberful can also serve protected file downloads, host member-only pages inside your own site, and drip content on a schedule so a course or a serialised publication releases gradually. Custom fields store data about members, and broadcasts let you email segments directly from Memberful without exporting a list.

Community and chat access is handled through integrations rather than built-in features. Equivalent role syncing exists for some other tools through the API and webhooks, and a knowledge base or forum can be protected using the single sign-on support.

The integration catalogue is smaller than a suite vendor's, and it changes over time, so it is worth confirming a specific connector before committing.

## Member Dashboard

Reporting focuses on the numbers a membership business runs on. The dashboard tracks recurring revenue, new and cancelled subscriptions, churn and member counts over time, and exposes the underlying data as CSV export. Because Stripe holds the payments, revenue figures reconcile cleanly against your Stripe balance and payouts. There is no attribution or advertising analytics, and no behavioural product analytics, which is consistent with the tool's scope.

Memberful differs from Kajabi, Teachable, Podia and Thinkific in that those platforms want to be your website. Memberful assumes your site is already good and only supplies the parts a static or CMS-driven site cannot do itself. It differs from Patreon in that Patreon is a marketplace and a community destination with its own audience and its own fee structure, while Memberful is white-label infrastructure that keeps your members on your domain and your brand. It differs from MemberPress and other WordPress plugins in that the billing, authentication and dashboard live outside your WordPress installation, which reduces plugin conflicts and keeps card data away from your CMS.

Dashboard styling is themeable but constrained, so a heavily branded member area may need custom front-end work. It fits teams running a paid newsletter or a subscriber-only podcast feed well.

Set against the alternatives, Memberful occupies a narrow and useful position. Full creator platforms give you everything and own your site, WordPress membership plugins keep everything inside WordPress and inherit its maintenance burden, and auth-only services such as Memberstack or Clerk leave you to build billing and content rules yourself. If your website already works and your requirement is paid access rather than a new platform, that trade is usually a favourable one.`,
  sources: [
    { label: 'Memberful website', url: 'https://memberful.com' },
  ],
}
