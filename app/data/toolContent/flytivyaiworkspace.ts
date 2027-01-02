import type { ToolContent } from '~/types/toolContent'

export const flytivyaiworkspaceContent: ToolContent = {
  overview: `Flytivy AI Workspace is a Windows library for material people want to keep after an AI conversation ends. A saved item can contain a prompt, an answer, a piece of code, a research note or a decision. Add a source, tags, status and your own assessment, then group the material with the other work for that project.

The problem it addresses is familiar to anyone who has tried to recover a useful answer from a long chat. The final draft is easy enough to copy. What disappears is the wording that produced it, the examples you supplied and the reason you changed the result before sending it to someone else.

## Turning an approved draft into a reusable template

Suppose a support team writes a monthly summary of customer complaints. The format stays the same while the date range, product and examples change. Save the approved version with its original instructions. Turn the changing details into template fields and keep a note about which categories the team wants counted separately.

Flytivy supports templates with variables, project search and earlier versions of a resource. That makes a useful test possible. Change one instruction, run the next report and compare the result with last month’s version. If the new instruction combines two issues that the team tracks separately, restore the previous wording and explain why.

Keep a prompt, two competing outputs and the final approved draft from one job. Add a note explaining why one version was rejected. Next time the brief changes, that context can be more useful than a long chat transcript.

## What travels with the project

The publisher describes an integrated chat on paid plans and says other saved resources are not attached automatically. A file sitting in the project library is therefore not a guarantee that a model has considered it. Choose the supporting examples deliberately and verify which material is submitted with a request.

For handoff, the app offers Markdown export for a library or project context and JSON import and export for backups. Open a sample export in a plain text editor and check that another person can identify the approved draft and the instructions it requires. A simple notes folder may be enough for a dozen snippets. Searchable context and version recovery become more useful when several projects depend on small variations of the same prompt.`,
  sources: [
    { label: 'Flytivy AI Workspace website', url: 'https://powercm-software.com/flytivyaiworkspace/' },
  ],
}
