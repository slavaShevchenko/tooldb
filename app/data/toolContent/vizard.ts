import type { ToolContent } from '~/types/toolContent'

export const vizardContent: ToolContent = {
  overview: `A webinar can yield several useful answers, but a clip beginning with “that depends” will confuse anyone who missed the question. Review the opening sentence and add enough context for a new viewer.

Check the vertical crop whenever a presenter switches to sharing slides.

## How Vizard works

You can upload a file, paste a link to a YouTube video, connect a Zoom account so recordings arrive automatically, or pull from cloud storage. When a Zoom recording lands in the tool automatically, the marginal effort to get clips out of it approaches zero, which is what turns repurposing from a project into a habit.

Fully automatic clip selection is a starting point rather than a finished result, and the transcript-based editor is what makes refinement fast, because you edit by reading and dragging rather than by scrubbing a timeline.

Source footage is usually landscape, and vertical platforms need the speaker centred as they move. Vizard performs speaker-aware reframing, tracking who is talking and cropping to keep them in frame, which for multi-person recordings includes choosing between speakers or showing a split layout. For panel discussions with several people moving, it produces usable but sometimes awkward results, and a human should review. Aspect ratio options cover vertical, square and landscape so the same clip can serve multiple platforms.

Captions are generated from the transcript and rendered in a range of styles, with control over font, colour, position, animation and which words are highlighted. Captions are not cosmetic here: a large share of short-form video is watched without sound, so an uncaptioned clip loses most of its audience.

## AI Clip Selection

There is no multi-track timeline, no colour grading, no audio mixing and no effects library. The assumption is that a clip leaving Vizard either goes straight to a platform or gets a final polish in a real editor.

The metric that matters is upload minutes, not exports: a two-hour webinar consumes two hours of allowance regardless of how many clips you cut from it, so teams processing a lot of long recordings should model cost on total source duration.

Clip selection is a starting point, not a judgment call; the tool cannot know which moment matters to your audience, and uncritical publishing of its top picks produces generic output. Reframing on multi-speaker footage is imperfect and needs review. Transcription accuracy drops with accents, overlapping speech, poor microphones and heavy jargon, and errors propagate into captions and clip boundaries. The tool has no understanding of visual content beyond speaker tracking, so it cannot avoid a clip where something awkward appears on screen.

Vizard fits podcasters and video podcasters who publish weekly and need consistent short-form output, marketing teams repurposing webinars and events, agencies handling multiple client content streams, educators and course creators turning lectures into promotional clips, and sales organisations wanting to surface moments from recorded calls. It does not fit filmmakers or creative editors who need timeline control, brands whose short-form content is scripted and shot rather than extracted, teams with very long or very poor-quality source material, or anyone unwilling to review output before publishing.`,
  sources: [
    { label: 'Vizard website', url: 'https://vizard.ai' },
  ],
}
