import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['framer', 'dora', 'readymag'] as const

export const framerVsDoraVsReadymag: ComparisonPageData = {
  slug: 'framer-vs-dora-vs-readymag',
  title: 'Framer vs Dora vs Readymag',
  description: 'Compare Framer, Dora and Readymag for a portfolio that changes frequently or an illustrated story with a fixed release date.',
  category: ['design', 'web-development'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Framer', url: 'https://www.framer.com/' },
    { label: 'Readymag', url: 'https://help.readymag.com/hc/en-us/articles/360020527292-Animation' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Distinguish a repeating project template from a one-off composition with its own reading rhythm.',
  },

  textOverview: {
    title: 'Who edits the page next month?',
    paragraphs: [
      'An art director wants every spread to look different. A studio assistant needs to add projects without redesigning the site. Which of those jobs will happen more often?',
      'In Framer, make one repeatable project page and ask a colleague to add the next entry. In Readymag, give an art director a spread that deliberately breaks the grid. In Dora, build the motion that explains a project as the reader scrolls. A studio might value all three outcomes at different stages.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A designer changing the whole composition and an editor replacing a photo need different controls.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'framer': 'Content publishing',
          'dora': 'Legacy site',
          'readymag': 'Editorial design',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'framer': 'CMS collection',
          'dora': 'Existing page',
          'readymag': 'Animated spread',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'framer',
      pros: ['Reuse a layout for the next project'],
      cons: ['Unusual case studies may need separate templates'],
    },
    {
      slug: 'dora',
      pros: ['Published work can guide a rebuild'],
      cons: ['Live editor access could not be confirmed'],
    },
    {
      slug: 'readymag',
      pros: ['Time movement around the reading experience'],
      cons: ['Mobile layouts need individual attention'],
    },
  ],

  textOverall: {
    title: 'The cost of publishing the next piece',
    paragraphs: [
      'Replace a short title with a long one, remove the hero image and add a second author. Ask a colleague to publish the result at phone and desktop widths without design help.',
      'Replace a portrait with a panorama and double the length of the title. Review the phone layout, navigation and archive thumbnail. Count how often the assistant needs the original designer to finish an update.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Framer is a practical trial for recurring entries. Explore Readymag for individually composed stories. Verify Dora access and export options before planning a new launch there.',
  },
}
