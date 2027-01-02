import type { ToolContent } from '~/types/toolContent'

export const stableaudioContent: ToolContent = {
  overview: `An editor working on an original soundscape may need several effects with similar room character. Compare how easily each take can be trimmed and placed under dialogue without masking speech.

Working directly in a compatible workstation can reduce file transfers, but collaborators need a way to reopen the project later.

## How Stable Audio works

Text to music generates an instrumental track from a written description. Text to audio effects generates short sounds, which is a useful capability for game developers, interface designers and video editors who need a specific texture that does not exist in their sample library and cannot justify commissioning one.

The web tool provides generation history, download in standard formats, and a prompt interface that lets you iterate. There is no piano roll, no stem separation, no mixing console and no arrangement timeline, and that absence is deliberate. Stable Audio is a generation tool, not a digital audio workstation. The expected workflow is that you generate candidates, pick one, and take it into a real editor or a video timeline for trimming, layering, ducking under dialogue and mastering.

Applications include adaptive audio for games that needs a specific mood at a specific length, automated music beds for video at scale, sound design tooling, and product interfaces where a user describes what they want. API usage is billed separately from consumer subscriptions, typically per second or per generation, and the economics need modelling against the alternative of licensing production music per track.

## Sound Effects

Stable Audio's position is: serious prompt-based instrumental music and effects, with a cleaner data provenance story than the vocal-first consumer products, and an API for developers.

Consistency across generations is limited, which makes it hard to produce a coherent set of tracks for one project without a lot of iteration. The model can produce generic results when prompts are vague, and prompting well for music takes practice and vocabulary. Legal certainty about generative audio is still evolving, and the licensing position depends on the vendor's agreements with its data providers as well as on the law in your jurisdiction.

Stable Audio fits video creators and editors who need instrumental beds and effects without a licensing search, game developers building adaptive or placeholder audio, product teams generating interface sounds, advertising and marketing teams that need music quickly with a defensible provenance story, and developers integrating audio generation through an API. It does not fit songwriters wanting vocals, composers who need editable musical material, anyone requiring exact structural control, or organisations that cannot tolerate any residual legal ambiguity about generated content.`,
  sources: [
    { label: 'Stable Audio website', url: 'https://stableaudio.com/pricing' },
  ],
}
