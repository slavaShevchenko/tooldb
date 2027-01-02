import type { ToolContent } from '~/types/toolContent'

export const playhtContent: ToolContent = {
  overview: `PlayHT provided text-to-speech tools for turning scripts into recorded speech and for requesting spoken output from an application. Old API examples still circulate. The archived repository is useful for understanding how an earlier project worked, although the availability of the service for new work remains uncertain.

## Maintaining a project that used PlayHT

For a recorded course, the valuable assets are the audio, pronunciation notes and timing of the finished lessons. For an application, the behavior of the integration matters too. A replacement needs to handle long passages, pauses, interrupted requests and the delay before playback begins.

If a production depends on a PlayHT voice, inventory the approved audio files, scripts and usage records before making revisions. An archived client library can explain how an old integration worked, but it does not guarantee that the service still accepts requests.

For new work, verify a complete export before committing to a voice.

## Replacing a voice without rerecording everything

Make a list of the lines that must change. A one-word edit to a tutorial may be cheaper to handle by recording the whole paragraph, since a different voice can sound distracting in the middle of a sentence. Compare it with the surrounding material before approving it.

For an interactive product, use a short sample containing numbers, names and abbreviations from the actual application. Measure how long a listener waits and check how the interface behaves if the audio cannot play. Keep a readable version of the text available while reviewing alternatives.`,
  sources: [
    { label: 'PlayHT website', url: 'https://github.com/playht/text-to-speech-api' },
  ],
}
