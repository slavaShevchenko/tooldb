import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['gamma', 'canva', 'powerpoint', 'beautifulai'] as const

export const gammaVsCanvaVsPowerpointVsBeautifulAi: ComparisonPageData = {
  slug: 'gamma-vs-canva-vs-powerpoint-vs-beautiful-ai',
  title: 'Gamma vs Canva vs Microsoft PowerPoint vs Beautiful.ai',
  description: 'Compare Gamma, Canva, PowerPoint and Beautiful.ai by editing a draft after it leaves the original author.',
  category: ['ai', 'design'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Gamma', url: 'https://gamma.app' },
    { label: 'Canva', url: 'https://www.canva.com/create/presentations/' },
    { label: 'Microsoft PowerPoint', url: 'https://www.microsoft.com/en-us/microsoft-365/powerpoint' },
    { label: 'Beautiful.ai', url: 'https://www.beautiful.ai/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Decide who owns the final revision and what software will be available on the presentation laptop.',
  },

  textOverview: {
    title: 'Can someone else fix slide seven?',
    paragraphs: [
      'An hour before a pitch, finance sends revised numbers and a longer footnote. An attractive first draft matters little if changing the chart requires rebuilding the page.',
      'The real unit of work in a recurring report is often a slide someone else must edit. A chart that arrives as an image may look perfect on Monday and be useless when a director asks to change the reporting period on Tuesday. Check which parts survive as editable text, numbers and shapes in the final file.',
      'Gamma is useful for turning a proposed story into a sequence of cards before the team commits to a layout. Canva gives a marketing department a place to reuse visual assets from other formats. Those strengths matter most while work stays in the original editor. An exported deck needs a separate review, particularly if it will move between design software and a client’s presentation template.',
      'PowerPoint has an obvious advantage when delivery is a native presentation for another team to own. Beautiful.ai is worth exploring when several people need consistent layouts but no one wants to realign a row of cards after every edit. Try an uneven example, such as a line of six words beside a paragraph of forty. An automatic layout may resolve the spacing while changing the emphasis.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Editable text, portable fonts and speaker notes matter most when the person giving the talk did not build the deck.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'gamma': 'Outline',
          'canva': 'Visual assets',
          'powerpoint': 'Slide file',
          'beautifulai': 'Automatic layout',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'gamma': 'Card with a chart',
          'canva': 'Branded presentation',
          'powerpoint': 'Editable chart',
          'beautifulai': 'Smart Slide',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'gamma',
      pros: ['Turn notes into a shareable draft'],
      cons: ['Continuous layouts may need work for projection'],
    },
    {
      slug: 'canva',
      pros: ['Reuse graphics from a campaign'],
      cons: ['Image-based charts are difficult to revise'],
    },
    {
      slug: 'powerpoint',
      pros: ['Hand off a familiar presentation format'],
      cons: ['Missing fonts can shift line breaks'],
    },
    {
      slug: 'beautifulai',
      pros: ['Rebalance elements as content changes'],
      cons: ['A strict layout can resist a special case'],
    },
  ],

  textOverall: {
    title: 'What to put on a test slide',
    paragraphs: [
      'Send the deck in the format your client requires. Ask a second person to change a value, add a source and present offline on the meeting laptop.',
      'Use one chart with its source, a sentence that wraps onto two lines and a footnote long enough to compete with the axis labels. Ask the reviewer to change the underlying number, not simply the text printed above the bar. Inspect a PDF, the editable version and the projected slide from the back of a room.',
      'A design team can afford a longer setup if the deck is reused fifty times. For a one-off talk, keeping the final revision in the software already installed on the venue laptop may be worth more than a faster first draft.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use PowerPoint for file handoff, Gamma for a web-first narrative, Canva when campaign graphics dominate or Beautiful.ai when layout consistency consumes the editing budget.',
  },
}
