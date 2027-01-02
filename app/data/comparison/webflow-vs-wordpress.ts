import type { ComparisonPageData } from '~/types/comparison'

const comparisonTools = ['webflow', 'wordpress'] as const

export const webflowVsWordpress: ComparisonPageData = {
  slug: 'webflow-vs-wordpress',
  title: 'Webflow vs WordPress for a client website',
  description: 'Who can publish a case study, change its layout or move the site to another host? Compare Webflow with self-hosted WordPress before handing over the keys.',
  category: ['web-development'],
  date: 'September 26, 2026',
  updatedAt: '2027-01-01',
  readTime: '5 min read',
  tools: comparisonTools,
  overview: {
    title: 'Who looks after the site after launch?',
    description: 'Webflow is a good starting point when a designer owns the layout and the client fills in content. Self-hosted WordPress makes sense when the client wants a choice of hosts or already depends on a particular plugin.',
  },
  textOverview: {
    title: 'The first change request',
    paragraphs: [
      'Imagine an agency handing over a portfolio of 30 projects. A week later the client wants to add a customer quote to every case study. Six customers have approved a quote so far. The other 24 pages need to look finished without one.',
      'In Webflow, you can give the Projects Collection a quote field and connect it to the shared Collection page. Set the quote section to appear only when it has content. Check the surrounding margin and heading on an empty entry. An editor can now add a quote without laying out a page.',
      'In WordPress, decide whether a quote belongs in the article or in a fixed position across all projects. For the first case, an editor can insert a Quote block. For the second, plan how to store a separate field and display it in a template. That may involve a plugin or theme code. A block theme gives you the Site Editor for shared layouts.',
      'Here, WordPress means software from WordPress.org installed with a host you choose. WordPress.com bundles hosting with its service, so the cost and maintenance questions are different.',
      'It helps to give the client a content model before showing either editor. Take a single project, mark the title, hero image, outcomes and credits, and underline anything that varies. If two studios collaborated, do their names need to link to separate profile pages? If so, storing a paragraph of names will make a future studio directory harder to maintain.',
      'That decision lives underneath the visual design. In Webflow a reference field can connect a project to another Collection. In WordPress a site might use categories, a separate post type or a plugin providing custom fields. Ask the developer to show how the relationship is edited and what happens when the same studio changes its name. For a site with a dozen projects, a simple text field may still be a reasonable compromise.',
    ],
  },
  differences: {
    title: 'What to put in the project brief',
    description: 'Agree on these responsibilities before comparing quotes from developers.',
    items: [
      { feature: 'Repeated pages', icon: 'layout-grid', values: { webflow: 'Define fields in a Collection and design its page once.', wordpress: 'Choose a post type and template. Decide which blocks editors can change.' } },
      { feature: 'Hosting', icon: 'server', values: { webflow: 'For a live Webflow CMS site, budget for a Site plan with CMS support.', wordpress: 'Select a compatible host and check which updates and backups it handles.' } },
      { feature: 'Design changes', icon: 'palette', values: { webflow: 'A change to the Collection template affects every item using it.', wordpress: 'With a block theme, check which posts use the template before saving a change.' } },
      { feature: 'Recurring costs', icon: 'dollar-sign', values: { webflow: 'Check the site allowance and any paid Workspace seats separately.', wordpress: 'Include hosting, plugin renewals and maintenance time.' } },
    ],
  },
  prosAndCons: [
    {
      slug: 'webflow',
      pros: ['One visual template can cover a whole project archive.', 'A designer can change the layout without maintaining a separate theme repository.'],
      cons: ['A new type of page may require changes to the Collection structure.', 'A future move to another CMS needs a plan for rebuilding templates and field connections.'],
    },
    {
      slug: 'wordpress',
      pros: ['Editors can mix blocks for projects with unusual stories.', 'The owner can change hosts while keeping WordPress.'],
      cons: ['The handover needs to cover plugin compatibility and recovery.', 'Instructions for a block theme may not apply to a client’s existing classic theme.'],
    },
  ],
  textOverall: {
    title: 'Who can publish and recover a page?',
    paragraphs: [
      'Give the client an editor account, a portrait photo and a long project title. Ask them to publish a draft without a quote, then add one. Watch where they need help. Repeat the test on a phone to catch awkward line breaks and cropped faces.',
      'For the budget, price the first year and the renewal year separately. Include the time to make one shared layout change each quarter. If the client needs a developer each time, that may matter more than the difference between hosting bills.',
      'Try a small mistake as well as a successful edit. Replace an approved image with an older one in a test environment, then let an editor recover the intended version. Reverting a single article, restoring a database and rolling back a deployment can have different effects on work submitted in the meantime. Find out which action is available without a support ticket.',
      'At handover, record the owner of the DNS account, the account paying for hosting, the location of exported content and the person authorized to accept a renewal. A designer’s personal account is an awkward place to leave any of those responsibilities. An extra hour on ownership at launch is easier to budget than trying to recover an inaccessible site during a campaign.',
    ],
  },
  verdict: {
    title: 'Which handover would you prefer?',
    description: 'For a portfolio with one repeatable layout and a designer on call, I would start with Webflow. For a publication with varied story formats, an existing WordPress editor and a maintenance agreement, I would keep WordPress.',
  },
  sources: [
    { label: 'Webflow Collection pages', url: 'https://help.webflow.com/hc/en-us/articles/33961277976467-Structure-and-style-Collection-pages' },
    { label: 'Webflow plans', url: 'https://webflow.com/pricing' },
    { label: 'WordPress Site Editor', url: 'https://wordpress.org/documentation/article/site-editor/' },
    { label: 'WordPress hosting options', url: 'https://wordpress.com/support/com-vs-org/' },
  ],
}
