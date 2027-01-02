import type { ToolContent } from '~/types/toolContent'

export const riveContent: ToolContent = {
  overview: `A progress indicator can react to real upload states instead of playing a fixed loop. Agree on the events for pause, retry and completion before starting the artwork, or the integration can get complicated.

## How Rive works

Rive bridges the gap between design and development by providing visual animation tools with runtime integration across multiple platforms. Characters react to user actions, UI elements animate based on state changes, and game animations respond to gameplay — creating living, responsive experiences.

Rive's state machine editor lets you create visual logic controlling animation states, transitions, and conditions without coding. Designers define states (idle, walking, jumping), transitions between states, and conditions triggering transitions through visual interface rather than programming.

## State Machines

Rive's mesh deformation tools enable creating organic animations — character faces expressing emotions, flags waving, organic shapes morphing — that rigid bone animation cannot achieve. Rive blends between animation states smoothly, enabling natural transitions between character poses, UI states, or animation cycles without jarring cuts.

Rive focuses specifically on interactive animation rather than general motion graphics or video animation that tools like After Effects provide. For game developers, app creators, and interactive designers needing animations that respond to user input and application state, Rive provides the tool that makes interactive animation creation accessible to designers while providing developers with easy integration.`,
  sources: [
    { label: 'Rive website', url: 'https://rive.app' },
  ],
}
