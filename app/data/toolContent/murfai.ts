import type { ToolContent } from '~/types/toolContent'

export const murfAiContent: ToolContent = {
  overview: `Murf provides a browser-based studio for producing narration and speech services that developers can connect to software. The distinction matters because a recorded lesson and a spoken interaction have different definitions of a successful result.

A recorded tutorial needs precise timing. A phone assistant needs to start talking promptly and handle pauses. For narration, line up the voice with the screen recording before committing to a script. For an app, measure the wait from the end of a question to the first audible word.

## Lining up a tutorial

Murf Studio puts blocks of voice, visual media and background audio on a timeline. A practical way to prepare a project is to divide the script at the points where something on screen changes. Give the instruction to open a menu its own block, leave room for the pointer to move, then explain the option the viewer should choose.

Imagine a lesson on entering a delivery address. The narrator says “Choose your country” as the menu opens. A short silence lets the viewer find the entry before hearing the next instruction. Generating the whole paragraph in one pass can make that pause awkward to add. Working in smaller blocks gives you more control when the design changes and the recording needs another two seconds.

A separate preview of one block is handy for pronunciation. The full preview answers a different question. Does the instructor sound as if they have changed pace halfway through the explanation? Listen across the boundaries of blocks and check the volume against any music or sound from the recorded application.

## Speech in an application

A developer evaluating a voice API needs a sample that resembles the actual exchange. Take a delivery assistant reading a reference number followed by an estimated arrival time. A listener should be able to write down the number and recognize which part of the sentence gives the time. A natural reading of a product description tells you very little about that task.

Record the delay through the entire application, including the time spent looking up the order and preparing the answer. Measure the first request after a quiet period as well as a series of consecutive requests. If the delay happens before the text reaches the speech service, changing the voice will do little to improve the call.

## Planning a production budget

For recorded material, count the languages, editorial changes and replacement sections you expect in a typical month. Compare the studio’s output options and the usage rights that apply to your intended audience. For an application, estimate traffic using actual conversation lengths and check how retries are charged.

A team publishing a handful of internal lessons can learn a great deal from finishing one three-minute video. Keep the script and media files together, then ask a second editor to revise one screen. The cost of the next update often determines whether the workflow lasts.`,
  sources: [
    { label: 'Murf AI website', url: 'https://murf.ai' },
    { label: 'Murf Studio workspace and timeline', url: 'https://help.murf.ai/murf-studio-basics' },
  ],
}
