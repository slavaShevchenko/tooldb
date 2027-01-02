import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['midjourney', 'flux', 'stablediffusion'] as const

export const midjourneyVsFluxVsStableDiffusion: ComparisonPageData = {
  slug: 'midjourney-vs-flux-vs-stable-diffusion',
  title: 'Midjourney vs Flux vs Stable Diffusion',
  description: 'Compare Midjourney, FLUX and Stable Diffusion for a campaign that needs repeatable images after the original designer leaves.',
  category: ['ai', 'design'],
  date: 'October 29, 2026',
  updatedAt: '2027-01-01',
  readTime: '3 min read',
  tools: comparisonTools,
  sources: [
    { label: 'Midjourney', url: 'https://docs.midjourney.com/hc/en-us/articles/33329261836941-Getting-Started-Guide' },
    { label: 'Flux', url: 'https://bfl.ai/' },
    { label: 'Stable Diffusion', url: 'https://stability.ai/license' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Keep a record of the model, settings, source assets and manual edits behind every approved variation.',
  },

  textOverview: {
    title: 'Can you recreate an approved image?',
    paragraphs: [
      'Three months after a launch, a brand wants the same scene in a wider crop. The original prompt may omit the model version, reference images and finishing edits.',
      'For a Midjourney commission, keep the approved reference and the variations the client rejected. For a FLUX integration, keep the model identifier and request settings. For a local Stable Diffusion project, include the checkpoint, extra weights and processing steps. A saved prompt alone leaves the next designer guessing.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'Keep the reference asset, model version and edit instructions alongside the image you approve.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'midjourney': 'Hosted creation',
          'flux': 'Image API',
          'stablediffusion': 'Model workflow',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'midjourney': 'Visual exploration',
          'flux': 'Batch generation',
          'stablediffusion': 'Versioned checkpoint',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'midjourney',
      pros: ['Develop a direction in a dedicated interface'],
      cons: ['A saved prompt alone cannot preserve every choice'],
    },
    {
      slug: 'flux',
      pros: ['Record generation parameters alongside a job'],
      cons: ['Availability depends on the selected endpoint'],
    },
    {
      slug: 'stablediffusion',
      pros: ['Control a compatible local setup'],
      cons: ['Hardware and licensing vary by release'],
    },
  ],

  textOverall: {
    title: 'A new crop for the same campaign',
    paragraphs: [
      'Use an original reference object. Produce a square and a banner, then have a second designer reconstruct the pair using only the archived project notes.',
      'Overlay the old and new artwork at the final print size. Look first at the silhouette, direction of light and space reserved for type. Extending an approved image may take less effort than getting a second generation through brand review.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Choose Midjourney for interactive exploration, FLUX for an API-driven trial or a suitable Stable Diffusion release for a maintained local pipeline. Archive the finished artwork as well.',
  },
}
