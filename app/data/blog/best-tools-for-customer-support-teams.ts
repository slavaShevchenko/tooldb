import type { BlogPostData } from '~/types/blog'

export const bestToolsForCustomerSupportTeams: BlogPostData = {
  slug: 'best-tools-for-customer-support-teams',
  image: '/images/blog-image/best-tools-for-customer-support-teams.webp',
  title: 'Support team tools for a smoother shift change',
  description: 'Write a handover note that lets the next agent pick up a difficult case. Then try it in a shared inbox, a ticket queue and live chat.',
  published: true,
  publishedAt: '2026-10-10',
  updatedAt: '2027-01-01',
  content: [
    'A customer has sent three screenshots of the same error. A new agent joins the conversation and asks for a screenshot. That’s a good case to bring to a support software trial.',
    'This usually happens for an understandable reason. The colleague who saw the first screenshot remembers which message it came with. The next agent inherits twenty replies, a customer who has changed the subject line and a promise made in a different window. Good handover notes keep the useful evidence close to the next decision.',
    '**Use a note another person can act on.** “Checkout fails after postcode entry on mobile. Screenshots attached to the 14:10 message. We reproduced it on Safari and asked engineering to check the address lookup. Sam promised a progress update by 17:00 UTC, even if the fix is still pending.”',
    'A note should include the last useful result. “We checked the address” could mean someone compared it with a map, tried it in another browser or asked the buyer to type it again. “The same postcode works in desktop Firefox and fails in mobile Safari” tells the next agent which test would add information.',
    'Try leaving that note in [Help Scout](/tools/helpscout). The [mobile app guide](https://docs.helpscout.com/article/1601-use-the-help-scout-mobile-app) lists separate actions for replying and adding a note. Ask the agent covering the evening shift to find both on a phone. Open the conversation as the next agent and write a reply. Make sure the customer can see your reply and that the internal discussion stays private.',
    'Help Scout’s mobile conversation details include the current assignment and status. Put a recently reassigned case next to an older one that is still waiting for the customer. Ask the person on duty to explain which case needs action first. The answer may depend on the promised update time rather than the time of the latest message.',
    'If engineering needs a separate queue, use [Zendesk](/tools/zendesk) or [Freshdesk](/tools/freshdesk) to rehearse the transfer. Assign the technical investigation to one person and keep a named person responsible for the promised update. Change shifts before the deadline.',
    '**At 16:55 the developer has no fix.** The customer still deserves the promised update. A useful message might say, “We reproduced the problem on an iPhone. The desktop checkout worked in our test. We’ll send the next update by 19:00 UTC.” Record who owns that second deadline before the outgoing agent signs off.',
    '**Now add live chat.** Start a second conversation in [Tidio](/tools/tidio) with the same fictional order number. Time how long it takes to find the first exchange. If the new agent has to ask for the screenshots again, check the search process and customer identifiers before moving inboxes.',
    '**After the fix.** Reopen the original report on the same kind of device, check the exact postcode step and confirm that the order can proceed. Leave the verification result where the next agent can find it. If another customer reports a similar problem tomorrow, support can compare the symptoms with a known case instead of assuming every postcode error shares one cause.',
    'At the next handover, sample five open cases. For each one, the incoming agent should be able to say what happened, what’s pending and when the customer will hear back.',
  ],
}
