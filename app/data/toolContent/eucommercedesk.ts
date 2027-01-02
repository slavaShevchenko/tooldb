import type { ToolContent } from '~/types/toolContent'

export const eucommercedeskContent: ToolContent = {
  overview: `EU Commerce Desk is intended for teams that need to keep track of product information, supplier documents and pending reviews across several markets. A catalog manager may know exactly which item is for sale while the person checking its documentation has a supplier code, a PDF and a list of countries. The software gives those records a common place to meet.

The publisher describes a sequence that starts with the product and the company’s role, then identifies the country and sales channel before organizing requirements, supporting evidence and next actions. That sequence matters because an item can be part of more than one review. An uploaded file may be relevant to some of those decisions and entirely unrelated to others.

## A supplier changes a component

Consider a retailer carrying two sizes of a lamp in three finishes. The supplier replaces a component in the larger model. A filename such as “updated report” gives the person reviewing the catalog little indication of which listings need attention.

Record the supplier reference, the affected product codes and the version described in the new document. Ask the person responsible for the review to confirm which variants it covers. Keep the earlier evidence identifiable so someone investigating a past shipment can reconstruct the decision at the time. A document can be authentic, recent and still refer to the wrong product.

An initial trial should include this kind of change. Uploading a complete folder for one new item is straightforward. Discovering that a supplier update affects only part of an existing range is the test that reveals how much work the system can save.

## From a catalog feed to a review queue

EU Commerce Desk lists connections for Shopify and WooCommerce, an API and scheduled JSON or CSV feeds. If the catalog already lives in a product information system, agree on the identifiers that connect it to supplier records. Decide who reviews an incoming change before a listing is cleared for publication.

Use the workspace to track evidence, responsibility and outstanding questions. A completed software checklist alone cannot establish that a product meets the requirements for a particular sale. Where a decision requires specialist judgment, keep the reviewer’s conclusion and its basis attached to the relevant product version.`,
  sources: [
    { label: 'EU Commerce Desk product details', url: 'https://eucommercedesk.com/' },
    { label: 'EU Commerce Desk website', url: 'https://powercm-software.com' },
  ],
}
