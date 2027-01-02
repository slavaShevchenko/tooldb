import type { ToolContent } from '~/types/toolContent'

export const kuberaContent: ToolContent = {
  overview: `A household with accounts in two countries can use a combined view to spot changes that are hard to see on separate statements. Note the valuation date for manually tracked assets. A recent market price beside an old property estimate can make the total look more precise than it is.

## How Kubera works

The manual-first philosophy distinguishes Kubera from automatic tracking tools. Rather than relying on API connections that sometimes break or show inaccurate data, Kubera encourages manual value updates for illiquid assets like real estate, private investments, and collectibles. Users control exactly when and how valuations update, preventing misleading net worth fluctuations from bad data.

Users input property addresses, purchase prices, mortgage balances, and current estimated values. The platform tracks equity buildup over time as mortgages pay down and property values appreciate. For real estate investors managing multiple properties across different markets, this centralized tracking provides portfolio-level visibility that property management software typically lacks.

## Historical Net Worth

Kubera connects to major exchanges and wallets, tracking Bitcoin, Ethereum, and altcoins across multiple platforms. For crypto investors with holdings distributed across cold storage, exchange accounts, DeFi protocols, and NFT collections, Kubera provides unified visibility into total crypto allocation without logging into dozens of platforms separately.

Private equity investments, venture capital positions, hedge fund allocations, angel investments, and startup equity often lack easy tracking solutions. Assets and liabilities appear together, showing true net worth rather than just asset totals. Net worth graphs show how wealth grows through market appreciation, savings contributions, and debt paydown. Allocation charts reveal how portfolio composition shifts over time — perhaps increasing crypto allocation, decreasing cash holdings, or building real estate equity.`,
  sources: [
    { label: 'Kubera website', url: 'https://www.kubera.com' },
  ],
}
