import type { ToolContent } from '~/types/toolContent'

export const kreaaiContent: ToolContent = {
  overview: `When a client has yet to choose an art direction, make several stills before spending time on movement. Select the composition together, then see how it translates to video. This keeps a change of palette from turning into a full round of video revisions.

## How Krea AI works

Krea AI occupies a distinctive position in the AI image generation landscape by prioritizing speed, iteration, and creative exploration over final production quality. The platform's real-time generation capabilities — producing images in under a second as you type prompts — enable rapid creative experimentation that slower generators can't match.

Krea uses techniques like progressive rendering, model distillation, and specialized hardware acceleration to achieve sub-second generation times. You can upload low-resolution images and enhance them with AI upscaling, improving detail, clarity, and sharpness. Old or damaged photographs can be restored, removing scratches, fading, and artifacts.

Users work on a multi-layer canvas where they can generate multiple images, arrange them spatially, edit individual elements, and composite them together. Style control through sliders provides fine-grained direction without complex prompting. Rather than crafting detailed text prompts for every nuance, users adjust sliders controlling aspects like stylization strength, detail level, color palette, composition rules, and artistic references.

## Real-Time Generation

You can generate an image, select regions needing improvement, and regenerate those specific areas while preserving the rest. The workflow mirrors how designers actually work — iteratively improving compositions rather than perfecting them in single attempts.

The platform's API access enables integration into other creative tools and workflows. Developers can build Krea generation into design applications, websites, or custom tools. The speed optimizations sometimes produce results with minor artifacts, inconsistent details, or quality variations between generations of the same prompt.

Community features are developing but less established than platforms like Midjourney's Discord community or Civitai's model-sharing ecosystem. You can share generations and browse community galleries, but the social and collaborative aspects are still maturing. As the platform grows, community features will likely expand.`,
  sources: [
    { label: 'Krea AI website', url: 'https://krea.ai' },
  ],
}
