import type { ToolContent } from '~/types/toolContent'

export const githubcopilotContent: ToolContent = {
  overview: `For a bug involving dates, start with a failing test that captures the expected time zone. Ask Copilot for a focused change and review the diff before accepting it. Code that passes one example can still break daylight saving transitions or older data formats.

## How GitHub Copilot works

The underlying AI models power Copilot's suggestions through training on vast amounts of public code from GitHub repositories. When suggesting code, Copilot doesn't just autocomplete syntax — it predicts entire functions, algorithms, and implementations based on the semantic context of what you're building.

Copilot Chat adds conversational AI directly in the IDE sidebar. Developers frequently use Copilot Chat to debug errors by pasting error messages and asking for explanations, request code reviews of selected snippets, generate unit tests for functions, or learn new language features.

Codebase awareness distinguishes Copilot from generic AI assistants. When suggesting code, Copilot considers not just the current file but related files, imported modules, function signatures, and type definitions across your project. A developer working on a React component gets suggestions using the project's actual UI library, state management approach, and coding patterns.

The inline suggestion experience works through ghost text appearing in the editor. You can accept suggestions with Tab, partially accept them by typing further, or reject them by continuing to type something different. Experienced developers often use Copilot suggestions as starting points, modifying them to fit specific requirements.

Multi-file refactoring capabilities allow Copilot to suggest changes across entire codebases. When renaming a function that's used in multiple files, Copilot identifies all usages and offers to update them consistently. When changing a data structure's shape, Copilot suggests updates to all code that accesses that structure.

## Copilot Workspace

Copilot can generate unit tests for functions, create test cases based on function signatures, and suggest edge cases that might not be obvious. Developers describe testing requirements in comments, and Copilot produces test code following the project's testing framework conventions.

Documentation generation automates the tedious work of writing code documentation. Copilot can generate JSDoc, Python docstrings, and other documentation formats based on function implementations. It explains what functions do, describes parameters, and documents return values.

Organizations can configure policy controls restricting which code repositories Copilot can reference. Private network deployment options exist for regulated industries. The training data transparency helps organizations understand what Copilot might suggest. GitHub provides documentation about Copilot's training methodology, content filtering practices, and code suggestion provenance. Organizations concerned about code quality or licensing can evaluate Copilot's outputs through this lens. Some organizations restrict Copilot usage to specific repositories or require manual review of generated code.

The benefit isn't just speed — it's reduced cognitive load. Developers spend less mental energy remembering syntax, library APIs, and common patterns, freeing cognitive resources for higher-level problem-solving. Developers must review Copilot suggestions critically, not blindly accept them. The AI doesn't understand software engineering — it predicts likely code based on patterns.

As the platform continues evolving with features like Workspace, improved context understanding, and deeper IDE integration, it increasingly blurs the line between human and AI contribution to code.`,
  sources: [
    { label: 'GitHub Copilot website', url: 'https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan' },
  ],
}
