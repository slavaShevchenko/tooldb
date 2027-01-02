import type { ToolContent } from '~/types/toolContent'

export const valukeeContent: ToolContent = {
  overview: `Valukee brings two parts of post-purchase support into the same account. Its returns module is aimed at exchanges and returned goods. The disputes module covers cases where a payment is challenged. The publisher offers the modules separately or together, which makes the decision depend on where work currently falls between teams.

A return begins with a product. The customer may need a replacement size, a shipping label or an answer about when a refund will arrive. A payment dispute begins with a transaction. The person responding may need the original order, a record of delivery, the conversation with the buyer and an explanation of any money already returned. Sometimes both teams are working on the same purchase without knowing it.

## Following a single order through both queues

A customer sends an item back and opens a payment dispute before the refund arrives. Recreate that sequence with dummy records. Whoever reviews the dispute needs the return tracking number and refund history before taking another action.

Now make the case a little harder. The order contained two coats and only one came back. A note that says “refunded” is ambiguous. The person handling the dispute needs the item, amount, date and transaction reference. A warehouse receipt alone cannot establish whether a payment was actually reversed.

Ask for a demonstration that starts with the original order number. Follow it to the returned item, the exchange decision and the payment record. Find out which steps happen in Valukee and which still require the store or payment provider. That distinction matters if a staff member is expected to update a case while talking to a customer.

## When one module may be enough

A shop with frequent size exchanges and almost no payment disputes might start with returns. A seller of digital goods may have the opposite problem. For a business considering both, take an ordinary month of resolved cases and count how often a colleague had to ask another team for evidence.

Before changing systems, confirm compatibility with the actual sales channels and processors you use. Check how attachments, staff access, deadlines and previous case records carry over. The public listing identifies the two modules, but the connections available on a specific account should be confirmed directly. Paying for a shared view only makes sense if the people handling the order can retrieve the details they currently spend time searching for.`,
  sources: [
    { label: 'Product overview', url: 'https://valukee.com/suite' },
    { label: 'Valukee website', url: 'https://powercm-software.com' },
  ],
}
