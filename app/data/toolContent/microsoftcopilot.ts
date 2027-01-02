import type { ToolContent } from '~/types/toolContent'

export const microsoftcopilotContent: ToolContent = {
  overview: `A meeting organizer can turn a list of topics into a timed agenda. Include the people attending and the decisions they need to make. Access to work documents depends on the account and product configuration, so establish what context the assistant can actually see.

## How Microsoft Copilot works

The Windows integration provides system-level AI assistance throughout the operating system. You can invoke Copilot to perform tasks like adjusting settings, managing files, summarizing documents, answering questions, or getting help with Windows features.

In Word, Copilot generates drafts from outlines or prompts, rewrites sections for clarity, summarizes lengthy documents, and suggests improvements. In PowerPoint, it generates presentations from documents or descriptions, suggests design improvements, and creates speaker notes. In Outlook, it drafts emails, summarizes threads, and suggests responses. In Teams, it summarizes meetings, extracts action items, and answers questions about conversations.

GitHub Copilot extends Microsoft's AI assistant strategy into software development. Developers receive inline code suggestions, chat-based programming help, and codebase-aware responses within their IDEs. Azure Copilot brings AI assistance to cloud infrastructure management. Azure administrators can use Copilot to troubleshoot issues, optimize resources, generate ARM templates, understand billing, and navigate the complex Azure portal.

Microsoft enhances OpenAI's models with Microsoft-specific training data, safety filters, and integration layers that make Copilot more effective within Microsoft applications than generic ChatGPT. The Microsoft Graph integration enables Copilot to understand organizational context. When drafting an email, Copilot can reference related documents or previous conversations.

Microsoft emphasizes that customer data used by Copilot remains within the customer's tenant, isn't used to train models for other customers, and follows Microsoft's existing data protection commitments. Enterprise administrators control what data Copilot can access, can audit Copilot usage, and can disable features as needed.

The administrative controls allow organizations to manage Copilot deployment effectively. IT administrators can control which users access Copilot, what features are enabled, what data sources are available, and how usage is monitored. PowerPoint and Outlook integrations are good but less developed.`,
  sources: [
    { label: 'Microsoft Copilot website', url: 'https://copilot.com/' },
  ],
}
