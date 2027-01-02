import type { ToolContent } from '~/types/toolContent'

export const payhipContent: ToolContent = {
  overview: `A teacher might sell a single revision pack and a subscription to new exercises. Explain whether past downloads remain available after cancellation and test that behavior with a customer account.

## How Payhip works

Sellers get a store builder rather than just a checkout link. A Payhip store has a home page, product pages, category pages, an about page and a blog, all editable through a section-based editor with theme choices, color and font controls, and custom CSS. Products can be arranged into collections, and the storefront is responsive by default.

Files of any type can be attached to a product, with delivery on payment, download limits, expiry windows and optional PDF stamping that prints the buyer's details onto each page to discourage file sharing. Video can be streamed instead of offered as a download.

Courses are a first-class product type rather than a bundle of files. A course contains sections and lessons, and lessons can hold video, text, embedded content, downloadable resources and quizzes. Lessons can be released all at once, dripped on a schedule from the purchase date or from a fixed date, or gated behind completion of the previous lesson. Students get their own dashboard with progress tracking.

Physical products are supported with inventory counts, variants, shipping rates by region and weight, and order management, which makes Payhip usable for a small merchandise or print operation running alongside a digital catalog.

Checkout accepts cards through Stripe and payments through PayPal, with Apple Pay and Google Pay available where the connected account supports them. Sellers are paid directly into their own Stripe or PayPal account rather than waiting for a platform payout cycle, which is a meaningful difference from marketplace-style platforms that hold funds. Payhip also acts as the merchant of record for VAT purposes on digital goods, calculating and remitting European Union and United Kingdom VAT on the seller's behalf and providing the corresponding invoices.

Sellers create coupons with percentage or fixed discounts, usage limits and expiry dates. Cross-sell and upsell offers can be attached to products, and order bumps appear at checkout. An affiliate system lets a seller recruit affiliates, set commission rates per product, generate tracking links and pay out automatically. Facebook Pixel and Google Analytics can be added for conversion tracking, and product pages expose editable SEO titles and descriptions with automatic sitemaps.

Design flexibility is real but shallow next to a full site builder, and there is no app marketplace, so extending behavior means custom CSS, the API or an integration from the supported list. Analytics report sales, traffic and conversion but not much beyond that.

Payhip fits an individual creator or a two-person business selling ebooks, presets, sample packs, sewing patterns, templates, fonts, courses, coaching, memberships, software or a small line of physical goods.`,
  sources: [
    { label: 'Payhip website', url: 'https://payhip.com/' },
  ],
}
