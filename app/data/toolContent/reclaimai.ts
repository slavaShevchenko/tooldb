import type { ToolContent } from '~/types/toolContent'

export const reclaimaiContent: ToolContent = {
  overview: `Put a recurring lunch break and two hours of writing on a shared work calendar. Invite a colleague to request a meeting across one of those blocks. Check which events can move and which appear firmly unavailable to others.

## How Reclaim.ai works

Reclaim inverts this dynamic by treating tasks and focus time as first-class calendar citizens alongside meetings. Task auto-scheduling works by specifying duration and deadline rather than specific time slots. A task requiring two hours before Friday gets scheduled into available calendar gaps automatically, with Reclaim defending that time against new meeting requests. If conflicts emerge, the task moves to alternative slots while still meeting its deadline.

The AI blocks dedicated deep work periods on your calendar and can automatically decline or reschedule meeting requests that conflict with protected focus blocks. Customizable rules define when focus time occurs, minimum duration requirements, and exceptions for specific people or meeting types.

Team scheduling capabilities coordinate multiple calendars to find optimal meeting times, group focus periods, and collaborative work sessions. One-click scheduling converts suggestions into calendar events without manual coordination. Habits tracking adds recurring personal and professional routines — exercise, learning, breaks, preparation time — that automatically schedule around commitments.`,
  sources: [
    { label: 'Reclaim.ai website', url: 'https://reclaim.ai' },
  ],
}
