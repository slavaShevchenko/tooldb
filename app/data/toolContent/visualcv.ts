import type { ToolContent } from '~/types/toolContent'

export const visualcvContent: ToolContent = {
  overview: `Keep a baseline version with dates and role names, then tailor the opening section for a specific vacancy. After exporting, copy the text into a plain document. Dates and headings should still appear in the intended order, especially in a two-column layout.

## How VisualCV works

VisualCV templates maintain visual distinction while adhering to ATS requirements — proper heading hierarchy, standard section labels, parseable contact information, and appropriate file formats. VisualCV tracks who views your resume, when they view it, how long they spend on each section, and whether they download the document. For active job seekers applying to dozens of positions, analytics identify patterns that inform resume improvements.

Portfolio features extend beyond traditional resumes for creative professionals, consultants, and anyone whose work benefits from visual demonstration. Embed project images, links to live work, case study descriptions, and testimonials alongside resume content in a unified presentation. Custom URLs create professional branded links suitable for email signatures, LinkedIn profiles, and networking conversations.

## Resume Analytics

Drag-and-drop section reordering, customizable color schemes, multiple font options, and adjustable spacing enable personalization within professional boundaries. Import functionality pulls content from existing resumes, LinkedIn profiles, or PDFs to accelerate initial creation rather than requiring manual re-entry of career history.

AI writing assistance helps with content creation for those struggling to articulate accomplishments effectively. Suggest action verbs, quantify achievements, and reframe responsibilities as results-oriented statements that resonate with hiring managers.`,
  sources: [
    { label: 'VisualCV website', url: 'https://www.visualcv.com' },
  ],
}
