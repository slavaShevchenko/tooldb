import type { ToolContent } from '~/types/toolContent'

export const descriptContent: ToolContent = {
  overview: `Descript makes recorded speech editable through a transcript. Select a passage in the script and the corresponding section of audio or video is available for editing. A producer who already knows the story can start with words and move to the timeline for the details that are difficult to hear on paper.

## Building a conversation from an interview

For a long interview, search for the quote you need and build a rough cut from the surrounding sentences. Listen through each edit with the transcript hidden. A clean paragraph on screen can still contain a clipped breath, a jump in room tone or a missing qualification.

Suppose a guest spends five minutes describing a project, then gives a concise explanation of why it failed. Moving that explanation to the opening can give a podcast a clearer direction. Read the question that originally prompted it first. An answer to “What did your customer think?” becomes misleading if it sounds like the guest’s own assessment.

Speaker labels deserve an early pass too. Two people may interrupt each other or finish the same sentence. Check their names against the original audio, particularly if you intend to use the transcript for captions or quotations. A fast rough cut is useful only if you can still tell who said what.

## Cleaning up speech without removing the speaker

Descript can identify filler words in English transcripts and help an editor review them. A repeated phrase at the start of an answer might be easy to remove. A pause before a difficult admission may be the most important part of the recording. Review a small selection of edits before applying a change across the entire interview.

Video adds another constraint. Removing a few words can create a visible jump in the speaker’s posture. A cutaway to a product demonstration or a relevant photograph can make the edit easier to watch. If the footage itself is the evidence, keeping the longer answer intact may be more honest and easier to follow.

## From rough cut to delivery

A person publishing a weekly talk show may be able to record, edit and prepare captions in one place. A production involving complex color work, layered visual effects or a detailed sound mix may use Descript for the story edit and hand the result to another editor. Try that transfer with a short sequence before committing a whole series to it.

Include the original recordings, the corrected transcript and the intended output format in the trial. A two-hour conversation that becomes a twelve-minute episode can involve a considerable amount of transcription and review. Use the incoming recording hours when checking plan limits, and ask the person delivering the final file to judge the result on headphones and a phone speaker.`,
  sources: [
    { label: 'Descript website', url: 'https://descript.com' },
    { label: 'Editing filler words in Descript', url: 'https://help.descript.com/script-editing/filler-words' },
  ],
}
