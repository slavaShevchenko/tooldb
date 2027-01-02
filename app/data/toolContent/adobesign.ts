import type { ToolContent } from '~/types/toolContent'

export const adobesignContent: ToolContent = {
  overview: `For a standard PDF form, assign each field to the person responsible for it. Open the request from a phone and try completing the form without zooming repeatedly. A signature is easy to place while a long address or required checkbox may be much harder.

## How Adobe Sign works

You can send documents for signature directly from Word, PowerPoint, Outlook, and Teams without leaving the Microsoft environment. An HR manager can send an offer letter from within the Word document they are editing. A sales rep can send a contract from an Outlook email. A project manager can request signatures during a Teams meeting. For Microsoft-centric organizations, this integration quality makes Acrobat Sign feel less like a new tool and more like a natural capability of the existing ecosystem.

You can open PDFs in Acrobat Pro and add signature fields, send for signature, and track status without ever leaving Acrobat. For legal, HR, and finance teams where PDFs are the document format of record, this workflow is more natural than uploading files to standalone platforms like DocuSign. The integration uses Acrobat's existing PDF editing capabilities — you can edit PDF content, add signature fields, and send in a single workflow rather than switching between applications.

Mega Sign is Adobe's bulk distribution feature for high-volume scenarios. Legal teams can send updated terms to entire user bases. Workflow designer enables complex multi-party signing scenarios with conditional routing, parallel and sequential signing, and business rules. For example, a contract might route to legal for review, then to finance for approval, then to executives for signature — with different paths based on contract value or type. The visual workflow designer makes these complex scenarios accessible to non-technical administrators without requiring custom code.

Form data collection extends Acrobat Sign beyond simple signatures into structured data gathering. Recipients can fill form fields — text boxes, checkboxes, dropdowns, date pickers — in addition to signing documents. Collected data exports to CSV or connects to downstream systems via integrations.

## Acrobat-Native Signing

You can sign, send, and track agreements from mobile devices with offline capability. The mobile experience uses Acrobat's mobile PDF capabilities for viewing and editing documents before sending. For traveling professionals and field workers, the mobile experience is production-grade rather than a simplified version of the web experience.

Administrators manage user permissions, enforce branding standards, configure signing policies, and monitor usage across the organization. Agreements automatically sync to Adobe Document Cloud for secure storage and sharing. Adobe Scan mobile app captures paper documents and converts them to PDFs ready for signature. Adobe Experience Manager integration enables signature workflows within content management systems.

As a pure e-signature platform, the interface feels less modern than PandaDoc's or DocuSign's.`,
  sources: [
    { label: 'Adobe Sign website', url: 'https://www.adobe.com/sign.html' },
  ],
}
