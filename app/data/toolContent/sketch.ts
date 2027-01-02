import type { ToolContent } from '~/types/toolContent'

export const sketchContent: ToolContent = {
  overview: `A studio standardizing on Sketch should include contractors in its trial. Editing a source document and reviewing a finished screen involve different access needs, especially across operating systems.

## How Sketch works

Sketch established many workflows and concepts now standard across UI design tools, serving as foundation for modern interface design practices. Sketch's symbols enable creating reusable components with overrides, enabling design system creation where changes to master symbols update all instances.

Sketch's artboard system enables designing multiple screens, states, and variations within single document with organized arrangement. Shared libraries enable teams maintaining consistent design systems across projects and designers. Sketch provides vector tools optimized for interface design — boolean operations, path editing, shape tools, and precision controls.

Sketch's prototyping features enable creating interactive prototypes with transitions, hotspots, and user flows for testing and presentation without separate prototyping tools. Sketch's extensive plugin marketplace provides community-created extensions adding capabilities like content generation, accessibility checking, design system management, and integrations with other tools.

Sketch generates design specifications, assets, and code snippets for development teams, reducing communication gaps between design and development while accelerating implementation. Sketch Cloud provides file sharing, commenting, and version history for team collaboration, enabling distributed teams working on shared design files.

The Mac-only approach excludes Windows and Linux users entirely, limiting team composition and collaboration with non-Mac users. Sketch's desktop application with cloud sync differs from Figma's browser-native approach, affecting real-time collaboration depth and accessibility patterns.`,
  sources: [
    { label: 'Sketch website', url: 'https://sketch.com' },
  ],
}
