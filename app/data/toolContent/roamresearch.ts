import type { ToolContent } from '~/types/toolContent'

export const roamresearchContent: ToolContent = {
  overview: `A researcher following a topic across several interviews can collect mentions of a concept without moving every passage into a single document. Use consistent names for people and projects so related references remain easy to find.

Keep original source details beside important claims. A dense set of links alone cannot tell you where an idea came from.

## How Roam Research works

Everything you write is a bullet, bullets nest, and each bullet is an addressable object with a stable identifier. Pages hold blocks, and pages are created implicitly: typing a name inside double brackets links to it and brings it into existence if it did not exist. There is no folder hierarchy and no requirement to decide where a note belongs before writing it, which is the essential departure from conventional note-taking. The assumption is that structure should emerge from use rather than be imposed in advance, and that the cost of filing is high enough to suppress capture.

Every page displays the pages that link to it, and also unlinked mentions of its title elsewhere in the graph, which can be converted to links. Over time a page about a concept accumulates every context in which that concept appeared, without anyone having built an index. Block references let you pull a single bullet into another location, and block embeds render a block or its children inline, so the same material can live in a project page, a daily note and a summary simultaneously with one source of truth. Page embeds do the same for whole pages.

Filter blocks combine conditions such as page, tag, text content, date, checkbox state and logical operators into saved views, which can act as dynamic dashboards: every open task tagged with a project, every block mentioning a client, everything written this month containing a keyword. More advanced querying is possible through community-developed tools. Task management is supported through todo checkboxes, date markers for due and scheduled, and recurrence.

## Daily Notes and Blocks

Extensibility comes through roam/js, where users write JavaScript that runs in their own graph, and through a community ecosystem of extensions, themes and tools. Roam is a hosted web application with iOS and Android clients. Your notes are accessible only through Roam, and if the service stops, your working environment stops with it, leaving only exports.

Reflect, Mem and Capacities offer AI-assisted networked note-taking in hosted form. Athens Research, an open-source Roam clone, ceased active development, which is a cautionary example of how dependent this category is on sustained maintenance. Roam's position now is that of the originator with a loyal community, a distinctive block model, and less momentum and less polish than its main alternatives.

The subscription funds a small company, and buyers should weigh the continuity risk that comes with a paid, proprietary, hosted product whose development pace has varied. Data lives on vendor servers with export as the escape hatch.`,
  sources: [
    { label: 'Roam Research website', url: 'https://roamresearch.com' },
  ],
}
