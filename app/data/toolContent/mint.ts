import type { ToolContent } from '~/types/toolContent'

export const mintContent: ToolContent = {
  overview: `Mint used to gather account activity in one place so people could review spending, group transactions by category and see how their balances changed. Intuit retired the standalone app. Credit Karma carries some of the ideas forward, but the useful starting point for a former user is a list of the decisions they actually used Mint to make.

## Which budgeting habits survive Mint?

Someone looking at a balance once a week has different needs from someone building an annual report from years of transactions. The first person can start with current accounts. The second may need to preserve old categories, split purchases, cash entries and notes that no longer appear in a bank feed.

An old Mint tutorial can still describe a useful way to categorize expenses, but its signup instructions are obsolete. Intuit points former users to Credit Karma for features including transaction review and net worth tracking.

If you have a saved Mint export, keep an untouched copy before mapping old categories into another budgeting app.

## Reading an old export

Keep a copy of the original file before changing dates or category names. Pick a month for which you still have a statement and compare it with the export. A credit card purchase can appear once as a purchase and again as money leaving a checking account to pay the card. Classifying both as expenses makes the month look more expensive than it was.

Look at the unusual entries first. A refund arriving next month, a transfer between savings accounts and a cash withdrawal are good examples. When comparing replacement apps, see how each one handles those entries and whether you can explain the total without making adjustments outside the app.`,
  sources: [
    { label: 'Mint website', url: 'https://mint.intuit.com/' },
  ],
}
