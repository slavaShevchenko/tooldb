import type { ToolContent } from '~/types/toolContent'

export const fluxContent: ToolContent = {
  overview: `For a series of catalog backgrounds, choose a particular model version and record the settings behind the first accepted result. Switching variants midway can change the look of the collection and the work needed to prepare each image for publication.

## How Flux works

Flux represents their first major release, benefiting from years of accumulated expertise in diffusion model architecture, training techniques, and optimization. Flux handles text well, producing legible, correctly spelled text in most contexts. A storefront sign, product label, or text on clothing usually renders accurately.

Flux produces images with realistic lighting, accurate anatomy, convincing materials, and detailed textures. Portrait photography, product shots, and environmental scenes render with professional quality. The model handles skin tones, fabric textures, metal surfaces, and natural lighting with fidelity.

Developers can run the model locally, fine-tune on custom datasets, modify the architecture, or integrate into commercial products without licensing fees or restrictive terms. Developers can run Flux locally on their own GPU hardware, deploy to cloud infrastructure (AWS, GCP, Azure), use managed services (Fal.ai, Replicate, Together AI, Hugging Face), or access through the Black Forest Labs API. Local deployment provides maximum control and privacy but requires GPU hardware.

## Local Deployment

Local deployment requirements make Flux accessible to hardware enthusiasts and developers with capable GPUs. Optimization techniques like quantization and FP8 reduce memory requirements further. The model became available on Hugging Face, GitHub, and various inference frameworks within weeks. Community members created custom workflows, fine-tuned models on specific styles, developed user interfaces, and shared optimization techniques.

ControlNet and other conditioning techniques integrate with Flux for precise control. Developers can use depth maps, edge detection, pose estimation, and other conditioning inputs to guide generation. An edge map can preserve specific shapes while generating new content.

As the technology continues evolving rapidly, Flux's combination of quality, openness, and flexibility positions it as a leading choice for developers, researchers, and organizations wanting control over their AI infrastructure.`,
  sources: [
    { label: 'Flux website', url: 'https://bfl.ai/' },
  ],
}
