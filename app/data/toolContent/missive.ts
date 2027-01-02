import type { ToolContent } from '~/types/toolContent'

export const missiveContent: ToolContent = {
  overview: `A support colleague can prepare a refund explanation while finance checks the amount. Keeping the discussion alongside the draft reduces the need to forward long threads between departments.

Agree on who sends the final email so that two people do not answer the same customer.

## How Missive works

Any thread has an internal conversation channel where colleagues can message each other about it, and that channel is visible only to the team. You can ask a question about a customer's request, propose wording for a difficult reply, flag that an account is at risk, or hand a thread over with context, all without leaving the email and without the customer seeing any of it. The internal chat and the external reply are adjacent, so writing the response happens while the discussion is on screen.

Shared inboxes sit alongside personal mailboxes in the same interface. A team connects addresses such as support, sales, billing, careers or press, and everyone with access sees the same queue with the same history. Assignment marks who owns a conversation, labels organise threads, and collision detection shows when a colleague is already writing a reply, which prevents the classic failure of two people answering the same message. Statuses track whether a thread is open, pending or closed. Snoozing defers a conversation to a time or until the customer replies.

Any conversation can generate a task with an assignee and a due date, and tasks can exist independently as a lightweight to-do list for the team. Because a task carries its originating conversation, follow-up work retains context rather than becoming a bare line item.

SMS and MMS, WhatsApp, Messenger, Instagram and live chat via a website widget can be connected, so conversations from those channels arrive in the same interface with the same assignment, chat and task behaviour. For a small business whose customers message on WhatsApp rather than email, this is more valuable than another email feature, and it means one tool covers the whole customer communication surface rather than three.

## Tasks and Channels

Missive has real desktop clients for macOS and Windows and mobile applications for iOS and Android, rather than only a web application in a browser tab. Desktop clients deliver proper notification handling, keyboard shortcuts, offline access and multiple windows, and mobile applications allow a small team to stay responsive without a laptop open. Performance and keyboard-driven interaction are priorities in the design, and the result is an application that feels fast, which matters in a tool people inhabit for hours.

Sending uses the connected account, so messages arrive from the real address with proper authentication rather than through a third-party relay that can harm deliverability. Automation and integration are pragmatic rather than deep. Rules can assign, label, route and notify based on conditions, templates and canned responses handle repeated messages with personalisation tokens, and a public API plus webhooks allow custom integration. There is a directory of integrations, and Zapier covers the long tail.

Front offers broader channel coverage, a deeper and more rules engine, service level agreements with escalation, more mature analytics and reporting, a larger integration marketplace and artificial intelligence features for drafting and summarisation, at a higher per-seat price. Missive offers the internal chat in threads, native desktop and mobile clients, a faster and calmer interface, tasks, and a lower per-seat cost, with less automation depth and weaker governance. Hiver turns Gmail itself into a shared inbox with assignment, statuses and service level agreements for teams that refuse to leave the Gmail interface. Crisp, Tidio and tawk.to are chat-first platforms that add email and knowledge base rather than email-first platforms that add chat. Superhuman is a fast individual email client with some shared features, aimed at personal productivity.

Automation and routing are shallower than Front's, so a complex multi-team distribution model with escalation is harder to express. Service level agreement management, breach escalation and operational reporting are weaker, which matters for a support organisation with contractual response commitments. There is no ticketing abstraction, so a workflow that requires strict lifecycle states, priorities and ownership handoffs across departments is not what Missive is built for. Artificial intelligence drafting and summarisation are less developed than at the leaders. The knowledge base and self-service capability is limited, so ticket deflection requires another tool.`,
  sources: [
    { label: 'Missive website', url: 'https://missiveapp.com/' },
  ],
}
