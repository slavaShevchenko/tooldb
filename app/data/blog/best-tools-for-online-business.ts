import type { BlogPostData } from '~/types/blog'

export const bestToolsForOnlineBusiness: BlogPostData = {
  slug: 'best-tools-for-online-business',
  image: '/images/blog-image/best-tools-for-online-business.webp',
  title: 'Online business tools from first order to first return',
  description: 'Trace a physical order, a service quote and a refund through the systems you actually need to operate an online business.',
  published: true,
  publishedAt: '2026-09-30',
  updatedAt: '2027-01-01',
  content: [
    'A ceramics studio sells mugs and takes commissions for restaurants. The same homepage can attract both customers, but a mug needs a shipping label and a custom order needs someone to approve a sample.',
    'Before wiring applications together, take out two pieces of paper. On one, sketch what has to happen between “mug paid for” and “parcel delivered.” On the other, begin with a restaurant asking whether the studio can make 80 matching plates. The mug is already in stock. The plates might occupy the kiln for weeks before there is anything to ship.',
    '**Start where the paths split.** On a site built with [Webflow](/tools/webflow), give the mug a clear purchase route and give the restaurant a request form. Test both on a phone. Make sure a buyer asking for a quote can include quantities and a deadline.',
    'For the mug, list the dimensions, weight and finish alongside a photograph that gives a sense of scale. For the commission, let the buyer explain the opening date, the shape of the plate and whether they need a physical sample. Collecting a full delivery address on that first inquiry adds effort before either side knows whether the job is possible.',
    'For a physical order, try producing a label in [Shippo](/tools/shippo). Use the [return label instructions](https://support.goshippo.com/hc/en-us/articles/360035826412-How-to-Create-Return-Labels-in-Shippo) to rehearse a return while the original order is still easy to find. Check that the order reference survives the trip from storefront to shipping record to refund.',
    'Shippo’s procedure also illustrates why the timing of a return matters. A return label prepared alongside the outbound one uses the same carrier and service. A label created later allows changes to shipment details and service. A restaurant sending back one broken sample may need a much smaller parcel than the one the studio originally dispatched.',
    'For a commission, try a proposal in [PandaDoc](/tools/pandadoc). If buyers frequently ask where their order stands, test a customer portal in [Softr](/tools/softr). If staff need to update the production stage from the workshop floor, explore an internal app in [Glide](/tools/glide).',
    '**Keep the sample with the agreement.** A note saying “blue glaze approved” is easy to misread when the studio makes three blues. Attach a photograph and sample number to the approved version, record who accepted it and give the production team the same reference. If the restaurant later asks for an extra dozen, the studio can recover exactly what was agreed.',
    '**Give each system one job.** Keep payments and refunds in a single accounting system such as [QuickBooks](/tools/quickbooks) or [Xero](/tools/xero). Use [Brevo](/tools/brevo) for workshop announcements to people who requested them. A contractor platform such as [Deel](/tools/deel) becomes relevant only if outside makers join the operation.',
    'A small shop could run the first few commissions from a shared order log. Add the portal when repeated requests for progress updates take appreciable time. Add a workshop app when people have to walk back to a desk to report a firing or a failed batch. Let the daily work determine the order in which you buy the software.',
    'Before buying anything else, ask a colleague to find the returned mug and the approved sample using just the order references. Missing links in those two journeys are your next priorities.',
  ],
}
