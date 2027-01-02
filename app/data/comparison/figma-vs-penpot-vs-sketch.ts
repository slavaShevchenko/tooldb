import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['figma', 'penpot', 'sketch'] as const

export const figmaVsPenpotVsSketch: ComparisonPageData = {
  slug: 'figma-vs-penpot-vs-sketch',
  title: 'Figma vs Penpot vs Sketch',
  description: 'Compare Figma, Penpot and Sketch on a design-system change that must reach both designers and developers.',
  category: ['design', 'productivity'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Figma', url: 'https://help.figma.com/hc/en-us/articles/39635555294743-Components-collection-Components-fundamentals' },
    { label: 'Penpot', url: 'https://penpot.app/' },
    { label: 'Sketch', url: 'https://www.sketch.com/docs/getting-started/what-is-sketch/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Invite the people who maintain the component, implement it and occasionally edit a screen. They have different access needs.',
  },

  textOverview: {
    title: 'The button changed. Who notices?',
    paragraphs: [
      'A button gains a loading state. The same change has to work in a narrow dialog, a translated checkout and an older file copied before the design system existed.',
      'In Figma, publish a change to the shared component and see how a colleague reviews it in a second file. In Penpot, compare the layout properties with the CSS the developer plans to write. In Sketch, give a Mac designer and a browser reviewer different jobs and watch where one has to wait for the other.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A shared component only saves work if the people using it can identify a change and check affected screens.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'figma': 'Collaborative design',
          'penpot': 'Open-source design',
          'sketch': 'Mac authoring',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'figma': 'Component variations',
          'penpot': 'Self-hosted workspace',
          'sketch': 'Reusable symbol',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'figma',
      pros: ['Review multiple states together'],
      cons: ['Detached copies can drift'],
    },
    {
      slug: 'penpot',
      pros: ['Choose where to operate the design environment'],
      cons: ['Self-hosting brings upgrade and backup work'],
    },
    {
      slug: 'sketch',
      pros: ['Keep a Mac-based design process'],
      cons: ['Check contributor devices before assigning editing work'],
    },
  ],

  textOverall: {
    title: 'An unusual label exposes a fragile design',
    paragraphs: [
      'Add a translated label twice as long as the original. Ask a developer to reconstruct the loading state from the shared file and a second designer to update an older screen.',
      'Replace “Save” with a much longer translation, then switch to the loading state. Check whether the dialog jumps or the text wraps over the spinner. Include a local override in one screen so the team can see what a library update preserves.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Compare Figma for shared editing, Penpot for hosting control and Sketch for a Mac design team. Include one occasional contributor in the trial.',
  },
}
