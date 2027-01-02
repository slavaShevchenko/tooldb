import type { ToolContent } from '~/types/toolContent'

export const lovableContent: ToolContent = {
  overview: `A small agency can show a client how a member portal might work before deciding on the final data model. Build two roles into the first draft. It is cheaper to discover that a client needs separate staff and customer views while the data is still fictional.

## How Lovable works

Lovable generates React frontends, Supabase backends, authentication systems, and deployment infrastructure — handling the entire application stack automatically. Users describe applications in natural language — "Build a project management app with task boards, user authentication, and team collaboration" — and Lovable generates complete working applications. The output includes React components for the interface, Supabase database schemas for data storage, authentication systems for user management, and deployment configurations.

Lovable automatically configures Supabase — an open-source Firebase alternative — providing PostgreSQL databases, authentication, file storage, real-time subscriptions, and API endpoints. The Supabase foundation provides scalability and reliability suitable for real applications. The visual editing interface bridges AI generation with human refinement. After initial generation, users edit applications visually through an interface while Lovable maintains code synchronization. Change a button color visually, and the underlying React code updates. Modify database fields through visual forms, and Supabase schemas adjust.

Lovable handles domain assignment, SSL certificates, build processes, and hosting automatically. Applications go from concept to accessible URLs in minutes rather than hours or days of infrastructure configuration. Users generate initial applications, then refine them through conversation — "Add a dashboard showing user statistics," "Change the color scheme to blue," "Implement email notifications for new tasks." Lovable understands existing application context and makes appropriate modifications across frontend and backend.

Generated applications include user registration, login, password reset, email verification, and session management. Users describe data requirements — "users have profiles with name, email, and avatar" or "tasks belong to projects and have status, priority, and due dates" — and Lovable generates appropriate database schemas with relationships, indexes, and validation rules.

Pre-built templates for project management tools, CRM systems, e-commerce sites, and internal dashboards offer foundations you can customize through conversation. You can export generated application code for self-hosting, further customization, or migration to traditional development environments.

The generated code quality, while functional, may not match hand-crafted code for complex applications. Professional developers reviewing generated code might identify optimization opportunities, architectural improvements, or code organization enhancements. The generated applications work but may benefit from developer refinement for production scale.

The reliance on specific technology choices (React, Supabase, Tailwind CSS) means generated applications follow particular technology patterns. Teams wanting different technology stacks must adapt generated code or use alternative builders.`,
  sources: [
    { label: 'Lovable website', url: 'https://lovable.dev/' },
  ],
}
