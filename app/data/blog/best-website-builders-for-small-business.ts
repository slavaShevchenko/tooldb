import type { BlogPostData } from '~/types/blog'

export const bestWebsiteBuildersForSmallBusiness: BlogPostData = {
  slug: 'best-website-builders-for-small-business',
  image: '/images/blog-image/best-website-builders-for-small-business.webp',
  title: 'Website builders for a small business with a portal',
  description: 'Decide whether you need a public website, a customer login or an internal app. Compare Webflow, Softr, Glide and Netlify on that basis.',
  published: true,
  publishedAt: '2026-09-05',
  updatedAt: '2027-01-01',
  content: [
    'A garden service wants to publish its prices, let customers check appointment dates and give gardeners a way to mark jobs complete. That sounds like one website until you ask who should see each page.',
    'A public visitor needs a page they can share with a neighbor. A returning customer needs a reliable answer about Tuesday’s appointment. A gardener standing outside a locked gate needs a telephone number and a way to flag the delay. Forcing all three people through the same navigation makes the simplest task harder.',
    '**The public site.** Try building a service page in [Webflow](/tools/webflow). Add a second location with different hours. Hand the editor to the person who handles holiday schedules and ask them to update one location without changing the other. Check the [Site plan terms](https://webflow.com/pricing) for your domain and content needs.',
    'A page for each service area can be useful when the information actually differs. One branch might charge for green waste collection, another might have limited weekend appointments. A shared CMS layout lets the editor maintain those differences as fields. If the only change would be a town name in a heading, keep a single service area page with a clear coverage list.',
    '**The customer area.** Prototype a portal in [Softr](/tools/softr) using fictional appointments. Sign in as two customers. Each should see only their own dates, including when opening a saved link from the other account. Have a developer review access controls before using real customer data.',
    '**Identify the record that controls the booking.** Suppose a customer changes Wednesday to Friday by phone. Which calendar does the receptionist edit? Which record does the crew see? If both the portal and the scheduling application can change a time independently, the customer can receive an accurate confirmation for an appointment the crew never sees.',
    '**The crew’s app.** In [Glide](/tools/glide), try a list of today’s jobs with a completion step. Test it outdoors on the phone the crew actually uses. What happens when reception drops during an update?',
    'A small field trial can settle whether to build the crew app at all. Give one gardener a printed route and another the prototype. At noon, swap the order of two jobs. Note how many phone calls the change takes and whether both customers receive an update. A live list earns its place when it removes one of those calls or prevents a wasted trip.',
    'When the business needs custom code and has a developer available, consider [Netlify](/tools/netlify) for deploying the site. Include future changes and maintenance in the quote.',
    'Ask the developer to quote a second year of ownership too. Include domain renewal, booking software, sign-in management and a few small edits. Find out who can publish a corrected price when the developer is away. For a seasonal business, waiting a week to advertise spring availability may cost more than a year of hosting.',
    'For a business taking just a few bookings a week, start with the public pages and manual confirmations. Browse [web development](/categories/web-development) and [productivity tools](/categories/productivity) separately if the crew’s workflow later needs its own application.',
  ],
}
