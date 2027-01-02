import type { ToolContent } from '~/types/toolContent'

export const blenderContent: ToolContent = {
  overview: `A furniture model for a product page has a different detail budget from a close-up render. Decide which parts a shopper can see before spending hours modeling hidden joints.

## How Blender works

Blender handles the entire 3D creation process from initial modeling through final render and compositing within unified platform. Blender's Cycles renderer delivers physically-based rendering with global illumination, realistic materials, and GPU acceleration producing photorealistic imagery for product visualization, architectural rendering, and visual effects.

Blender's Eevee real-time render engine provides instant feedback during creation and enables real-time applications, game asset preview, and rapid iteration without waiting for render times. Blender provides character rigging, keyframe animation, nonlinear animation, motion capture integration, and constraints enabling character animation for games, films, and animated content.

Blender's geometry nodes system enables procedural modeling, scattering, and effects through node-based workflows without manual creation of each element. Blender includes node-based compositing for combining 3D renders with live footage, plus basic video editing capabilities for assembling final outputs.

Blender's Python API enables custom tools, automated workflows, and pipeline integration. Studios create custom tools matching specific needs while individuals automate repetitive tasks through scripting. The interface, while improved, differs from industry standards. Users coming from Maya or 3ds Max face adjustment period adapting to Blender's interface conventions and workflows, though recent interface improvements have reduced this barrier.`,
  sources: [
    { label: 'Blender website', url: 'https://www.blender.org/features/modeling/' },
  ],
}
