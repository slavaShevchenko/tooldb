import type { ToolContent } from '~/types/toolContent'

export const webflowContent: ToolContent = {
  overview: `Webflow gives a designer control over the structure and styling of a website in a visual editor. The decisions still resemble front-end development. An element sits inside a parent, classes carry styles across pages, and a layout that looks balanced on a wide monitor can fall apart as a column narrows. Someone comfortable with spacing, flex layouts and responsive type will get more out of it than someone expecting to choose a theme and replace a logo.

## Where the CMS saves work

A studio publishing a new case study each month can define the project layout once. An editor fills in the client, outcome and images for each new entry. Changes to the shared template carry across the archive.

List the exceptions before you design it. If one project has a video, another has a photo grid and several have no images, a single rigid layout can leave editors working around the design. Try those entries first.

In Webflow’s terms, a Collection holds the records and a Collection page supplies their shared design. A quote, for instance, might have fields for the words, the person and their role. Conditional visibility lets the designer hide the surrounding section when the quote is missing. Put the heading, decorative marks and spacing inside that section too. Otherwise the empty page may still announce a testimonial that nobody supplied.

## The work behind a polished handoff

Imagine giving a restaurant manager a page of seasonal dishes. They need to replace a photograph, change a price and mark a dish unavailable before the lunch service. They probably have no interest in editing a grid or a breakpoint. Build a sample entry with a long name and a portrait photo and let them enter the next dish themselves. If the photo crop cuts off the food, fix the image rules or give the editor a clear crop to prepare.

The shared design is a strength until every entry needs a unique arrangement. A publication with a distinctive layout for each long essay may want several reusable components or a different editorial workflow. Count the number of exceptions before committing the archive to a single content model.

## Hosting and future changes

Webflow distinguishes the plan for an individual site from the Workspace used to organize work and collaboration. A freelancer may pay for tools used across several projects while each client pays separately to publish a site on a custom domain. Work out who owns the site, who owns the domain and who receives renewal notices before launch.

For a site with a live catalog, check the CMS allowance, forms, bandwidth and the permissions required by the people who will publish. If you expect to move later, ask what you can export and how dynamic pages, form processing and editorial access would be rebuilt elsewhere. A copy of the visual layout is only one part of a working website.`,
  sources: [
    { label: 'Webflow website', url: 'https://webflow.com/pricing' },
    { label: 'Webflow CMS templates', url: 'https://help.webflow.com/hc/en-us/articles/33961277976467-Structure-and-style-Collection-pages' },
    { label: 'Conditional content in Webflow', url: 'https://help.webflow.com/hc/en-us/articles/33961320868115-Conditionals' },
  ],
}
