import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['quickbooks', 'xero', 'freshbooks', 'netsuite'] as const

export const quickbooksVsXeroVsFreshbooksVsNetsuite: ComparisonPageData = {
  slug: 'quickbooks-vs-xero-vs-freshbooks-vs-netsuite',
  title: 'QuickBooks vs Xero vs FreshBooks vs NetSuite',
  description: 'Compare QuickBooks, Xero, FreshBooks and NetSuite through a consulting invoice that includes time, expenses and a deposit.',
  category: ['finance'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'QuickBooks', url: 'https://quickbooks.intuit.com/' },
    { label: 'Xero', url: 'https://www.xero.com/' },
    { label: 'FreshBooks', url: 'https://www.freshbooks.com' },
    { label: 'NetSuite', url: 'https://www.netsuite.com/portal/products/erp.shtml' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Start with the record most likely to go missing, whether that is time worked, money received or an order adjustment.',
  },

  textOverview: {
    title: 'Can you explain a partial payment?',
    paragraphs: [
      'A client pays a deposit, disputes travel expenses and settles the balance next month. The owner and bookkeeper need to agree on what remains open.',
      'A designer preparing the invoice wants to show exactly which hours and travel expenses were billed. A bookkeeper wants to see which balance is still due after the credit. At month end the bank feed might show a smaller deposit because the payment service retained its fee. Those three figures can all be correct.',
      'FreshBooks is useful when the work starts with time entries and reimbursable costs. Try leaving an internal meeting in the project history but off the customer invoice. QuickBooks Online and Xero deserve close attention when the larger job is matching deposits, bills and outstanding amounts across a month. Have the person doing the reconciliation demonstrate how to correct an earlier match without entering a second sale.',
      'NetSuite belongs in the discussion when the same order creates inventory movements, purchasing obligations or entries across business units. An organization that only needs to bill for hours should ask what the added implementation work buys. An organization with two warehouses should ask to see the stock record after a partial return.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Distinguish preparing the invoice from recording what arrived in the bank and what remains outstanding.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'quickbooks': 'Bookkeeping',
          'xero': 'Reconciliation',
          'freshbooks': 'Client billing',
          'netsuite': 'ERP',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'quickbooks': 'Customer invoice',
          'xero': 'Bank statement line',
          'freshbooks': 'Time entry',
          'netsuite': 'Order record',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'quickbooks',
      pros: ['Review payments beside outstanding balances'],
      cons: ['Matching requires clean references'],
    },
    {
      slug: 'xero',
      pros: ['Start with what actually arrived'],
      cons: ['Combined deposits need investigation'],
    },
    {
      slug: 'freshbooks',
      pros: ['Turn work logs into invoice detail'],
      cons: ['Nonbillable hours need clear labels'],
    },
    {
      slug: 'netsuite',
      pros: ['Connect billing to wider operations'],
      cons: ['Setup extends beyond bookkeeping'],
    },
  ],

  textOverall: {
    title: 'Follow the money into the bank',
    paragraphs: [
      'Create a sample invoice for 1,000 with a 300 deposit. Credit 50 in expenses. Ask another user to show why the balance is 650.',
      'If the customer settles the remaining 650 and the processor retains 13, the bank receives 637. The missing 13 is a fee in this example. Treating it as a customer shortfall leaves an unpaid balance on a settled invoice. Ask the demonstrator to trace the customer record, payout statement and bank entry together.',
      'Use a closed month from the old software as a reference and compare customer balances as well as totals. Two offsetting mistakes can leave the headline number looking correct. Ask your accountant which records and reports they need to keep available after a move.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Choose by the starting record. FreshBooks starts close to client work, QuickBooks and Xero suit bookkeeping comparisons, and NetSuite merits a look when orders span departments.',
  },
}
