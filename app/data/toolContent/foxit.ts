import type { ToolContent } from '~/types/toolContent'

export const foxitContent: ToolContent = {
  overview: `A contract with a scanned appendix is a better sample than a clean one-page PDF. Try correcting a name, moving the appendix and returning comments to a colleague who uses another reader. Inspect the result for shifted lines and missing annotations.

## How Foxit PDF Editor works

Foxit PDF Editor serves individuals, businesses, and enterprises needing advanced PDF capabilities beyond basic viewing — editing, signing, securing, converting, and collaborating on documents. The core PDF editing capabilities match Adobe Acrobat's functionality for most professional use cases. Edit text and images directly in PDFs with formatting preservation, rearrange pages through drag-and-drop interface, add headers and footers, insert watermarks, and manage document properties. The editing experience feels natural rather than constrained, contrasting with lesser PDF tools that offer only annotation overlays rather than true content modification.

Signature workflows support sequential and parallel signing, reminder notifications, and audit trails documenting every action. Integration with popular cloud storage services enables signature requests directly from document repositories. Traditional redaction requires identifying sensitive information visually and manually covering it — a process prone to oversight errors that can expose confidential data.

Redaction permanently removes sensitive content rather than merely covering it visually.`,
  sources: [
    { label: 'Foxit PDF Editor website', url: 'https://foxit.com' },
  ],
}
