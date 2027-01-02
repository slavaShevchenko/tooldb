import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['pandadoc', 'docusign', 'adobesign', 'dropboxsign'] as const

export const pandadocVsDocusignVsAdobesignVsDropboxsign: ComparisonPageData = {
  slug: 'pandadoc-vs-docusign-vs-adobesign-vs-dropboxsign',
  title: 'PandaDoc vs DocuSign vs Adobe Sign vs Dropbox Sign',
  description: 'Compare PandaDoc, DocuSign, Acrobat Sign and Dropbox Sign when a proposal changes after the first person signs.',
  category: ['productivity', 'sales'],
  date: 'September 28, 2026',
  updatedAt: '2027-01-01',
  readTime: '4 min read',
  tools: comparisonTools,
  sources: [
    { label: 'PandaDoc', url: 'https://www.pandadoc.com/' },
    { label: 'DocuSign', url: 'https://www.docusign.com/' },
    { label: 'Adobe Sign', url: 'https://www.adobe.com/acrobat/business/sign.html' },
    { label: 'Dropbox Sign', url: 'https://www.dropbox.com/sign' },
  ],

  overview: {
    title: 'At a glance',
    description: 'List the steps before anyone signs and the records that must remain available when a deal changes.',
  },

  textOverview: {
    title: 'Before and after the signature',
    paragraphs: [
      'A buyer asks for a smaller order while the agreement awaits a second signature. The difficult part is keeping the superseded quote out of circulation.',
      'Think of the agreement as a chain of documents. A proposal describes the buyer’s choices, an internal review confirms the terms, a signature request identifies the document being accepted and an archive preserves the result. A team can spend most of its time on any one of those steps.',
      'PandaDoc is worth examining when salespeople repeatedly rebuild the proposal before it reaches the signer. Use a sample with a discount that needs a manager’s approval. Docusign and Acrobat Sign are natural candidates when the approved PDF already exists. With Acrobat Sign, include the person who prepares the form in Acrobat and ask them to show which work carries into the signing request.',
      'Dropbox Sign is another option for recurring document requests and teams embedding a signature flow in their own application. In an embedded flow, a buyer closing a browser tab does not prove that the agreement failed. The application needs a reliable way to discover the final state before offering another signature request.',
    ],
  },

  differences: {
    title: 'Where to start',
    description: 'A team that drafts quotes has different needs from one that just needs a signature on a finished agreement.',
    items: [
      {
        feature: 'Focus',
        icon: 'target',
        values: {
          'pandadoc': 'Proposal',
          'docusign': 'Signature routing',
          'adobesign': 'PDF workflow',
          'dropboxsign': 'File handoff',
        },
      },
      {
        feature: 'Example',
        icon: 'list-checks',
        values: {
          'pandadoc': 'Pricing table',
          'docusign': 'Ordered recipients',
          'adobesign': 'Acrobat document',
          'dropboxsign': 'Signature request',
        },
      },
    ],
  },

  prosAndCons: [
    {
      slug: 'pandadoc',
      pros: ['Prepare terms and collect signatures in one process'],
      cons: ['Product data needs maintenance'],
    },
    {
      slug: 'docusign',
      pros: ['Define who acts next'],
      cons: ['A changed recipient can interrupt routing'],
    },
    {
      slug: 'adobesign',
      pros: ['Keep review close to the source PDF'],
      cons: ['A new PDF needs version control'],
    },
    {
      slug: 'dropboxsign',
      pros: ['Start with an existing document'],
      cons: ['A folder alone cannot explain why terms changed'],
    },
  ],

  textOverall: {
    title: 'A correction after the first signature',
    paragraphs: [
      'Send a sample to two internal accounts. Change the quantity, withdraw the old request and check what each recipient sees in the original email.',
      'Keep the identifier of the old request and a copy of the proposed change. Ask the sender to show which version remains actionable and what the first signer now sees. A team should agree with its own legal or records adviser which changes require a fresh agreement and what history it needs to retain.',
      'Measure the procedure after signing, too. Someone outside the sales team should be able to match a downloaded agreement to a particular customer and order without opening a salesperson’s private mailbox. Include access to that archive when comparing contract terms.',
    ],
  },

  verdict: {
    title: 'Which one should you choose?',
    description: 'Start with PandaDoc for changing proposals, DocuSign for routing, Acrobat Sign for PDF review and Dropbox Sign when the file is already final.',
  },
}
