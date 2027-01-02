import type { ToolContent } from '~/types/toolContent'

export const bluejeansContent: ToolContent = {
  overview: `BlueJeans by Verizon was a video conferencing service used for online meetings, events and connections to meeting rooms. Verizon’s service notice states that it stopped offering BlueJeans to new customers on August 8, 2023, and would not renew existing subscriptions. References left in older booking pages and conference room instructions should be treated as migration work.

The obvious replacement is a new meeting link. The less obvious work is finding every place that still issues the old one. A scheduling application can keep sending an obsolete address long after the organizer has started using a different service for calls they arrange by hand.

## Follow the invitation a guest receives

Start with a meeting that a customer can book from the public website. Use an outside email account to request a slot. Look at the confirmation page, calendar attachment, reminder email and rescheduling message. They may pull meeting information from different templates. Change the date and check the new invitation again.

For a recurring meeting, inspect the entire series. Editing the next occurrence can leave every later appointment pointing to the former room. If the original organizer has left the company, identify who owns the calendar and whether it is easier to issue a fresh series from a maintained account.

There is a separate job in a physical conference room. A touch panel, printed quick-start guide or saved directory entry can refer to an old meeting format. Ask someone who did not configure the replacement to join an outside call, share a presentation and return control to the room. Include a guest who needs to join by phone if that was a common requirement.

## Preserving past meetings

Search your organization’s approved storage locations for exported recordings, transcripts and presentation files. A link in a training manual may simply point to an old service page. Confirm that a colleague can actually play the replacement file with the permissions they normally have.

Before deciding on a new platform, separate the needs of internal staff meetings, public events and installed room equipment. A browser link may solve the first case while the second needs registration and moderation, and the third needs tested hardware compatibility. Compare the cost of those complete arrangements instead of using an old BlueJeans subscription figure as the benchmark.`,
  sources: [
    { label: 'Verizon service notice', url: 'https://www.verizon.com/business/service_guide/reg/bluejeans_by_verizon_2023SEP01_mk.pdf' },
  ],
}
