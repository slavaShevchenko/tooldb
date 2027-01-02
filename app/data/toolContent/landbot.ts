import type { ToolContent } from '~/types/toolContent'

export const landbotContent: ToolContent = {
  overview: `Landbot lets you lay out a chat as a series of connected questions and actions. Its visual approach is useful when a colleague who understands the process needs to review the logic. A booking flow, for instance, can take different routes for a new customer, a returning customer and someone who only wants to change an appointment.

## Designing a conversation that can change direction

For a quote request, ask for a project type before collecting contact details. Walk back one step and choose a different answer. If the original choice stays in the lead record, sales may receive a request with contradictory information.

## How Landbot works

The builder includes real-time preview functionality that lets you test conversations as you build them. The platform's multi-channel deployment capabilities let you create once and deploy everywhere. Landbot supports deployment on websites through customizable widgets, WhatsApp Business API, Facebook Messenger, and other messaging platforms from a single chatbot design. You can customize the appearance and behavior of your chatbot for each channel while sharing the same underlying conversation flow.

Landbot supports rich media including images, videos, carousels, and file uploads that make conversations engaging and informative. You can create product recommendation flows that guide users through preferences and suggest appropriate items, lead qualification processes that collect detailed information through natural conversation, and interactive calculators that provide personalized quotes or estimates. The platform's conditional logic allows conversations to adapt based on user responses, creating personalized experiences that feel tailored to each individual.

The integration capabilities connect Landbot chatbots with the business systems and data sources you already use. Native integrations with popular CRM systems, email marketing platforms, databases, and business applications allow your chatbots to read from and write to external systems in real-time. You can automatically create leads in your CRM when chatbot conversations collect contact information, send conversation transcripts to email marketing systems for follow-up campaigns, or retrieve product information from databases to provide accurate recommendations.

Landbot's analytics and optimization features help businesses continuously improve their conversational experiences. The platform tracks detailed metrics including conversation completion rates, drop-off points, user engagement patterns, and conversion rates.

## Visual Flow Builder

Landbot's collaboration features let teams work together on chatbot development efficiently. The platform supports multiple team members working on the same chatbot projects with version control and change tracking. You can assign different conversation flows to team members, review changes before deployment, and maintain consistent quality across your conversational experiences. For marketing teams, product teams, and customer success teams collaborating on chatbot projects, these features provide essential organization and quality control.

The platform's template library provides pre-built chatbot designs for common use cases that accelerate implementation. Landbot's AI capabilities enhance chatbot conversations with natural language understanding and intelligent responses. You can combine structured conversation flows with AI-powered understanding to create chatbots that handle both predictable scenarios and unexpected user inputs gracefully.

Landbot lets you define conditions that trigger handoff to live agents, such as when users express frustration, request human assistance, or encounter situations beyond the chatbot's capabilities. The platform's educational content covers conversational design principles, chatbot strategy, and optimization techniques in addition to technical platform usage.`,
  sources: [
    { label: 'Landbot website', url: 'https://landbot.io' },
  ],
}
