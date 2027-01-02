import type { ToolContent } from '~/types/toolContent'

export const obsstudioContent: ToolContent = {
  overview: `A teacher can prepare one scene for an explanation and another for a live software demonstration. Practice switching while speaking and check the saved recording. Including the same microphone through two paths can create an echo that the presenter never hears live.

## How OBS Studio works

Users build complex scenes combining multiple sources — cameras, screen captures, images, text, browser windows, media files, and custom inputs. OBS provides per-source audio controls, filters (noise suppression, compression, equalization), audio monitoring, and multi-track recording. Streamers balance multiple microphones, game audio, music, and sound effects with precision. The audio capabilities match dedicated mixing software while integrating with video production.

The open plugin architecture enables customization for specific streaming needs — gaming, education, music performance, or corporate presentations. OBS Studio runs natively on Windows, Mac, and Linux with consistent functionality across platforms. Users switching operating systems maintain the same workflows and configurations.

## Scene Composition

OBS supports multiple encoders (x264, NVENC, AMD HW, Apple VT) with detailed control over bitrate, resolution, frame rate, and encoding presets. Streamers optimize quality for their hardware capabilities and internet bandwidth, balancing visual quality with stream stability.

The virtual camera feature outputs OBS video as a webcam usable in Zoom, Teams, Google Meet, and other video conferencing platforms. Users configure keyboard shortcuts, MIDI controllers, or Stream Deck integration for scene switching, source toggling, and other actions.`,
  sources: [
    { label: 'OBS Studio website', url: 'https://obsproject.com' },
  ],
}
