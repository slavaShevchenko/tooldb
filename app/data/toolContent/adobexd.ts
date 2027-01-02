import type { ToolContent } from '~/types/toolContent'

export const adobexdContent: ToolContent = {
  overview: `Adobe identifies XD as a product in maintenance mode. The application was designed around interface layouts, reusable assets and interactive prototypes, and its documentation still describes working with artboards, components and shared designs. For a team that already has XD files, the immediate question is how much of a project remains editable and how much can be reconstructed from exports.

A late-stage correction to one screen and a redesign that will take another year are different decisions. A designer with a working installation may be able to finish a small revision in place. A project bringing in several new collaborators needs a reliable way for everyone to open the source, review changes and deliver assets to developers.

## Look beyond the artboards

Choose a flow with a few decisions, such as changing the delivery address during checkout. Start with the normal screen and follow what happens when the user enters an invalid postcode, saves a valid address and returns to the previous step. Record overlays, error messages, transitions and the point where a choice becomes permanent.

A screen export preserves the appearance of an error. It may say very little about when the error appears, how focus moves or what happens to a discount already applied to the order. Capture those details in short notes and, where possible, a reference recording of the original prototype.

Before moving the design, gather the fonts, linked assets, shared components and any underlying illustrations. Work on a duplicate and keep a copy of the original XD document. Ask a developer to identify which measurements, export settings and component states they still use from the handoff.

## A practical migration test

Rebuild one representative component and one complete journey in the proposed destination. Change the component’s text style, then see which screens inherit the change. Export an icon, place it in a development build and compare it with the original at the size users actually see.

Finally, share the replacement with someone who has no access to the designer’s account. They should be able to open the correct version and report a problem in context. This is worth doing before estimating a migration by the number of screens. A small project with complicated interactions and dependencies can require more work than a large collection of static layouts.`,
  sources: [
    { label: 'Adobe XD website', url: 'https://www.adobe.com/products/xd.html' },
  ],
}
