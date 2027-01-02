import type { ToolContent } from '~/types/toolContent'

export const sourcegraphContent: ToolContent = {
  overview: `Before changing an API response, search for both the field name and the client methods that wrap it. Include generated clients and internal examples in the review. Text matches can uncover an unexpected dependency, but they can also turn up abandoned fixtures and old documentation.

## How Sourcegraph works

Developers jump to function definitions, find all references, view call hierarchies, and understand dependencies across repositories. Click a function call and see its implementation even if it lives in a different repository. Sourcegraph parses code into abstract syntax trees, understanding language semantics rather than just text. The platform supports dozens of languages with varying levels of intelligence depth.

Code monitoring alerts about changes to specific code patterns. Developers subscribe to searches — "any changes to payment processing code" or "new uses of deprecated API" — and receive notifications when matches change. IDE extensions bring Sourcegraph capabilities into developer environments. VS Code, JetBrains, and other IDE extensions provide code search, navigation, and Cody access without leaving the editor.

The indexing pipeline handles continuous updates as repositories change, maintaining current search results without performance degradation. The AI capabilities through Cody, while powerful, depend on codebase context quality. Organizations with poorly documented code, inconsistent patterns, or minimal repository structure may receive less relevant Cody responses.`,
  sources: [
    { label: 'Sourcegraph website', url: 'https://sourcegraph.com' },
  ],
}
