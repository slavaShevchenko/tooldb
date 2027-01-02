import type { ToolContent } from '~/types/toolContent'

export const midjourneyContent: ToolContent = {
  overview: `An illustrator pitching a book cover can explore ways to frame the same scene. Leave empty space for the title and test the strongest drafts as small bookstore thumbnails. A detailed landscape may look impressive full screen while hiding the subject once reduced.

## How Midjourney works

The platform's models appear trained with emphasis on aesthetic quality rather than just technical accuracy, producing outputs that feel intentionally artistic rather than merely photorealistic. The style has influenced visual trends across design, marketing, and digital art, with Midjourney-generated imagery appearing in advertising campaigns, album covers, book illustrations, and social media content.

Style diversity across artistic genres sets Midjourney apart from single-style generators. You can specify artistic references (in the style of Van Gogh, cyberpunk aesthetic, Art Deco, etc.) and receive outputs that authentically capture those styles.

Midjourney interprets complex, nuanced prompts describing mood, atmosphere, lighting, composition, style, and subject matter. Rather than requiring precise technical language, you can describe concepts conversationally and receive outputs matching their intent. Users learn effective prompting techniques by observing others' work, discover new styles through community galleries, and participate in challenges and events. The Discord integration creates network effects that strengthen the platform's value beyond pure generation capability.

The web interface expansion provides a more traditional experience alongside Discord. You can access Midjourney through a web interface offering streamlined generation, gallery browsing, and account management. The web interface includes features like image galleries, prompt history, and subscription management that complement Discord's social capabilities.

## Variations & Upscaling

Version updates introduce continuous improvements and new capabilities. Fast mode uses dedicated GPU resources for immediate generation, consuming fast hours from subscription. Relaxed mode uses shared resources with variable wait times but doesn't consume fast hours.

By default, Midjourney generations appear in public community galleries. Stealth mode keeps generations private, visible only to the creator. After initial generation, you can upscale images to higher resolutions, generate variations exploring different interpretations of the same prompt, or zoom out for wider compositions.

Signs, logos, and text elements often render as gibberish or stylized approximations rather than legible text. The AI interprets prompts creatively rather than following exact specifications. Relaxed mode can take minutes to hours depending on queue depth. During peak usage periods, even fast mode may experience delays.`,
  sources: [
    { label: 'Midjourney website', url: 'https://docs.midjourney.com/hc/en-us/articles/33329261836941-Getting-Started-Guide' },
  ],
}
