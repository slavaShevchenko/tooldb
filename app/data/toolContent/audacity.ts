import type { ToolContent } from '~/types/toolContent'

export const audacityContent: ToolContent = {
  overview: `For an interview, keep an untouched recording and edit a copy. Remove one interruption, then listen to the transition on headphones. A clean-looking join in the waveform can still cut off a breath or make a speaker sound unusually abrupt.

## How Audacity works

Audacity serves podcasters, musicians, educators, journalists, and content creators who need reliable audio recording and editing without the cost barriers of professional audio workstations. Audacity runs natively on Windows, Mac, and Linux with consistent functionality across platforms. Users switching between operating systems maintain the same workflow and capabilities.

Audacity handles multiple audio tracks simultaneously, enabling recording, editing, and mixing complex projects. Users record podcasts with multiple microphones, mix music with separate instrument tracks, or layer voice-overs with background music. The timeline-based editing interface provides precise control over audio placement, volume, and effects.

Audacity records from microphones, mixers, line inputs, and computer audio. Podcasters capture interviews, musicians record demos, journalists record field interviews, and educators create audio lessons. The recording quality matches professional standards when paired with quality microphones and audio interfaces.

## Effects & Processing

Audacity includes noise reduction removing background hiss and hum, equalization shaping frequency response, compression evening dynamic range, normalization optimizing volume levels, and dozens of other effects. The plugin ecosystem extends capabilities through VST, LV2, and Nyquist plugins providing additional effects and instruments.

Users see audio frequencies displayed as spectrograms, identifying specific sounds, noise sources, or frequency problems visually. Users apply effects, convert formats, or normalize levels across multiple files simultaneously through macro commands. Extensive documentation, tutorials, and community resources help new users learn while experienced users access advanced features.

The functionality and reliability compensate for aesthetic limitations.`,
  sources: [
    { label: 'Audacity website', url: 'https://audacityteam.org' },
  ],
}
