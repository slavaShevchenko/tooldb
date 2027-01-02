import type { ToolContent } from '~/types/toolContent'

export const connecteamContent: ToolContent = {
  overview: `Move a shift after the rota has gone out and ask a substitute to take it. Then check the original worker’s view. Both people need to know who is expected on site, especially if one of them missed the initial notification.

## How Connecteam works

Connecteam is organized into three independent hubs: Operations (scheduling, time tracking, checklists), Communications (updates, chat, forms), and HR & Skills (training, onboarding, knowledge base). Scheduling uses a drag-and-drop interface with shift templates, availability management, shift swapping, and automatic conflict detection. The GPS-enabled time clock tracks clock-ins with location verification and geofencing to prevent buddy punching. Overtime alerts, break tracking, and timesheet approvals streamline payroll preparation.

Internal communication replaces scattered channels like WhatsApp groups, bulletin boards, and mass texts. Company updates reach every employee's phone with read receipts, comments, and reactions. Digital forms capture inspections, incident reports, and equipment requests with photos and signatures. Everything feeds into a single chronological activity stream that keeps distributed teams aligned.`,
  sources: [
    { label: 'Connecteam website', url: 'https://connecteam.com' },
  ],
}
