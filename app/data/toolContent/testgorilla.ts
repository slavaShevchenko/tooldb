import type { ToolContent } from '~/types/toolContent'

export const testgorillaContent: ToolContent = {
  overview: `Ask someone already doing the job to complete a proposed assessment. Compare the questions with tasks from their last week. Remove sections unrelated to the position and tell candidates how long the exercise takes and how to request an accommodation.

## How TestGorilla works

Rather than creating assessments from scratch, hiring teams select relevant tests from the library and combine them into custom evaluation batteries tailored to specific roles. A software engineering candidate might complete coding challenges plus system design questions, while a customer success candidate completes communication scenarios plus empathy assessments.

TestGorilla integrates natively with major applicant tracking systems including Greenhouse, Lever, Workable, and SmartRecruiters. Assessment invitations trigger automatically when candidates advance to specific pipeline stages, and results sync back into candidate profiles for unified evaluation.

A SaaS company might add questions about their specific product category, while a consulting firm might include case studies reflecting their client base.`,
  sources: [
    { label: 'TestGorilla website', url: 'https://testgorilla.com' },
  ],
}
