import type { ToolContent } from '~/types/toolContent'

export const poeContent: ToolContent = {
  overview: `A writer comparing editing suggestions can give a few bots the same paragraph and style guide. Keep the original close by and flag edits that alter meaning. Different bots may include their own instructions, so the exercise compares the whole experience rather than isolating the base model.

## How Poe works

Poe (Platform for Open Exploration) by Quora solves a growing problem in the AI landscape: fragmentation across dozens of AI services. Users send the same prompt to multiple models simultaneously and compare responses directly. Users create specialized AI bots with custom instructions, knowledge bases, personality traits, and capabilities. A legal professional might create a bot trained on legal terminology and case law. A teacher might create a tutoring bot for specific subjects. A writer might create a brainstorming partner with specific creative approaches.

Bot creators earn revenue based on usage through Poe's creator program. The platform's approach to model selection reflects practical AI usage patterns. Poe recognizes this reality by providing easy access to multiple models rather than forcing users to choose one ecosystem.

Creators can provide detailed instructions shaping bot behavior, personality, and response style. Knowledge bases allow bots to reference specific information — company policies, academic papers, product documentation — providing specialized expertise. The conversation management system organizes interactions across multiple models and bots. Users maintain separate conversation threads with different models and bots, preserving context and history. The interface clearly distinguishes which model or bot is active in each conversation.

Poe depends on underlying model providers for capability, reliability, and updates. The platform can't improve underlying models, only provide access to them. Poe must manage usage across multiple models with different rate limits and policies. The platform balances fair usage across all subscribers while providing maximum access within provider constraints.`,
  sources: [
    { label: 'Poe website', url: 'https://help.poe.com/hc/en-us/articles/19944206309524-Poe-FAQs' },
  ],
}
