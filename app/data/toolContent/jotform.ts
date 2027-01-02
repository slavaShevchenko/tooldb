import type { ToolContent } from '~/types/toolContent'

export const jotformContent: ToolContent = {
  overview: `An equipment request may need a receipt, manager approval and a copy for finance. Try submitting a large attachment from a phone. After approval, ask the requester to correct the amount and follow the change through each destination.

## How Jotform works

Templates span lead generation, event registrations, order forms, application forms, feedback surveys, employee onboarding, rental agreements, donation forms, and specialized forms for industries including healthcare, real estate, education, and nonprofits. Each template is fully customizable — teams can start from a template and adapt to their brand and specific requirements.

Forms can collect payments as part of submissions — for event registrations, course enrollments, product orders, donations, or service fees. PDF generation automatically converts form submissions into branded PDF documents. Teams can design PDF templates that match corporate branding, with form responses populating fields automatically. Generated PDFs can be emailed to respondents, stored for records, or downloaded.

Approval workflows enable routing form submissions through multi-step approval chains. Jotform Approvals provides a visual builder where teams design approval flows — for example, an expense report form routes to manager approval, then finance approval, with automated email notifications at each step. Approved submissions can trigger downstream actions like PDF generation or system updates.

## Drag-and-Drop Builder

The drag-and-drop form builder offers extensive field types and customization. Fields include standard inputs, file uploads, signatures, payments, calculations, and conditional fields. Forms can be styled with custom colors, fonts, and images to match brand identity. Conditional logic shows or hides fields based on previous answers. The builder is accessible to non-technical users while offering sufficient depth for complex forms.

Forms can show different questions based on responses, calculate totals from numeric inputs, and route submissions based on criteria. For forms requiring dynamic behavior, Jotform's conditional logic provides the flexibility needed. Mobile apps for iOS and Android enable form creation, editing, response collection, and offline form filling.

Analytics are sufficient for business workflow management but lack the statistical depth of SurveyMonkey for research. Brand customization is less extensive than Typeform's design-forward approach.`,
  sources: [
    { label: 'Jotform website', url: 'https://www.jotform.com' },
  ],
}
