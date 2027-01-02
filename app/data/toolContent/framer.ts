import type { ToolContent } from '~/types/toolContent'

export const framerContent: ToolContent = {
  overview: `A studio publishing case studies can design a common layout for the title, project summary and gallery. Build one unusually long entry and one without a hero image before asking colleagues to fill the collection.

If each story needs a different narrative structure, plan where editors can vary the layout.

## How Framer works

Framer's effects system covers scroll-linked animation, appearance transitions, hover and press states, parallax, and component variants that change with viewport or interaction, all configured visually. In most page builders, achieving the same result means writing custom JavaScript or accepting a library of pre-set animations. In Framer, it is part of the design surface.

Layout uses a system of stacks, grids and responsive breakpoints that behaves like modern CSS layout rather than absolute positioning. Elements can be set to fill, hug or fixed dimensions, spacing and padding are controlled directly, and breakpoint overrides let a layout rearrange for tablet and phone. Components and variants allow a button, card or navigation element to be defined once with multiple states, then reused, which is the same idea as a design system and makes larger sites maintainable.

Fonts can be uploaded or drawn from integrated libraries, and text styles are managed as reusable definitions. Performance is a design constraint in Framer in a way it is not in most builders, and sites built carelessly can still be slow, but the defaults are good.

The content management system is built in and is more capable than the label suggests. Collections define structured content types with typed fields, and collection pages render each item from a template, which is how a blog, a case-study archive, a jobs board or a product list gets built without a developer. Localisation supports translating a site into multiple languages with per-locale content and routing.

A prompt can generate a complete page layout with copy and imagery, wireframes can be produced from a description, copy can be rewritten or translated, and images can be generated or edited. Framer sites are React, and code components can be inserted, either written in the platform's editor or imported, allowing custom logic, third-party embeds, data fetching and interactions that the visual system cannot express.

Framer supports adding products and taking payments through third-party integrations, and it handles simple storefronts and digital product sales. Anyone building a real store should treat Framer as the marketing site and use a dedicated commerce platform for the shop.

The CMS is capable but shallower than Webflow's for complex relational content, editorial workflows and large multi-author publications. The ecosystem of templates, plugins and third-party expertise is smaller than WordPress or Webflow, though it is growing. Team permissions and enterprise governance are less mature than the incumbents.`,
  sources: [
    { label: 'Framer website', url: 'https://www.framer.com' },
  ],
}
