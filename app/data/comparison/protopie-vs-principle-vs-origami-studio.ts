import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['protopie', 'principle', 'origamistudio'] as const

export const protopieVsPrincipleVsOrigamiStudio: ComparisonPageData = {
  slug: 'protopie-vs-principle-vs-origami-studio',
  title: 'ProtoPie vs Principle vs Origami Studio',
  description: 'Compare ProtoPie, Principle and Origami Studio for an interaction that can pause, reverse or respond to device movement.',
  category: ['design'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'ProtoPie', url: 'https://www.protopie.io/' },
    { label: 'Principle', url: 'https://principleformac.com' },
    { label: 'Origami Studio', url: 'https://origami.design/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Define what happens when a gesture stops halfway before polishing the successful animation.',
  },

  textOverview: {
    title: 'How should a gesture feel?',
    paragraphs: [
      'Swiping a card halfway and letting go is often harder to communicate than showing the completed animation. A video gives the developer one path and no rule for cancellation.',
      'In Principle, explore the timing of the snap back. In ProtoPie, make the release position part of the decision. In Origami Studio, trace the value coming from the gesture through to the motion it drives. A designer choosing between them should consider who will have to adjust that threshold after a device test.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Compare how much control you have over the response to a drag, including a gesture that ends halfway through.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'protopie': 'Device interaction',
          'principle': 'Motion design',
          'origamistudio': 'Patch logic',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'protopie': 'Sensor input',
          'principle': 'Transition timing',
          'origamistudio': 'Gesture values',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'protopie',
      pros: ['Explore behavior on a physical device'],
      cons: ['Hardware differences can change the result'],
    },
    {
      slug: 'principle',
      pros: ['Compare animation curves visually'],
      cons: ['A polished transition can hide missing states'],
    },
    {
      slug: 'origamistudio',
      pros: ['Expose how input drives a property'],
      cons: ['Patch graphs take effort to explain'],
    },
  ],

  textOverall: {
    title: 'Hand off the incomplete gesture',
    paragraphs: [
      'Try a slow drag, a flick and a reversal near the threshold. Give engineering the threshold, duration and cancellation rule alongside the prototype.',
      'Record three attempts from almost the same starting point and vary the speed. Give the developer the rule that separates a dismissal from a return. A beautiful video of one successful swipe leaves that rule open to interpretation.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Principle for motion timing, ProtoPie for device input or Origami Studio when the relationship between gesture and output is the design itself.',
  },
}
