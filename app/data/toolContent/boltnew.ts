import type { ToolContent } from '~/types/toolContent'

export const boltnewContent: ToolContent = {
  overview: `Sketch a booking form with a fixed set of sample dates. After the first version works, ask for a change that affects more than one screen, such as a minimum stay. That second request reveals how much effort it takes to keep the generated interface and validation consistent.

## How Bolt.new works

Users describe applications in natural language — "Create a task management app with drag-and-drop Kanban boards" or "Build an e-commerce site with product catalog and shopping cart" — and Bolt.new generates complete working applications. The AI creates frontend components, backend APIs, database schemas, routing, and styling across multiple files.

Generated applications include React or Next.js frontends, Node.js or Express backends, database integration (PostgreSQL, MongoDB, SQLite), authentication systems, and API routes. You can build complete SaaS applications, internal tools, or customer-facing products. Once applications are generated and refined, users deploy to production with one click. Bolt.new handles domain assignment, SSL certificates, build processes, and hosting automatically.

Users see a code editor with syntax highlighting, file browser, terminal access, and live preview. The interface resembles VS Code or similar editors. The live preview updates automatically as code changes, providing immediate visual feedback during development.

Users install npm packages through terminal commands, and Bolt.new handles installation, dependency resolution, and package.json updates. The WebContainers technology executes package installations in the browser sandbox, providing the same experience as local development without environment setup.

## AI App Generation

Bolt.new integrates with database services, allowing applications to persist data across sessions. You can define schemas, execute queries, and manage data through generated admin interfaces or API endpoints. Users generate initial applications, then refine them through conversation — "Add user authentication," "Change the color scheme to blue," "Implement pagination for the product list." The AI understands existing code context and makes appropriate modifications across relevant files.

Multiple you can work on projects together, share workspaces, and review code collaboratively. The browser-based nature means collaboration works without environment synchronization issues. Browser-based execution, while capable, doesn't match the raw performance of local development environments for large applications. Complex builds, heavy compilation, or resource-intensive operations may feel slower locally.

Simple applications generate cleanly, but complex requirements might produce code needing refactoring. Developers should review and improve generated code rather than blindly deploying. The AI provides starting points rather than production-ready final code. Bolt.new supports popular web technologies (React, Next.js, Node.js, PostgreSQL) but doesn't accommodate every framework, language, or tool. Teams using less common stacks might find Bolt.new limiting.

Developers needing maximum performance, custom technology stacks, or complex enterprise applications should use Bolt.new for prototyping alongside traditional development environments for production work. As AI capabilities continue advancing and browser performance improves, Bolt.new's approach to instant, full-stack development positions it as a transformative tool for the next generation of application creators.`,
  sources: [
    { label: 'Bolt.new website', url: 'https://bolt.new' },
  ],
}
