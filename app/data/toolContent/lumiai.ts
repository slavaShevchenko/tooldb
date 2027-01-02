import type { ToolContent } from '~/types/toolContent'

export const lumiaiContent: ToolContent = {
  overview: `A short product teaser might need a wide establishing shot and two close-ups. Decide which details must carry across all three before generating footage. Cutting between attractive clips can reveal shifting labels, inconsistent lighting or a moving background.

## How Luma AI works

The output quality features realistic motion, coherent lighting, and professional camera work that makes generated video suitable for creative projects beyond casual experimentation. The photorealistic quality of Dream Machine output distinguishes it from earlier AI video generators. Previous tools frequently produced jittering motion, warping artifacts, or physics-defying transformations. Dream Machine generates smooth, natural movement with realistic lighting changes and intentional camera behavior.

Image-to-video transformation converts static photographs into dynamic content. Users upload images and Dream Machine animates them with appropriate motion — landscapes gain subtle cloud movement, portraits gain blinking and slight head movement, products gain camera movement revealing different angles.

Using neural radiance fields (NeRF), you can capture real-world scenes as interactive 3D models by recording smartphone video. The technology analyzes the video from multiple angles and reconstructs a 3D representation that you can explore from different viewpoints.

Neural radiance fields work by learning the 3D structure and appearance of scenes from 2D video. The AI understands depth, geometry, lighting, and materials, creating a representation that renders convincingly from novel viewpoints. You can walk around captured objects, view scenes from angles not present in the original video, and explore spatial relationships.

## Dream Machine Video

The mobile experience is optimized for touch interaction and field work rather than extended desktop sessions. The platform's API access enables integration into other creative tools and workflows. Developers can build Luma capabilities into video editing software, 3D modeling tools, marketing platforms, or custom applications.

Generation speed for Dream Machine video takes longer than image generation due to computational complexity. Audio generation remains basic — some versions include sound effects or ambient audio, but full audio creation (music, voiceover, sound design) requires separate tools and post-production work.

3D capture quality depends on video input quality and capture technique. Users must record video properly — moving around objects, capturing multiple angles, maintaining consistent lighting — for optimal reconstruction results. Poor capture technique produces lower-quality 3D models with artifacts or incomplete geometry.

The quality improvements and feature expansion make generated video and captured 3D increasingly suitable for professional applications rather than just experimentation.`,
  sources: [
    { label: 'Luma AI website', url: 'https://lumalabs.ai' },
  ],
}
