import type { ToolContent } from '~/types/toolContent'

export const invisionContent: ToolContent = {
  overview: `InVision discontinued its design collaboration products, including Prototype and Design System Manager, on December 31, 2024. Miro acquired Freehand separately. An old InVision link that now leads to Miro should not be taken as evidence that the underlying prototype, design library or review comments were transferred there.

The first step in recovering a project is to identify what the link represented. Prototype may have held a sequence of screens for a usability review. A design system reference might have explained how a component should respond to different states. A Freehand board could have held the discussion that led to a decision. A screenshot is useful in each case for a different reason.

## Reconstructing a design decision

Imagine an engineering ticket that says “use the approved checkout error state” and points to a dead prototype. Locate the original design file, any assets exported for development, the ticket discussion and the last working version of the application. Compare them before assuming which version was approved.

A red outline around a field tells you where the error appeared. It does not establish whether validation happened while typing or after submission, whether other fields kept their values or how a keyboard user reached the explanation. Record those open questions and ask the person responsible for the product to resolve them. Treat a new decision as a new decision rather than attributing it to a review you cannot inspect.

## Prioritizing the archive

Start with the links that still appear in release checklists, onboarding material and active work. A broken reference in a common button specification can affect many more screens than a missing file from an abandoned redesign. Keep a simple mapping from the old reference to the current source, owner and approval date.

For a replacement design environment, choose a small interactive flow and ask a developer and a reviewer to use it independently. One should be able to identify states and export an asset. The other should be able to leave feedback on a particular version and return to it later.

Keep an independent copy of the important decisions and source assets in a location the team controls. A share link is convenient for discussion, but it makes a fragile long-term record of why a product behaves the way it does.`,
  sources: [
    { label: 'InVision website', url: 'https://miro.com/blog/future-miro-freehand/' },
  ],
}
