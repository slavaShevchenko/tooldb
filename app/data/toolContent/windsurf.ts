import type { ToolContent } from '~/types/toolContent'

export const windsurfContent: ToolContent = {
  overview: `Cognition renamed Windsurf to Devin Desktop. The company describes continuity for the editor, extensions, language servers and keyboard shortcuts, alongside a broader environment for managing coding agents. It also introduced Devin Local as the successor to Cascade. A developer reading an old tutorial may recognize the editing surface while finding different controls for the work an agent performs.

The distinction matters when a team has already invested in its environment. A project may use a particular language server, a formatter that runs on save, workspace tasks and shortcuts for launching a debugger. Those pieces can be more important to daily productivity than a new agent feature.

## Two separate tests for an upgrade

Start by opening a copy of a familiar project. Navigate from a component to its type definition, rename a symbol, save a file and start the test runner. Check that the editor uses the repository’s formatter and the expected runtime. A large unrelated formatting diff is a warning that the environment has changed even if the application still builds.

Then give the local agent a small, well-defined change. For example, an empty search result should offer a way to clear filters without resetting the customer’s preferred sort order. Write down what the test should demonstrate before handing over the task. Review the files changed, the commands run and any assumptions the agent made about state shared across pages.

The two tests answer different questions. One checks whether the existing development environment survived the upgrade. The other shows whether the new workflow produces changes the team can explain and maintain.

## Local and remote work

Devin Desktop presents local and cloud sessions together. Decide where the repository may be processed, what account access each session needs and how changes will be reviewed before they reach a shared branch. Try two independent tasks that touch a common file and inspect how the resulting edits are reconciled.

A single developer who mostly wants completion may find an extension in their current editor sufficient. A team juggling several long-running tasks may value a common place to review progress and inspect results. Before committing, confirm how any existing Windsurf agreement maps to the current account and how the work you intend to run is metered.`,
  sources: [
    { label: 'Windsurf website', url: 'https://devin.ai/blog/windsurf-is-now-devin-desktop' },
  ],
}
