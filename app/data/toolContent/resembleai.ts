import type { ToolContent } from '~/types/toolContent'

export const resembleaiContent: ToolContent = {
  overview: `A media team reviewing an incoming recording can combine a detection result with source history and confirmation from the person who submitted it. A model score alone is insufficient to establish authenticity.

Watermarking material the team creates is a separate task from assessing an unknown file.

## How Resemble AI works

On the generation side, the core product is voice cloning. A speaker records a set of prompts, giving informed consent, and the system builds a neural voice model that can then speak arbitrary text in that voice.

Speech-to-speech is the capability that separates Resemble from a pure text-to-speech vendor. It is used for localising a spokesperson into other languages while keeping their delivery, for giving a consistent character voice to interactive media and games, for accessibility where a person who has lost their voice can speak with a synthetic version of it, and for live production where re-recording is impractical.

For a company producing training material, product videos or advertising across markets, this collapses the cost of dubbing, though it does not remove the need for native-speaker review of translation and delivery. The API and developer surface covers streaming synthesis, webhook-driven batch generation, voice management and the detection endpoints.

## Deepfake Detection

Resemble developed a watermarking approach that embeds an inaudible signal into generated audio, allowing its own output to be identified as synthetic with high confidence. Watermarking only works on audio you generated, so detection is the part that addresses hostile use: a fraudster cloning an executive's voice to authorise a payment will not carry your watermark. Combining both gives an organisation a way to authenticate its own synthetic output and to challenge someone else's.

On the defensive side, Resemble competes with dedicated deepfake detection vendors and with the detection features that some larger platforms are adding. Detection products are often sold separately from generation, and buyers should be clear about which capability they are licensing, since the two have different value propositions and different price drivers.

Cloning quality is bounded by recording conditions, and a poor source produces a poor voice no matter the model. Emotional range in cloned voices can be narrower than in the original speaker, for subtle delivery. Real-time speech-to-speech introduces latency and requires decent audio input; on a bad connection the experience degrades. Multilingual cloning retains accent characteristics that may or may not be desirable, and native-speaker review remains necessary.`,
  sources: [
    { label: 'Resemble AI website', url: 'https://www.resemble.ai' },
  ],
}
