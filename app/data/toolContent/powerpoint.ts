import type { ToolContent } from '~/types/toolContent'

export const powerpointContent: ToolContent = {
  overview: `Write the full explanation in the notes and leave the audience one chart and a short takeaway. Rehearse on the machine that will run the presentation. When sharing a screen remotely, confirm the audience sees the slide while the notes remain private.

## How Microsoft PowerPoint works

When a sales team sends a deck to a prospect, a consultant delivers materials to a client, or an executive presents to a board, the recipient can open the file without installing new software or learning new interfaces.

Copilot can generate complete presentations from text prompts, transform Word documents into slide decks, rewrite slide content, summarize long presentations, and suggest design improvements. When users add content to slides, Designer suggests professional layouts, color schemes, and visual treatments based on the content type.

Co-authoring allows multiple users to edit the same presentation simultaneously with real-time updates visible to all participants. Version history preserves previous iterations with the ability to restore earlier versions. Integration with Teams enables presenting directly within meetings with audience Q&A features. SharePoint and OneDrive integration provides storage, sharing, and permission management.

Master slides and slide layouts enable consistent templates across organizations. Speaker notes and Presenter View provide tools for live presentations.

Mobile apps for iOS and Android are strong, offering full editing and presenting capabilities. The mobile experience includes touch-optimized interfaces, offline access, and the ability to present directly from mobile devices with wireless projection support. For traveling executives, sales teams presenting in client offices, and distributed teams, the mobile apps provide necessary functionality without requiring a laptop. Presenter Coach on mobile provides real-time feedback on pacing, filler words, and inclusive language during practice sessions.

Data residency options allow organizations to keep data in specific geographic regions. Integration with Azure Active Directory enables single sign-on and multi-factor authentication.`,
  sources: [
    { label: 'Microsoft PowerPoint website', url: 'https://support.microsoft.com/en-us/powerpoint/training/add-speaker-notes-to-your-slides' },
  ],
}
