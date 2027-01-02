import type { ToolContent } from '~/types/toolContent'

export const codilityContent: ToolContent = {
  overview: `For a frontend role, a realistic exercise might ask someone to repair an existing component and explain a regression. Agree in advance how to value a useful failing test, an incomplete fix and a solution that passes but is difficult to maintain.

Use the same rubric with internal engineers before sending the exercise to candidates.

## How Codility works

A candidate receives a link, opens a browser-based editor and solves one or more problems within a time limit. Solutions are executed against a set of test cases, and scoring is automatic. What distinguishes Codility's historical approach is that a solution is evaluated on two axes: whether it produces correct output for all test cases, and whether it does so within performance constraints.

The test library is maintained by the vendor and covers algorithms, data structures, language-specific problems, SQL, and role-oriented assessments for frontend, backend, mobile, data, quality assurance and other specialisms. Custom questions can be added, and some teams use their own codebase as the basis for an assessment, which improves signal at the cost of setup effort and the risk of leaking internal code to candidates.

Codility addresses this with assessment formats closer to actual work: debugging an existing codebase, extending a small application, refactoring poor code, writing tests, fixing a failing build, or completing a take-home project with a longer time window and a submission reviewed by the hiring team.

Proctoring and integrity features have become central to this category, and their importance increased sharply as generative AI made it trivial for a candidate to paste a problem into a model and submit the answer. Codility's approach includes monitoring signals during an assessment: tab switching and window focus loss, copy and paste behaviour, unusual typing patterns suggesting pasted code, timing anomalies, and in some configurations webcam or screen capture. Post-submission analysis can compare the solution's development pattern against what a authored solution looks like, and similarity detection flags code matching known sources. Some products in this space now attempt direct detection of AI-generated solutions, which is an arms race rather than a solved problem; a buyer should ask what is actually measured, what false positive rates look like, and how a flagged candidate is handled, because accusing a good candidate of cheating on weak evidence is a costly error.

Live interviews are supported with a shared coding environment, so an interviewer and a candidate can work in the same editor with the session recorded for later review by other interviewers.

## Projects and Proctoring

For a buyer this changes the commercial conversation: technical screening can now be purchased as part of a wider assessment suite rather than standalone, which can simplify procurement and reporting, and it also means the roadmap is set by a larger organisation whose centre of gravity is broader than engineering hiring. Current product packaging and terms should be confirmed with the vendor.

CodeSubmit, TestDome and Qualified focus on realistic work-sample tests and take-home projects. HireVue specialises in video interviewing with AI-assisted analysis. Codility's position is a mature, rigorous, technically credible assessment platform now inside a broader screening group.

For a company hiring a handful of engineers a year, the cost of a platform may exceed the cost of running a good in-house take-home process; for a company hiring continuously, the automation pays for itself many times over.

Algorithmic testing, however rigorously scored, predicts job performance weakly for many roles, and over-reliance on it filters out capable experienced engineers who do not practice puzzles. Assessment fatigue is real: strong candidates with options will abandon a process that begins with a ninety-minute test, so assessment length and placement in the funnel matter as much as assessment quality. Proctoring creates an adversarial tone that can damage employer brand, and invasive monitoring raises privacy questions under European and other data protection regimes that require a lawful basis and transparency. AI detection is not reliable enough to be the sole basis for rejecting a candidate.

Codility fits companies hiring engineers continuously at volume, organisations that need objective, defensible screening evidence with integrity controls, teams building structured hiring processes with scorecards and calibrated interviews, employers screening for roles where algorithmic and performance reasoning matters, and groups that want technical assessment inside a broader pre-employment screening purchase.`,
  sources: [
    { label: 'Codility website', url: 'https://www.codility.com' },
  ],
}
