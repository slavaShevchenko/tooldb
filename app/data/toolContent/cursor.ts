import type { ToolContent } from '~/types/toolContent'

export const cursorContent: ToolContent = {
  overview: `Ask for a narrowly defined feature, such as adding a disabled state to an existing control. Point to a similar component and list the tests that should still pass. An agent may produce a working control while duplicating styles or bypassing the design system.

## How Cursor works

The AI understands what you're trying to accomplish and suggests complete logical changes — renaming variables consistently, updating function signatures across call sites, or implementing the next step in your algorithm. Developers frequently report Tab completions that anticipate changes they hadn't yet articulated, creating a flow state where the editor feels like an extension of their thinking.

Developers describe changes in natural language — "Add user authentication with JWT tokens" or "Refactor this component to use React hooks" — and Composer applies changes across multiple files simultaneously. The AI understands project structure, file relationships, and architectural patterns to make coherent changes that respect existing conventions.

You describe a goal — "Build a dashboard displaying user analytics" — and Agent breaks the task into steps, creates necessary files, implements functionality, runs tests, and iterates based on results. Developers remain in the loop reviewing changes and providing feedback, but the AI handles execution details.

The codebase indexing system gives Cursor deep understanding of your entire project. When you ask questions or request changes, Cursor references relevant code across the entire project. Developers could install Cursor alongside VS Code, import settings and extensions, and immediately experience familiar workflows enhanced by AI capabilities.

Developers ask questions about code, request explanations, debug errors, or brainstorm solutions through natural language dialogue. The chat understands current context — open files, selected code, error messages, terminal output — providing relevant responses rather than generic answers.

Developers can select optimal models for specific needs or let Cursor automatically choose based on task type. Cursor offers local indexing options, configurable data retention, and privacy modes preventing code transmission to external servers. Enterprise you can configure self-hosted models or use privacy-focused providers.

The AI occasionally produces incorrect suggestions, hallucinated code, or misunderstood intent — requiring developer review and correction. Running AI models locally, indexing large codebases, and maintaining context requires more memory and CPU than basic editors. Developers on older hardware or working with codebases may notice performance differences.

Developers must learn effective prompting, understand Composer and Agent capabilities, and develop workflows incorporating AI assistance.`,
  sources: [
    { label: 'Cursor website', url: 'https://cursor.com' },
  ],
}
