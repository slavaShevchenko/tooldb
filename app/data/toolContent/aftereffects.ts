import type { ToolContent } from '~/types/toolContent'

export const aftereffectsContent: ToolContent = {
  overview: `For a series of interviews, build the speaker title once and try it with the longest guest name. A layout that looks balanced in a single frame may clip letters as the title moves on screen.

## How After Effects works

After Effects provides layer-based compositing with masks, mattes, blending modes, and keying capabilities enabling green screen removal, object integration, and visual effects shots. After Effects' JavaScript-based expression language enables automating animations, linking properties, creating procedural effects, and building complex relationships between elements without manual keyframing.

After Effects tracks points in video footage, enabling attaching graphics, text, or effects to moving objects. Dynamic Link enables editing After Effects compositions within Premiere Pro without rendering, supporting efficient video production workflows. After Effects' puppet tools enable animating 2D characters by defining deformation meshes and recording animation through pin manipulation.

Complex projects with many layers and effects can strain system performance, requiring hardware for smooth operation.`,
  sources: [
    { label: 'After Effects website', url: 'https://www.adobe.com/products/aftereffects/motion-graphics.html' },
  ],
}
