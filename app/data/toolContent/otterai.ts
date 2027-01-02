import type { ToolContent } from '~/types/toolContent'

export const otteraiContent: ToolContent = {
  overview: `In a research interview, label the speakers and check quotations against the audio before publishing. A transcript helps locate passages quickly, but a missed negative can reverse a statement. Get permission before recording and agree who can read the notes.

## How Otter.ai works

During Zoom, Google Meet, and Teams meetings, the OtterPilot assistant joins automatically and streams transcription to users' screens in real time. Speakers are identified by name, punctuation is applied automatically, and you can highlight important moments, add comments, or insert screenshots while the meeting continues. For journalists conducting interviews, lawyers in depositions, and researchers in focus groups, this real-time capability is transformative.

OtterPilot is the platform's automatic meeting capture feature. Once connected to calendar accounts, OtterPilot automatically joins scheduled Zoom, Google Meet, and Teams meetings to record and transcribe without manual intervention. The assistant appears as a participant in meetings, recording audio and generating transcription that becomes available immediately after meetings end.

Otter.ai handles multiple speakers, accents, and technical vocabulary reasonably well, though accuracy degrades with background noise, overlapping speech, or poor microphone quality. Speaker diarization — identifying who said what — is generally accurate for 2-4 speaker meetings but can struggle with larger panels or rapid speaker transitions.

Otter Live Notes extends the platform beyond virtual meetings to in-person conversations. The mobile app can record and transcribe face-to-face meetings, interviews, lectures, and phone calls without requiring a video conferencing platform. The mobile transcription quality is comparable to virtual meeting transcription, with the same speaker identification and real-time visibility.

Researchers use it for focus group and interview documentation. Lawyers use it for deposition and client meeting records. Students use it for lecture capture and study material creation. Podcasters use it for episode transcription and show notes.

## AI Chat & Summaries

All transcriptions are indexed and searchable by keyword, speaker, or date. You can organize recordings into folders, tag important moments, and create shareable links for specific segments. The search function works across the entire transcription library, so you can find references to specific topics, clients, or projects across months of recorded conversations.

After each meeting, Otter generates automated summaries highlighting key discussion points, decisions made, and action items assigned to specific people. The AI identifies follow-up tasks and organizes them into shareable lists. The per-minute model means costs scale directly with usage, which can surprise teams with heavy meeting schedules.

Integrations cover major business tools including Salesforce, HubSpot, Zapier, Dropbox, and Google Drive. The integration ecosystem is smaller than Fireflies.ai's but covers the essentials for most business workflows. Live transcription works on mobile, so you can record and transcribe in-person meetings, phone calls, and voice memos. Offline mode allows recording without connectivity with transcription processing when connection returns.

Otter.ai is strong at general transcription but lacks the conversation analytics depth of Fireflies or the sales intelligence of Gong.`,
  sources: [
    { label: 'Otter.ai website', url: 'https://otter.ai' },
  ],
}
