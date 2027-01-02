import type { ToolContent } from '~/types/toolContent'

export const gammaContent: ToolContent = {
  overview: `Gamma builds presentations, documents and web pages around cards. A card can hold a short argument, a visual or a larger piece of content. That makes it useful for somebody turning rough notes into a first version to share with colleagues. It also creates a choice at the start. Will people read the result in a browser at their own pace, or will a speaker present it on a projector?

## Start with the argument

Start with a decision and three supporting facts. Generate a short deck, then check whether the strongest evidence appears before the recommendation. Treat any extra numbers as claims to verify. If a colleague must finish the deck elsewhere, judge the exported file as well as the browser version.

Gamma’s creation flow accepts a prompt, pasted notes or material from a file. Its agent can ask clarifying questions and prepare an outline before it builds the presentation. That outline is a good place to catch a weak argument. Rearranging three headings takes seconds. Rebuilding several illustrated slides after a reviewer points out the same problem takes much longer.

For example, a shop owner asking for a second delivery van could begin with a list of missed delivery slots, the cost of renting a replacement and the expected weekly use. Ask for a short case for a decision, then inspect the outline. If the first two cards describe the history of the business, move the missed deliveries to the front. That is the part the person approving the expense needs to understand.

## A browser page and a presentation have different limits

A detailed explanation can work well when someone scrolls through a link over lunch. The same content can be difficult to read from the back of a meeting room. Preview the densest card at the width and height the audience will see. Give a chart enough space for its axis labels and move qualifications next to the figures they belong to.

Images deserve their own review. A generated picture of a warehouse can illustrate an idea. A client seeing it in a proposal may assume it shows the company’s actual premises. Replace it with a real photograph when the distinction matters. Keep the underlying spreadsheet or report available for anyone who needs to verify a claim.

## Where Gamma fits in a team

It works well when the first obstacle is a blank page and several reviewers need to agree on a story quickly. An organization with a strict slide master, custom fonts and a large library of editable charts should try an export on the machine used for final production. Ask a colleague to replace one chart and change a heading.

Include those revisions in the cost of the presentation. A fast first draft has limited value if the person finishing it has to rebuild every card before the meeting.`,
  sources: [
    { label: 'Gamma website', url: 'https://gamma.app' },
    { label: 'Creating a presentation with Gamma', url: 'https://help.gamma.app/en/articles/15002203-how-do-i-create-with-agent-in-gamma' },
  ],
}
