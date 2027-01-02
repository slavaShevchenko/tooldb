import type { ToolContent } from '~/types/toolContent'

export const skedpalContent: ToolContent = {
  overview: `A writer can reserve uninterrupted time for drafting while fitting short administrative jobs into gaps. The plan depends on honest estimates and a distinction between flexible work and fixed appointments.

Leave room for interruptions. A calendar filled to the minute gives a scheduling tool very few ways to recover from a delay.

## How SkedPal works

Tasks carry a duration, a priority and an optional due date or date window. Tasks are assigned to a map, and SkedPal only schedules them inside that map's windows. The scheduler then fills available calendar time with tasks according to priority, due date and duration, respecting your existing commitments, which it reads from a connected calendar.

Google Calendar, Outlook and iCloud calendars are supported, and SkedPal both reads existing events so it does not schedule over them and writes scheduled task blocks back so they appear in the calendar you actually look at. Task sources can also be connected, so tasks created in Todoist, Asana and similar tools flow into SkedPal for scheduling rather than being maintained in two places.

If you have forty hours of Deep Work queued and eight hours of Deep Work map available this week, the tool tells you so, and that conversation with yourself is the point. Team features extend the model to shared scheduling, where a manager can assign tasks to colleagues and see capacity across the team, and where a shared calendar governs what is available.

## Integrations and Sync

Akiflow is a task aggregation and time-blocking tool with strong integrations and a keyboard-driven interface, but its scheduling is more manual and less algorithmic. Sunsama is a daily planning ritual tool: guided, manual, reflective, excellent for people who want to decide deliberately each morning rather than have an algorithm decide. Todoist and TickTick are task managers with calendar views but no real scheduling engine. TimeTree, Amie and Notion Calendar are calendars with task features rather than schedulers. SkedPal's position is the deepest scheduling algorithm at the lowest price in the category, with less project management around it than Motion and less daily-planning ritual than Sunsama.

If you do not estimate task durations, or if your work is not decomposable into blocks, the scheduler has nothing to work with, and the tool will feel like overhead. Creative, exploratory or open-ended work resists duration estimates, and people whose days are dominated by such work may find the rigidity counterproductive. Rescheduling is but can be disorienting, because your day rearranges itself and you must trust the result rather than recognise it. Integration coverage is narrower than Motion's or Akiflow's, and tools outside the supported list require manual entry. Mobile experience is functional but the product is desktop-first in practice.`,
  sources: [
    { label: 'SkedPal website', url: 'https://www.skedpal.com' },
  ],
}
