import type { BlogPostData } from '~/types/blog'

export const notionVsClickUpVsObsidian: BlogPostData = {
  slug: 'notion-vs-clickup-vs-obsidian',
  image: '/images/blog-image/notion-vs-clickup-vs-obsidian.webp',
  title: 'Notion, ClickUp or Obsidian for project notes?',
  description: 'Follow one product decision from private research to a team brief and an assigned task. Decide which record your team needs to keep.',
  published: true,
  publishedAt: '2026-08-13',
  updatedAt: '2027-01-01',
  content: [
    'A designer interviews three customers about checkout. The team decides to keep guest checkout, and a developer agrees to remove one mandatory field. Six weeks later someone asks why the field was there in the first place.',
    'The question has three possible answers. The interviews contain the customer’s own words. The decision record contains the trade-off the team accepted. The task describes what actually shipped. A search result for “checkout” might return all three, and the newest one may be the least useful to the person asking.',
    '**For private research**, [Obsidian](/tools/obsidian) stores notes as [local Markdown files](https://help.obsidian.md/Files+and+folders/How+Obsidian+stores+data). Link the three interview notes to a short summary. You can reopen the files in another editor, but the team still needs a deliberate way to receive the relevant findings.',
    'Give the notes names you can understand a year later. “Checkout interview 03” works as an identifier, but “Guest checkout failed on the company field” is a better search clue. Keep the participant’s private details out of the team summary. A link to a file on one person’s laptop will mean very little to the colleague who inherits the project.',
    '**For a shared decision record**, put the date, rejected options and reason for the choice on a page in [Notion](/tools/notion). A [Notion database](https://www.notion.com/help/intro-to-databases) can organize decisions by project. Check that the people reading the decision have access to the supporting material they need. Explore [Notion alternatives](/alternatives/notion) if the team struggles to find older pages.',
    'A decision page could read, “We kept guest checkout because two interviewees were buying personal gifts. The company field is still needed for business invoices, so it remains available after buyers choose business billing.” Those two sentences explain both the change and the exception. A screenshot of the new form would explain neither.',
    '**For delivery**, [ClickUp](/tools/clickup) brings docs and tasks together. Give the developer an acceptance check. “A guest can place an order without entering a company name.” Link back to the decision. A team already tracking engineering work elsewhere can keep its existing board or compare [Jira alternatives](/alternatives/jira).',
    '**Where the three approaches diverge.** Obsidian makes sense when one researcher needs to keep writing and linking notes across projects. Notion suits a team that repeatedly asks which decisions apply to the current release. ClickUp is the natural starting place when the group agrees on the decision but routinely loses track of delivery. The choice gets harder when a single team has all three problems.',
    'In that case, pick one authoritative home for the decision. Put a short reference in the other two places. If the team later makes the field mandatory for a particular shipping destination, record the reason beside the earlier exception. Copying a full explanation into three apps creates three versions to reconcile the next time a customer asks.',
    'You can do this with one application. Start with the record you lose most often. When trying [productivity tools](/categories/productivity), ask a colleague to find the original reason after the task is marked complete.',
  ],
}
