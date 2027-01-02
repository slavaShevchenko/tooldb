import type { ToolContent } from '~/types/toolContent'

export const claudeContent: ToolContent = {
  overview: `A product manager comparing two versions of a specification can ask for changed requirements alongside supporting passages. Review the original tables as well. A footnote that changes the scope of a whole section may be easy to overlook in a concise summary.

## How Claude works

Projects organize Claude conversations around specific topics with persistent context. Users create a project, upload relevant documents (style guides, code documentation, research papers), and Claude maintains this context across all conversations within that project. A writer working on a novel can create a project with character sheets, plot outlines, and previous chapters — then Claude references this context automatically. A developer can create a project with codebase documentation and architecture diagrams.

You can edit artifacts directly, run code, and interact with the content while continuing to converse with Claude. Computer Use capabilities allow Claude to interact with desktop applications directly. Claude can move the mouse, click buttons, type text, navigate menus, and interact with software interfaces. You can ask Claude to help with tasks like booking travel, filling out forms, analyzing spreadsheets, or testing applications.

Extended thinking mode allows Claude to spend more time reasoning through complex problems before responding. For difficult mathematical problems, intricate logical puzzles, complex coding challenges, or nuanced philosophical questions, Claude can engage in extended reasoning processes before providing an answer.

Claude's conversational style reflects Anthropic's emphasis on being thoughtful and honest. The model frequently acknowledges uncertainty, expresses nuance, and presents multiple perspectives on complex topics. Rather than giving authoritative-sounding answers to ambiguous questions, Claude explains the different ways reasonable people might approach the issue.

Safety and harmlessness remain central to Claude's design. Constitutional AI training teaches Claude to identify and avoid harmful outputs — not through simple content filtering but through principled reasoning about potential harms. Claude tends to err on the side of caution when requests could lead to harmful outcomes, explaining concerns rather than simply complying.

Writers use Claude for brainstorming, outlining, drafting, editing, and refining long-form content. The model handles nuanced prose, maintains consistent voice across lengthy documents, and provides substantive editorial feedback. The model handles code generation, debugging, refactoring, and explanation across many programming languages. Its long context window allows analyzing entire codebases rather than isolated functions. Developers appreciate Claude's tendency to explain reasoning behind code suggestions rather than just producing snippets, helping programmers learn and understand rather than simply copy-paste.

Researchers upload papers, datasets, and literature reviews, then engage Claude in analysis, summarization, and synthesis. Claude can identify connections across documents, suggest additional research directions, critique methodology, and help structure arguments. The model's careful reasoning style produces more thoughtful analysis than quick pattern-matching approaches.

Heavy users might hit limits faster on long, complex conversations. For knowledge workers who think carefully about their work, Claude often feels like the right conversation partner.`,
  sources: [
    { label: 'Claude website', url: 'https://claude.com/product/overview' },
  ],
}
