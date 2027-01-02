import type { ToolContent } from '~/types/toolContent'

export const chatgptContent: ToolContent = {
  overview: `A customer announcement sounds like an easy writing assignment until the first draft promises a delivery date nobody approved. Give ChatGPT the release notes, the audience and the few details that are settled. Ask it to list missing facts before writing the announcement. That first list may be more useful to the project owner than the copy.

A conversation gives you room to change one decision at a time. Ask for a shorter version for the app, then an email that explains what existing customers have to do. Compare the dates and commitments in both. A change in tone should leave the substance intact.

## Working through a spreadsheet

For a different kind of task, try a small CSV of support requests. Give each row a ticket ID, an opening date, a category and a resolution date. ChatGPT can use Python to analyze the file and plot the results. Explain how your team counts tickets before asking for a chart.

Suppose a customer reopened an old ticket twice. Counting rows, unique ticket IDs and new requests may give three different totals. Ask to see the calculation and compare it with a handful of records you can check yourself. A chart with a smooth upward line can hide a change in how the data was recorded.

## What to keep after the conversation

Save the original brief, any useful calculation and the version a colleague approved. If the same report is due next month, turn the counting rules into a short set of instructions and try them against a file with a known result.

For a recurring report with fixed rules, a spreadsheet formula or a small script may be easier to maintain. ChatGPT is particularly useful while the question is still changing and you are deciding which calculation belongs in that report.`,
  sources: [
    { label: 'Analyzing uploaded data', url: 'https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt' },
    { label: 'ChatGPT website', url: 'https://chatgpt.com/overview/' },
  ],
}
