import type { ToolContent } from '~/types/toolContent'

export const figmaContent: ToolContent = {
  overview: `A checkout screen can look finished while the hardest decisions are still open. What happens when the discount code fails? Does a long address push the payment button out of view? Figma gives designers and developers a shared place to work through those states before the first implementation.

## A button that survives translation

Put an icon and a short label inside an auto layout frame. Set the padding and gap, then replace the text with the longest translation you expect. A button sized around its contents behaves differently from one that fills the available width. Try both inside a narrow dialog where space is already tight.

Once the team agrees on the behavior, turn the button into a component and show its loading, disabled and error states. Place an instance in a second screen with a different label. Change the spacing in the main component and inspect both screens. Local overrides are easy to overlook in a tidy library file.

## What a prototype can answer

Ask somebody to change a saved address without pointing to the control. A clickable prototype can reveal a confusing label or a route that takes people back to the wrong screen. Watch the first place they click and ask what they expected to happen.

A prepared flow has limits. Run the same task in a working build with a keyboard, a slow response and a real validation error. Give the developer a note about focus and recovery alongside the measurements and assets. Those decisions are difficult to infer from a static frame.

## Reviewing the handoff

For a small team, the useful test is whether a colleague can implement a second screen with the existing components and identify which details still need a decision. A polished library is expensive to maintain if everyone keeps drawing a fresh button.`,
  sources: [
    { label: 'Auto layout in Figma', url: 'https://help.figma.com/hc/en-us/articles/5731482952599-Toggle-on-auto-layout-in-designs' },
    { label: 'Figma website', url: 'https://figma.com' },
  ],
}
