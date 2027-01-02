import type { ToolContent } from '~/types/toolContent'

export const shippoContent: ToolContent = {
  overview: `Shippo gives a merchant a way to compare shipping services and buy a label for a parcel. The merchant still decides what goes in the box and how it is packed. That distinction makes Shippo a candidate for a business that already has a packing bench and wants a better shipping process, while a seller running out of warehouse space has a different problem.

## The difference between finding a rate and fulfilling an order

Weigh a packed order and measure the box before comparing rates. A light item in a large carton can produce a very different quote from the same item in a mailer. Follow a label through cancellation as well as dispatch.

## How Shippo works

Shippo's automation features streamline shipping workflows and reduce manual data entry. The platform can automatically import orders from e-commerce platforms, generate shipping labels based on predefined rules, and send tracking information to customers without manual intervention. Automation rules can be configured based on package weight, destination, product type, or other criteria to apply consistent shipping logic across all orders.

The platform's integrations connect Shippo with the e-commerce platforms and business tools where orders originate. Native integrations with Shopify, WooCommerce, Etsy, eBay, Amazon, and other major platforms automatically sync orders and update tracking information without manual effort. Integration with business tools like QuickBooks, Salesforce, and Slack enables shipping data to flow into existing workflows.

Shippo's international shipping capabilities help businesses expand their market reach globally. The platform automatically generates customs documentation, calculates duties and taxes, and provides international shipping labels for cross-border shipments. The platform's tracking and delivery confirmation features provide visibility into shipment status throughout the delivery process. Shippo automatically tracks packages across all carriers, providing real-time status updates and delivery confirmation.

Shippo's branded tracking pages let businesses maintain brand consistency throughout the delivery experience. The platform's address validation capabilities reduce shipping errors and delivery failures caused by incorrect addresses. Shippo automatically validates shipping addresses against carrier databases, identifying and correcting common errors like missing apartment numbers, incorrect zip codes, or invalid street names. Address validation occurs before labels are generated, preventing wasted shipping costs on undeliverable packages.

Shippo's batch processing features enable efficient handling of high-volume shipping operations. Batch operations can apply consistent shipping rules, carrier selection, and service levels across large groups of packages.

## Label Generation

The platform's returns management capabilities help businesses handle customer returns efficiently. Shippo generates pre-paid return labels that you can print at home, simplifying the return process for both merchants and customers. Return labels can be automatically included with outbound shipments or generated on-demand when customers request returns. For e-commerce businesses where returns are an inevitable part of operations, these returns management features streamline the process while maintaining positive customer experiences.

The platform provides API documentation, SDKs for popular programming languages, and webhook capabilities for real-time shipping events. Developers can build custom shipping workflows, integrate shipping into existing applications, or create specialized functionality not available through the standard interface.

The platform's analytics and reporting capabilities provide insights into shipping costs, carrier performance, and shipping patterns. For data-driven businesses seeking to optimize shipping operations, these analytics provide essential insights for cost reduction and efficiency improvements.

The platform offers support through email, chat, and phone with representatives knowledgeable about shipping logistics and platform capabilities.`,
  sources: [
    { label: 'Shippo website', url: 'https://goshippo.com' },
  ],
}
