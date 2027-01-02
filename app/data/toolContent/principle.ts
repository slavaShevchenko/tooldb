import type { ToolContent } from '~/types/toolContent'

export const principleContent: ToolContent = {
  overview: `A card expanding into a detail view should feel like the same object throughout the transition. Use a short prototype to settle timing and direction before an engineer writes the production animation.

## How Principle works

Principle lets designers prototype complex transitions, micro-interactions, and animated user flows through timeline-based animation tools without coding, serving interaction designers and UX professionals on Apple platforms. Principle automatically generates smooth animations between artboard states by analyzing differences and creating appropriate transitions.

Designers create reusable components with animation behaviors, enabling consistent animations across multiple screens without rebuilding interactions. Principle exports animations as videos for presentations, GIFs for documentation, and provides animation specifications for developers implementing interactions. Principle focuses on animation and interaction design rather than prototyping with logic, data, or user flows that tools like ProtoPie provide.

The animation focus means it complements rather than replaces design tools. Principle animates designs created in other tools rather than providing design creation capabilities, requiring Sketch, Figma, or other design applications for visual design work.

For Mac-based designers wanting to prototype complex animations, transitions, and micro-interactions without coding, Principle provides the specialized tool that makes motion design accessible and efficient.`,
  sources: [
    { label: 'Principle website', url: 'https://principleformac.com/' },
  ],
}
