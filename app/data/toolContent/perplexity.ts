import type { ToolContent } from '~/types/toolContent'

export const perplexityContent: ToolContent = {
  overview: `When comparing software plans, ask for the official pricing page and the help article that describes a specific limit. Open both. An older announcement may describe a feature accurately while saying nothing about which customers can use it today.

## How Perplexity works

Every response includes inline citations linking to source material, so you can verify information accuracy and dive deeper into topics. The citation system builds trust while maintaining the convenience of AI-synthesized information. Pro Search mode enables advanced multi-step reasoning for complex questions. The system breaks down difficult problems into sub-questions, searches for relevant information for each component, synthesizes findings, and presents answers. The multi-step approach produces more thorough answers than single-pass search.

You can upload documents, PDFs, images, and other files for AI analysis, summarization, and question answering. Researchers can upload academic papers and ask questions about specific sections. Business professionals can upload reports and request summaries or analysis. Students can upload textbooks and get explanations of concepts.

The collections feature helps users organize research around specific topics. Users create collections for projects, subjects, or ongoing research interests, then save relevant searches and answers within them. Collections can be shared with collaborators, enabling team research projects with shared knowledge bases.

## Cited Search

The main search interface provides clean, readable answers with expandable citations. You can click citations to view source material in context without leaving the page. The visual hierarchy distinguishes between synthesized content and source references.

Perplexity's approach to AI search differs from ChatGPT and Claude by emphasizing verifiability through citations. The system provides overviews and summaries rather than detailed analysis. Researchers must still read full sources for complex projects. Source selection algorithms determine which information appears in answers. Users should verify that answers represent balanced viewpoints rather than algorithmic selection bias.

Search queries are processed through Perplexity's servers and potentially through AI model providers. As AI capabilities continue advancing, Perplexity's approach to cited, current information search positions it as essential infrastructure for knowledge work in the AI era.`,
  sources: [
    { label: 'Perplexity website', url: 'https://www.perplexity.ai/help-center/en/articles/10352155-what-is-perplexity' },
  ],
}
