import type { ToolContent } from '~/types/toolContent'

export const stockandmarginContent: ToolContent = {
  overview: `A bestselling item can be the wrong product to reorder. It may sell quickly on one marketplace because the merchant subsidizes shipping, or appear profitable because the supplier’s latest price has yet to reach the sales report. Stock & Margin brings orders, product costs, marketplace fees and stock coverage into the same calculation so purchasing and finance can examine the trade together.

The useful figure here is the amount an order contributes after the costs assigned to that sale. It answers a narrower question than the bottom line of a business. If rent, staff time and other overheads are missing from the calculation, the remainder still has to cover them.

## Two ways to sell the same item

Suppose a shop sells a bag for €50. The bag costs €24, marketplace fees come to €7 and the seller spends €6 on packing and delivery. That leaves €13 before other expenses. On a second channel the selling price is €47, the product cost is unchanged, fees are €3 and fulfillment costs €4. The cheaper sale leaves €16.

Now consider available inventory. If there are twelve bags left and a new shipment is three weeks away, the higher selling price is a poor reason on its own to direct the remaining units toward the first marketplace. Look at demand, the cost of a return and any delivery commitments before deciding where to allocate the stock.

## Getting the inputs right

The vendor describes connections for Shopify and WooCommerce as well as an API and JSON or CSV feeds. A shop using different product codes in its store and warehouse should reconcile those codes first. A pack of three sold as one item is a useful test of whether revenue and stock movement refer to the same quantity.

Pick an order your bookkeeper has already reconciled. Follow it from the store through the marketplace settlement and compare each deduction with the figure in the software. Repeat with a partial refund. If a number differs, find out whether the feed supplies a gross amount, a payout after fees or another measure. Resolving that distinction on a single order is easier than explaining it after a month of purchasing decisions.`,
  sources: [
    { label: 'Stock & Margin product details', url: 'https://stockandmargin.com/' },
    { label: 'Stock & Margin website', url: 'https://powercm-software.com' },
  ],
}
