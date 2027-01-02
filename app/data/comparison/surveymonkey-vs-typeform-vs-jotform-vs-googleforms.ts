import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['surveymonkey', 'typeform', 'jotform', 'googleforms'] as const

export const surveymonkeyVsTypeformVsJotformVsGoogleforms: ComparisonPageData = {
  slug: 'surveymonkey-vs-typeform-vs-jotform-vs-googleforms',
  title: 'SurveyMonkey vs Typeform vs Jotform vs Google Forms',
  description: 'Compare SurveyMonkey, Typeform, Jotform and Google Forms on the work after submission, from survey analysis to an application queue.',
  category: ['productivity', 'marketing'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'SurveyMonkey', url: 'https://www.surveymonkey.com/' },
    { label: 'Typeform', url: 'https://www.typeform.com/' },
    { label: 'Jotform', url: 'https://www.jotform.com/' },
    { label: 'Google Forms', url: 'https://workspace.google.com/products/forms/' },
  ],

  overview: {
    title: 'At a glance',
    description: 'Look at the columns you need in the final export before choosing how questions appear on a phone.',
  },

  textOverview: {
    title: 'What does one response become?',
    paragraphs: [
      'A blank field can mean “skipped,” “never shown” or “the applicant forgot.” That distinction gets expensive once a spreadsheet drives follow-up.',
      'Imagine a grant application that asks whether an organization has employees. A volunteer group selects “no” and never sees the payroll question. Another organization selects “yes” and leaves the amount blank. If both rows arrive with an empty cell, the person following up needs the earlier answer to decide whom to contact.',
      'Google Forms is a practical starting point for a team already reviewing submissions in Sheets. Typeform is worth comparing when the order and pacing of the questions affect how people explain their circumstances. Ask a respondent to correct an earlier answer. A form that feels effortless on the way forward can become awkward when someone needs to revisit a long section.',
      'SurveyMonkey is particularly useful to investigate when the outcome is an analysis across groups of respondents. Jotform is relevant when an individual submission starts work, such as collecting a file, reviewing an expense or approving a registration. Different people may own the questionnaire and the process that follows it. Include both in the trial.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A poll result, a registration and an approval request require different records after submission.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'surveymonkey': 'Survey research',
          'typeform': 'Guided form',
          'jotform': 'Intake',
          'googleforms': 'Spreadsheet',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'surveymonkey': 'Response breakdown',
          'typeform': 'Question sequence',
          'jotform': 'Application record',
          'googleforms': 'Response row',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'surveymonkey',
      pros: ['Analyze groups of respondents'],
      cons: ['Poorly designed branches distort comparisons'],
    },
    {
      slug: 'typeform',
      pros: ['Pace a short interview'],
      cons: ['A long sequence adds taps'],
    },
    {
      slug: 'jotform',
      pros: ['Collect material for a decision'],
      cons: ['Attachments require retention rules'],
    },
    {
      slug: 'googleforms',
      pros: ['Review answers in Sheets'],
      cons: ['Manual edits can disturb raw data'],
    },
  ],

  textOverall: {
    title: 'The denominator behind a response rate',
    paragraphs: [
      'Submit a complete form, skip an optional question and bypass a branch. Export all three records and see whether an analyst can tell them apart.',
      'If 100 people answer the first question and 30 qualify for a follow-up that 24 complete, the completion rate among eligible respondents is 80 percent. Dividing by all 100 answers a different question. Check that the exported data preserves the information needed to reconstruct both figures.',
      'Try renaming a choice after some responses have arrived. Decide whether the reports should combine old and new labels or preserve them separately. A short question identifier can save an analyst considerable work when a survey is repeated next quarter.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Use SurveyMonkey for grouped analysis, Typeform for guided questions, Jotform for operational intake and Google Forms for a simple Sheets handoff.',
  },
}
