import type { ToolContent } from '~/types/toolContent'

export const davinciresolveContent: ToolContent = {
  overview: `For a two-camera interview, cut a short exchange and match the color between angles before importing the entire project. Playback with the original camera files will tell you whether the workstation needs lighter editing copies or extra storage.

## How DaVinci Resolve works

Users create professional content without software costs, upgrading to Studio only when requiring specific advanced features. DaVinci Resolve's Edit page provides familiar timeline-based editing with multi-track support, trimming tools, transitions, and effects. The Cut page offers streamlined editing for quick assembly and rough cuts.

The Fusion page lets you create complex visual effects, compositing, and motion graphics through node-based workflows comparable to dedicated tools like After Effects or Nuke. The Fairlight page provides professional audio editing, mixing, and mastering with multi-track capabilities, effects processing, and audio restoration tools. Users handle complete audio post-production without separate DAW software, maintaining synchronization with video automatically.

## Color Grading

Studio includes the DaVinci Neural Engine providing AI-powered features like magic mask, facial recognition, and object removal. Additional features include HDR grading, multi-user collaboration, stereoscopic 3D tools, and advanced effects. DaVinci Resolve supports multiple users working on the same project simultaneously with shared databases, locking mechanisms, and conflict resolution.

DaVinci Resolve uses GPU processing for real-time effects, color grading, and rendering. The software scales performance with available hardware, using multiple GPUs for maximum throughput. New users face complexity mastering editing, color grading, VFX, and audio across the platform. DaVinci Resolve requires hardware with dedicated GPUs for smooth operation, with high-resolution footage.`,
  sources: [
    { label: 'DaVinci Resolve website', url: 'https://www.blackmagicdesign.com/products/davinciresolve' },
  ],
}
