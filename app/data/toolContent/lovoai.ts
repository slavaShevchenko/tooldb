import type { ToolContent } from '~/types/toolContent'

export const lovoaiContent: ToolContent = {
  overview: `Someone opening an old LOVO project may encounter two product names. LOVO Studio was the earlier voice production environment. The company later documented Genny as a broader editor where a creator could prepare a script, generate narration and combine it with visual material and sound. That distinction matters when you are trying to locate an older recording or follow instructions written for a different version of the service.

The help article below describes the product as it was offered. At the time of this review, we could not verify that a new customer could open the editor, choose a voice and complete an export. An old walkthrough or an example recording cannot establish current access. Anyone commissioning new work should confirm those steps before promising a delivery date.

## Revising a video when the original voice may be unavailable

Imagine a training department that needs to change a single price in a five-minute lesson. The script is easy to edit. Matching the original recording can be the harder job. A replacement sentence has to fit the same gap between the introduction of the price and the moment it appears on screen.

Find the clean narration track first. A finished video may also contain background audio, so replacing a few words from the final mix could leave an audible break. If you have the script and the original scene but no separate narration file, recording that whole scene again often produces a more consistent result. Keep the existing clip as a reference for pacing and pronunciation.

## What to keep from a voice project

For each approved lesson, keep the exact script, final audio, original visual assets and caption file together. Add the voice name, language, production date and notes about any words that needed special treatment. Keep the license information from the time of production with those files. Current terms for a different service cannot explain what was agreed for an earlier recording.

For a replacement, ask two people to listen to a short segment without knowing which version is which. Give them a concrete task, such as repeating a reference number or following an instruction. A pleasant voice that consistently obscures a product name may be a poor choice for that particular lesson.`,
  sources: [
    { label: 'Lovo AI website', url: 'https://help.lovo.ai/hc/en-us/articles/21884587405977-What-is-the-difference-between-Genny-and-LOVO-Studio' },
  ],
}
