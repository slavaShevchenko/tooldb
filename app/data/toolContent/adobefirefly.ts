import type { ToolContent } from '~/types/toolContent'

export const adobefireflyContent: ToolContent = {
  overview: `A designer planning a seasonal campaign can compare background concepts before booking a shoot. Keep product photography and approved lettering separate from generated scenery. A striking mockup can still distort a label or introduce details the product does not have.

## How Adobe Firefly works

Adobe even offers content credentials (based on the C2PA standard) that embed provenance information into generated images, providing transparency about how content was created. The generative fill capability sets Firefly apart from pure text-to-image generators. Rather than creating images from scratch, generative fill lets designers add, remove, or replace specific regions of existing images using text prompts. A designer can select a region and type "add a vintage red telephone" or "remove the distracting power lines" with photorealistic results.

Photographers and designers frequently need to extend backgrounds or create room for text overlays. Firefly analyzes the existing image and generates continuation that matches lighting, perspective, texture, and style. Text-to-image generation in Firefly has matured since initial release. The current models produce photorealistic images, stylized illustrations, 3D renders, and vector-style graphics based on prompt specifications. Style references allow uploading an example image that Firefly uses as a style guide for generation.

In Photoshop, Firefly powers generative fill, generative expand, text-to-image, and AI-powered object removal. In Illustrator, it generates editable vector graphics rather than raster images — a advantage for logo designers, icon creators, and brand designers. In Adobe Express, Firefly powers social media templates, quick edits, and content generation for marketers without design expertise.

## Custom Models

Organizations can train custom models on their own brand assets, product photography, and visual guidelines. A fashion brand can generate model photography in their signature style. A food company can generate product shots consistent with their packaging aesthetic. A media company can generate illustrations matching their publication's visual identity.

The Firefly web app serves as an accessible entry point for users without Creative Cloud subscriptions. It provides streamlined access to text-to-image, generative fill, text effects, and vector generation without requiring Photoshop or Illustrator. Every generated image includes embedded metadata indicating it was created with AI, which model generated it, when it was created, and any edits applied.

Text effects generation lets designers apply AI-generated textures and styles to typography. You can create lettering that looks like it's made of flowers, fire, metal, water, or any material imaginable.`,
  sources: [
    { label: 'Adobe Firefly website', url: 'https://firefly.adobe.com' },
  ],
}
