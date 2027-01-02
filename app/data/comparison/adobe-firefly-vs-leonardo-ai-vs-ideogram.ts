import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['adobefirefly', 'leonardoai', 'ideogram'] as const

export const adobeFireflyVsLeonardoAiVsIdeogram: ComparisonPageData = {
  slug: 'adobe-firefly-vs-leonardo-ai-vs-ideogram',
  title: 'Adobe Firefly vs Leonardo AI vs Ideogram',
  description: 'Compare Adobe Firefly, Leonardo.Ai and Ideogram on a poster brief that combines original artwork, exact wording and several crops.',
  category: ['ai', 'design'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Adobe Firefly', url: 'https://firefly.adobe.com/' },
    { label: 'Leonardo AI', url: 'https://leonardo.ai' },
    { label: 'Ideogram', url: 'https://ideogram.ai/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Decide which parts of the poster can vary freely and which characters must be exact.',
  },

  textOverview: {
    title: 'A poster that still reads at thumbnail size',
    paragraphs: [
      'Generate the illustration separately from the event date. If the venue changes, editable typography can save a round of image generation and prevent a stray digit from reaching print.',
      'Ideogram is an interesting starting point when the shape of the letters drives the poster. Leonardo.Ai is useful for exploring several treatments of the same subject. With Firefly, concentrate on how quickly the designer can change one region of a chosen image while keeping the rest of the layout intact.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Separate generating the artwork from checking the spelling, spacing and final dimensions of the poster.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'adobefirefly': 'Creative editing',
          'leonardoai': 'Concept art',
          'ideogram': 'Image lettering',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'adobefirefly': 'Revised illustration',
          'leonardoai': 'Visual variations',
          'ideogram': 'Headline mockup',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'adobefirefly',
      pros: ['Explore changes to existing artwork'],
      cons: ['A flattened export limits later revisions'],
    },
    {
      slug: 'leonardoai',
      pros: ['Develop different treatments of a single brief'],
      cons: ['Variation can weaken consistency across sizes'],
    },
    {
      slug: 'ideogram',
      pros: ['Explore lettering inside the composition'],
      cons: ['Generated text still needs proofreading'],
    },
  ],

  textOverall: {
    title: 'The venue changes on Friday',
    paragraphs: [
      'Use an invented venue with a hyphen and a two-line headline. Check the original, mobile crop and monochrome proof. Ask a second person to transcribe each version.',
      'Hand the poster to a colleague with a new address and a narrower format. Time the revision through to export. The ability to preserve approved illustration and typography can outweigh a beautiful first result that has to be rebuilt for each size.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Try Ideogram for lettering studies, Leonardo.Ai for visual directions and Firefly for artwork revisions. Set final dates and ticket details in an editable text layer.',
  },
}
