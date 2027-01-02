import type { ToolContent } from '~/types/toolContent'

export const ashbyContent: ToolContent = {
  overview: `A recruiting lead can examine where candidates spend the longest time in a process. Time waiting for an interview and time waiting for a hiring decision often require different fixes.

Agree on stage names across departments before comparing teams that run different interview formats.

## How Ashby works

The central design decision is that everything shares one database. In most legacy setups an ATS holds pipeline data, a separate CRM holds talent pools and outreach history, and analytics requires syncing both into a warehouse or a reporting tool. Ashby keeps candidates, jobs, emails, interviews, scorecards, offers and sources in the same records, which means a report on sourcing channel performance can be joined against interview outcomes without an engineering project.

Candidates move through configurable stages, and every touchpoint, email, note, calendar invite, file and integration event is stored on the candidate profile. Scorecards are collected per interview against role-specific attributes, and hiring teams debrief inside the platform rather than in email threads. Offer approvals route through configured chains, and offer letters can be generated and signed.

Recruiters build talent pools from past applicants, sourced profiles and event contacts, then run multi-step email sequences with open and reply tracking. Because the CRM and ATS share data, a passive candidate nurtured for six months keeps the full history when they eventually apply, and a rejected applicant can be re-engaged without losing their prior interview record. Inbound applications from career pages, employee referrals and job boards land in the same pipeline as sourced candidates.

Recruiters send availability links, and Ashby reads interviewer calendars to propose slots, books rooms or video links, sends interview kits and reminders, and reschedules without a manual loop of emails. Panel interviews with multiple interviewers, sequential interview days and cross-time-zone hiring are handled in the same flow, which removes a large amount of recruiter coordination work.

Reports on funnel conversion, time in stage, offer acceptance, interviewer load, source effectiveness and pipeline diversity are built on live data and can be saved, shared and scheduled. Custom report builders let recruiting leaders answer questions without waiting for a data team. Benchmarking against other Ashby customers is available for some metrics, which smaller companies cannot produce on their own.

The integration and platform layer includes two-way sync with LinkedIn Recruiter, Slack notifications, connections to HRIS, payroll, background check, assessment and e-signature tools, a public API, webhooks for custom automation, single sign-on and automated user provisioning. The marketplace is smaller than Greenhouse's, but it covers the tools most technology companies actually use, and the API is a practical fallback.

Lever has strong nurture marketing and a large installed base under its Employ parent. Contracts are quoted after a demo, are billed annually and are commonly described as based on total company headcount rather than on the number of recruiter seats, which benefits companies with many hiring managers and few recruiters.

The integration marketplace is smaller than Greenhouse's, so niche assessment or job board tools may require custom API work. Ashby is also weaker than Greenhouse in some public-sector, healthcare and heavily regulated procurement contexts simply because it is newer.

The product fits venture-backed and growth-stage technology companies that hire for professional roles and want one system for sourcing, pipeline and analytics. It fits recruiting teams that report on their own numbers and want that reporting to be real-time.

Ashby is the option for companies that would otherwise pay for an ATS, a CRM, a scheduler and a reporting layer separately, and that want recruiting data usable on the day it is created.`,
  sources: [
    { label: 'Ashby website', url: 'https://www.ashbyhq.com' },
  ],
}
