import type { ToolContent } from '~/types/toolContent'

export const clineContent: ToolContent = {
  overview: `Before following an older setup guide, check whether it assumes a Cline account. Try the editor extension or command line with your chosen provider on a small refactor. Review the diff and run the project’s tests independently before accepting a change.

## How Cline works

Operating as a VS Code extension, Cline can create and edit files, explore codebases, execute terminal commands, control browsers, and automate complex development tasks — all while requiring explicit human approval before taking actions. Complete system access distinguishes Cline from chat-only AI assistants. It creates new files, modifies existing code, installs packages via terminal commands, runs tests, starts development servers, and even controls browsers for testing and research.

Before every file modification, terminal command, or browser action, Cline presents the proposed action and requires explicit approval. Cline can read and understand your entire project structure, analyzing existing code to provide contextually relevant suggestions. When you ask "How does the authentication system work?" Cline explores relevant files, traces function calls, and explains the implementation.

Cline generates new files with appropriate structure, imports, and styling based on project conventions. When editing existing files, it makes surgical changes rather than rewriting entire files. The AI understands diff-style modifications, adding specific lines or replacing sections while preserving surrounding code.

## Terminal Execution

Cline runs npm install, executes tests, starts development servers, runs database migrations, and performs other terminal operations. Each command requires approval, so developers maintain control while benefiting from automation. The AI can control browsers to test applications, research topics, extract information from websites, or interact with web interfaces. Each browser action requires approval to prevent unintended web interactions.

The active community contributes features, reports bugs, creates tutorials, and builds extensions. Developers configure Cline with project-specific instructions, coding conventions, and preferences. The memory system retains context across sessions, remembering project details and past decisions.

Developers must learn effective prompting, understand Cline's capabilities and limitations, and develop workflows incorporating AI assistance. The BYOK model means no included support or service level agreements. Developers rely on API providers for uptime and support rather than a unified platform.`,
  sources: [
    { label: 'Cline website', url: 'https://docs.cline.bot/joining-replit' },
  ],
}
