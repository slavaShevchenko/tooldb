import type { ToolContent } from '~/types/toolContent'

export const soraContent: ToolContent = {
  overview: `OpenAI discontinued the Sora web and app experiences on April 26, 2026, and the Sora API on September 24, 2026. A web project linked to a Sora creation and an application that requested video from the API can therefore have separate problems. One needs the actual media file. The other needs a new way to produce it.

For a filmmaker or editor, the first question is how much of the original project survives outside the service. A finished export, an editing timeline, an original input image and a saved prompt each preserve a different part of the work. A prompt may explain the intention of a shot, but it cannot stand in for the frames already approved by a client.

## Recovering an edit

OpenAI’s closure notice describes a sunset page with an export request and an email notification when the export is ready. Check the notice for current availability and any deadline associated with your account. The same guidance warns about permanent deletion. Do not promise recovery until you have opened the downloaded material.

Make a copy of the editing project and inspect it with the original service unavailable. Mark any offline clips and look for local originals, proxies, previous review exports and files shared with collaborators. A low-resolution preview can establish the timing of a shot even when it cannot supply the final image quality.

Consider a product introduction that used a three-second generated transition. If the approved sequence exists in a finished master and the only requested change is to a title later in the film, you may be able to preserve that section intact. Recreating the transition would otherwise introduce a continuity problem the client never asked you to solve.

## Choosing a replacement for new footage

Write down what the missing shot has to accomplish. Include the first and last frame, the duration available in the edit, the direction of movement and the part of the picture where captions will sit. Test the replacement in context with the neighboring shots.

For a software integration, run a complete job from submission through download and playback. Check how the new provider reports a failed request, what happens when processing takes longer than usual and how the file reaches your own storage. Compare the cost of usable footage after revisions, keeping old billing and credit questions separate from the replacement decision.`,
  sources: [
    { label: 'Sora website', url: 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation' },
  ],
}
