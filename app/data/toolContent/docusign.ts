import type { ToolContent } from '~/types/toolContent'

export const docusignContent: ToolContent = {
  overview: `A sales contract might need signatures from the buyer and an internal officer in sequence. Try correcting the second recipient after the first has signed. Inspect the final documents and history so the team knows what it will retain outside the service.

## How DocuSign works

Users upload documents — PDFs, Word files, Google Docs, images — and define where signers need to sign, initial, date, or fill fields. The platform automatically tracks status, sends reminders, and captures complete audit trails including signer identity verification, IP addresses, timestamps, and tamper-evident sealing. Every completed agreement includes a certificate of completion accepted as evidence in court proceedings across the United States, European Union, and most other jurisdictions.

The Salesforce integration is deep — sales teams can send documents for signature directly from Salesforce records, with signed documents and audit trails automatically logging back to the correct opportunity, account, or contact. IAM combines DocuSign eSignature with DocuSign CLM (contract lifecycle management), DocuSign Insight (AI-powered contract analytics), and DocuSign Navigator (agreement repository).

Organizations can create reusable templates with predefined fields, signing order, and branding — reducing setup time for common document types from minutes to seconds. Content libraries store standard clauses, terms, and conditions that can be inserted into documents dynamically based on deal parameters.

Offline signing capability lets users sign documents without internet connectivity, with signatures syncing when connection returns. For traveling executives, field sales teams, and remote workers, the mobile experience is production-grade rather than a watered-down version of the web experience.

Admins manage user permissions, enforce signing policies, control branding, and configure data retention. Advanced features include signing certificates, SMS verification for signer identity, and access codes for sensitive documents. API access is available for developers embedding DocuSign into custom applications. The API enables custom signing workflows, embedded signing within applications, and programmatic agreement management.

DocuSign does not create documents — it signs existing files — meaning teams having to build proposals and quotes from scratch should choose PandaDoc instead.`,
  sources: [
    { label: 'DocuSign website', url: 'https://www.docusign.com' },
  ],
}
