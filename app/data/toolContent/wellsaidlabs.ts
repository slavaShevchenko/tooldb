import type { ToolContent } from '~/types/toolContent'

export const wellsaidlabsContent: ToolContent = {
  overview: `A software tutorial that changes every release is easier to maintain when narration is divided into short sections. Keep the approved script and audio version beside each screen recording.

Check how a revised sentence fits the existing video before exporting a whole new lesson.

## How WellSaid Labs works

Each avatar corresponds to a professional voice actor who recorded a controlled session specifically for model training, under a contract that covers AI use. Training modules, product demos, internal communications and explainer video need a voice that holds attention for several minutes without sounding synthetic or over-performed, and that is a specific skill that professional narrators have and that a large library of scraped or lightly-tuned voices often does not.

You paste a script, choose a voice, and control delivery at the level that production actually requires: pronunciation overrides for product names, acronyms, technical terms and personal names; emphasis on specific words; pauses of defined length; pacing per section; and the ability to regenerate a single sentence rather than the whole file. Multiple voices can be used in one project, which supports dialogue formats such as an interview or a two-host explainer. Projects are saved, versioned and shared across a team, so a marketing manager, a scriptwriter and an approver can work on the same asset with a record of what changed. Output exports as standard audio files ready for a video editor.

The workflow and governance features are what justify an enterprise conversation. Team workspaces with roles and permissions let an organisation control who can generate audio and who can approve it. Usage tracking shows which avatars are being used and by whom, which supports both budgeting and the compensation model. An API allows generation to be embedded in internal tools, learning management systems or content pipelines, so a training team can produce audio for a module without a person opening the studio.

Voice cloning from a short recording of someone who did not consent is straightforwardly exploitative, and it has generated litigation and union action. WellSaid's model is that narrators agree to the creation of the avatar and receive ongoing compensation tied to its use. For a company producing public-facing audio, this reduces exposure to a story about how the voice in its advertisement was made, and it aligns with the policies that several large brands and studios have adopted about synthetic performers.

## Production Studio

Resemble AI competes on real-time speech, speech-to-speech transformation and deepfake detection. WellSaid's differentiation is the combination of professional narrator sourcing with an production workflow; it does not try to win on library size or on cloning your own voice.

Because output is metered by renders or downloads rather than by characters, cost forecasting is easier than on character-billed platforms, though heavy iteration on a long script consumes allowance. Real-time conversational synthesis is not the focus, which rules out voice agents and interactive applications. The metered allowance model can feel restrictive for teams that iterate heavily on long scripts.

WellSaid Labs fits learning and development teams producing course audio at scale, corporate communications and internal video teams, product marketing producing demos and explainers, agencies creating client-facing narration where voice provenance is a brief requirement, and enterprises with vendor review processes that care about consent and compensation. It does not fit game studios needing character performance and real-time synthesis, developers building conversational voice agents, creators who want to clone their own voice cheaply, or anyone needing dozens of languages from one platform.`,
  sources: [
    { label: 'WellSaid Labs website', url: 'https://wellsaidlabs.com' },
  ],
}
