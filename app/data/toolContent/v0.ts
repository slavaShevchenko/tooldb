import type { ToolContent } from '~/types/toolContent'

export const v0Content: ToolContent = {
  overview: `Bring a small slice of a real interface, such as a filterable orders table. Ask for empty, loading and error states alongside the happy path. A convincing populated table can hide the work needed to connect pagination and authorization to your existing backend.

## How v0 works

Developers describe desired interfaces in natural language — "Create a dashboard with a sidebar navigation, data table with filtering, and chart visualization" — and v0 generates complete React components. The output includes layout structure, styling, interactive elements, and responsive design.

Developers receive components matching industry standards rather than experimental or inconsistent UI elements. Generated components use Tailwind utility classes for styling, providing consistent, readable, and customizable code. Developers familiar with Tailwind can modify generated styles. The utility-first approach avoids CSS specificity issues and makes components portable across projects.

After initial generation, developers refine components through natural language — "Make the primary buttons blue," "Add hover animations," "Change the layout to two columns." v0 applies modifications while preserving previous work. The code export options integrate smoothly into existing projects. Generated components export as shadcn/ui components, standalone React files, or directly to Next.js projects. The code follows modern React patterns with hooks, TypeScript support, and proper component composition. Developers can copy generated code into projects or use the Vercel integration for automatic deployment.

## Code Export

Responsive design generation handles multiple screen sizes. v0 creates components that adapt to mobile, tablet, and desktop displays automatically. The generated code includes responsive breakpoints and flexible layouts following modern design principles. Components use TypeScript, follow React conventions, implement accessibility attributes, and structure code readably. Developers can extend generated components without fighting poor code quality.

Generated components provide the visual layer — developers must add application-specific logic, API integration, and data handling. The dependency on shadcn/ui and Tailwind CSS means generated code assumes these technologies. Projects using different component libraries or CSS approaches must adapt generated code. The opinionated technology stack limits applicability to projects already using or willing to adopt these tools.`,
  sources: [
    { label: 'v0 website', url: 'https://v0.app/' },
  ],
}
