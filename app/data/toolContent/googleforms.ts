import type { ToolContent } from '~/types/toolContent'

export const googleformsContent: ToolContent = {
  overview: `For a workshop signup, open the form as someone outside your organization before sharing it. Check whether a sign-in prompt appears. Then submit a correction and see how the linked sheet handles it, especially if colleagues have added their own formulas.

## How Google Forms works

Every form response automatically syncs to a Google Sheet in real time, creating a living dataset that updates as responses arrive. Teams can analyze data in Sheets with formulas, pivot tables, and charts.

Drag-and-drop functionality supports standard question types: short answer, paragraph, multiple choice, checkboxes, dropdown, file upload, linear scale, multiple choice grid, date, and time. Forms can be organized into sections with basic conditional logic that routes respondents to different sections based on answers. The simplicity enables anyone to create forms without training but limits sophistication for complex use cases.

Collaborative editing enables multiple users to create and edit forms together in real time, using the same collaboration model as Google Docs and Sheets. Team members can comment, suggest changes, and edit simultaneously. Forms can be shared with specific collaborators or anyone with the link, following Google Workspace permission models.

Google Forms shows response counts, charts for multiple-choice questions, and aggregate statistics. Detailed data lives in the connected Google Sheet for custom analysis. Forms can be shared via link, embedded on websites, or sent via email. Google Workspace you can share forms within their organization using Google's permission system.

For simple branching, section-based logic works; for complex conditional flows, the limitations become apparent. File upload capability allows respondents to submit files as part of form responses. Uploaded files are stored in Google Drive with organized folders per form. For forms requiring file submissions, this native capability is valuable.

Mobile access works through mobile browsers — there are no dedicated mobile apps for form creation or response viewing.`,
  sources: [
    { label: 'Google Forms website', url: 'https://www.google.com/forms/about/' },
  ],
}
