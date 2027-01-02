import type { ToolContent } from '~/types/toolContent'

export const motionContent: ToolContent = {
  overview: `Give a task a deadline and an honest estimate, then add an urgent meeting in the middle of the proposed work block. Check which lower-priority item moves. A packed schedule is only useful if it shows you what no longer fits.

## How Motion works

Motion places tasks around existing calendar events using details such as priority, duration and deadline. You can also specify how much work belongs in one sitting. Reading a draft might fit into three short gaps. Running a client interview needs one continuous block.

## When the first estimate is wrong

A two-hour proposal can easily turn into a morning of research followed by a short writing session. Split those parts if you need different materials or people for each. A calendar full of precise blocks is only useful when the underlying estimates are realistic.

At the end of a busy day, inspect what moved. If the same important task keeps slipping, the remedy may be a smaller scope or a different deadline.`,
  sources: [
    { label: 'How automatic scheduling works', url: 'https://www.usemotion.com/help/time-management/auto-scheduling/reference-auto-scheduling' },
    { label: 'Motion website', url: 'https://usemotion.com' },
  ],
}
