import type { ToolContent } from '~/types/toolContent'

export const stablediffusionContent: ToolContent = {
  overview: `A studio building a repeatable illustration process should record the precise model revision and settings behind its approved examples. Running locally gives you control over that environment, but someone has to maintain the software and hardware when the project changes hands.

## How Stable Diffusion works

An edge map preserves shapes while generating new content. The inference interfaces offer different approaches to Stable Diffusion usage. Automatic1111 provides a web UI with extensive features and extensions. The model architecture has evolved through multiple versions. SD3 introduced advanced text rendering and architecture improvements. The community continues supporting older versions while adopting newer releases.

You can sell AI-generated art, use it in client work, incorporate it into products, or license it commercially. Early Stable Diffusion models struggled terribly with text in images. Signs, logos, and text elements render more legibly than before, though complex text remains challenging.

Local deployment requires technical knowledge to install, configure, and optimize. Users must understand GPU requirements, model selection, prompt engineering, and workflow optimization.`,
  sources: [
    { label: 'Stable Diffusion website', url: 'https://stability.ai/news-updates/stable-diffusion-3-medium' },
  ],
}
