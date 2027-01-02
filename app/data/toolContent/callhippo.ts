import type { ToolContent } from '~/types/toolContent'

export const callhippoContent: ToolContent = {
  overview: `Before advertising a local number, use a test line to call in both directions. Check what number the recipient sees and whether a callback reaches the right team. Number availability and documentation can differ by country.

## How CallHippo works

CallHippo's Smart Call Routing engine directs incoming calls based on configurable rules including agent skills, availability windows, time zones, and custom criteria specific to your business. The routing configuration uses a visual interface accessible to operations teams without telecom expertise.

The AI analytics layer provides automatic transcription, sentiment analysis, and conversation summaries across every call. Managers can review call highlights without listening to full recordings, identify trends across the team, and surface specific coaching moments.

Calls log automatically with contact details, call recordings, and transcripts synced directly into your existing workflow. The Power Dialer automates outbound sequences with local presence numbers and voicemail drop. Add-ons like advanced AI analytics, transcription, and Spam Watch are available separately, so teams can customize their stack without paying for unused capabilities. For budget-conscious teams that need professional telephony without enterprise complexity, CallHippo delivers strong value.`,
  sources: [
    { label: 'CallHippo website', url: 'https://callhippo.com' },
  ],
}
