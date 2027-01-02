import type { ToolContent } from '~/types/toolContent'

export const elevenlabsContent: ToolContent = {
  overview: `ElevenLabs offers text-to-speech generation for recorded material and voice technology for interactive applications. A small production team can use Studio to turn an approved script into narration, check the reading and replace passages as the script changes. A developer can integrate speech into an application through an API. Choosing a voice is only the first decision in either case.

## How a voice holds up over a full lesson

A polished first line can hide an awkward paragraph. For a training course, try a passage that mixes a product name, an acronym and a date. Then regenerate a sentence in the middle and listen to the join. Consistency matters when a course changes every quarter.

There’s a difference between the spelling a reader expects on a slide and the sound you want from the narrator. A technical course may contain a model number, a code library and a company whose name looks like an ordinary word. Studio’s Pronunciations Editor lets you define rules in a dictionary linked to a project. A correction can then apply to later occurrences without changing the displayed name throughout your source material.

Keep a short list of approved readings alongside the editorial guide. Ask the person responsible for a product to listen to its name in a sentence. A correct sound in isolation can become hard to recognize at the speed of a full paragraph, especially when it follows another unfamiliar term.

## A practical way to manage revisions

Consider an onboarding course in which the software vendor has changed the name of a menu. The screen capture needs updating, the spoken instruction needs a new sentence and the captions have to match both. Keep the approved script and audio divided into sections that follow the actions on screen. Leaving a little space between sections makes it easier to replace the affected part without moving the whole lesson.

For translated material, ask a fluent reviewer to listen while watching the actual video. A sentence may sound convincing while directing the viewer to a label that has a different translation in the application. Check the duration too. A longer instruction may still be playing when the next action starts.

## When a generated voice is a good fit

Short explainers, drafts and training material with regular updates are reasonable places to start. For an interview or a performance where the speaker’s own timing carries meaning, recording that person may be the better production choice. Use voices and source recordings you have permission to use and confirm the applicable publication rights before release.

Price the work from a small finished sample. Note how many attempts it took to produce an acceptable minute and which settings the editor used. A plan that looks ample for one straight reading can become restrictive when several reviewers request changes and each market needs its own version.`,
  sources: [
    { label: 'ElevenLabs website', url: 'https://elevenlabs.io' },
    { label: 'Pronunciation rules in ElevenLabs Studio', url: 'https://elevenlabs.io/docs/help-center/product/studio/studio/how-do-i-use-the-pronunciations-editor-in-studio' },
  ],
}
