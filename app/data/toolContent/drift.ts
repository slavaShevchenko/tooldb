import type { ToolContent } from '~/types/toolContent'

export const driftContent: ToolContent = {
  overview: `Salesloft has announced that Drift will retire on January 31, 2027. Its notice says service runs through the end of the customer’s contract or the sunset date, whichever comes first. If your business still relies on Drift, confirm the applicable date with your account owner before scheduling the switch.

Drift was often the first interaction a prospective customer had with a sales team. A visitor might arrive on a pricing page, answer a few questions, be matched to the representative covering their account and book a demonstration. The small chat window was the only part the visitor saw. A replacement can look nearly identical while sending the request to the wrong person.

## Reconstruct the routes before choosing a replacement

Pick three conversations that ended well. One could be a new lead requesting a demonstration, another an existing customer asking about a renewal and a third a visitor looking for support after hours. For each, record the starting page, the information collected, the person who received it and the record created in the CRM.

The differences will tell you what you need to buy. A company with one sales calendar and a separate support desk may get by with a booking form and a clear link to support. A company with named account owners and regional coverage needs to establish how the new system recognizes an existing account and what happens when the assigned representative is unavailable.

## Switching without losing the next conversation

Ask Salesloft which records you can export, what happens to past conversations and how long each export remains accessible. Keep only the history your organization needs and is entitled to retain. Save an explanation of the routing decisions alongside the configuration. The team rebuilding them may never have seen the original playbooks.

Before removing the old widget, try the new route from a phone, a browser with no existing session and an account already known to sales. Check the resulting calendar invitation and CRM entry. Then take the chat service out of the picture entirely and try contacting the company from the same page. A working email address or request form gives visitors a way through if the handover takes longer than expected.`,
  sources: [
    { label: 'Drift website', url: 'https://help.salesloft.com/s/article/Drift-Sunset-FAQ' },
  ],
}
