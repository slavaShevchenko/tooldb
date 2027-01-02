import type { ToolContent } from '~/types/toolContent'

export const freshserviceContent: ToolContent = {
  overview: `Use a new laptop request to evaluate the service desk. A manager approves the expense, IT prepares the device and the employee confirms delivery. Track the request again when the device is returned. The asset record should still make sense after the ticket closes.

## How Freshservice works

Freshservice provides intelligent ticketing across multiple intake channels including email, chat, phone, self-service portal, and employee app. AI-powered routing automatically classifies, prioritizes, and assigns tickets based on content analysis and historical patterns. Freshservice's asset management and CMDB capabilities provide automated discovery and tracking of hardware, software, network devices, and cloud resources. Asset relationships are mapped visually, so teams can understand dependencies and impact radius when infrastructure components fail.

The self-service portal gives employees instant access to knowledge base articles, service catalog requests, and an AI chatbot that resolves common questions without creating tickets. The portal is customizable with your branding and supports multi-language deployment for global organizations.

Freddy AI powers automation across the platform: ticket classification, resolution suggestions, chatbot conversations, and predictive analytics identifying emerging issues before they escalate.`,
  sources: [
    { label: 'Freshservice website', url: 'https://freshservice.com' },
  ],
}
