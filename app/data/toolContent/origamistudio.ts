import type { ToolContent } from '~/types/toolContent'

export const origamistudioContent: ToolContent = {
  overview: `A gesture-driven control needs more than before and after screens. Prototype how a partial drag settles when released, then document the thresholds so an engineer can reproduce the behavior.

## How Origami Studio works

Origami's patch-based system connects visual blocks representing logic, math, sensors, and animations to create interaction behaviors. Origami mirrors prototypes to iOS and Android devices in real-time, enabling testing on actual phones and tablets with native gestures, sensors, and performance characteristics.

Origami provides spring physics, timing curves, delays, and interpolation enabling natural-feeling animations that respond to user input realistically. Origami accesses device sensors — accelerometer, gyroscope, GPS, camera — enabling prototypes responding to device orientation, location, or camera input.

Origami imports designs from Sketch, Figma, and Photoshop, enabling designers working in familiar tools while using Origami for advanced interaction prototyping. Meta provides documentation, tutorials, and examples helping designers mastering the tool, while community resources share patches and techniques.

Origami exports prototypes as videos or interactive presentations for sharing with stakeholders who don't have Origami installed, enabling broader feedback collection and concept communication.`,
  sources: [
    { label: 'Origami Studio website', url: 'https://origami.design' },
  ],
}
