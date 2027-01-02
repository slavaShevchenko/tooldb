import type { ToolContent } from '~/types/toolContent'

export const codeiumContent: ToolContent = {
  overview: `Codeium is a name developers may still encounter in editor settings, extension lists and internal setup guides. Its former web address now leads to Devin Desktop. The destination describes an environment for managing coding agents, including work carried out locally and in the cloud. An old instruction to “install Codeium” is too ambiguous to follow without a little investigation.

The first distinction is where the developer expects to work. A plugin that suggests the next few characters inside an existing editor solves a different problem from an environment in which a coding agent takes on a task and returns a set of changes for review. A team that standardized on one capability may have little reason to change everything around it.

## Reconstructing an existing setup

Find a developer machine where the original workflow still works. Record the editor, extension identifier, publisher and installed version. Ask the developer to show what happens when they type a partial function, request an explanation of a file and accept a suggested change. Those three actions can depend on different features or even different extensions.

Look at the project’s checked-in editor recommendations and any onboarding script that installs tools. A reference left in a configuration file can keep pointing new colleagues toward the wrong download long after the rest of the team has moved on. Confirm the current installation route using the publisher’s documentation before changing the instructions.

## A small trial for the next developer

Use a routine change with an obvious acceptance criterion. For example, a product list should keep its selected sort order after a user clears a search filter. Ask a developer to reproduce the issue, make the change and run the existing tests. Note which parts of the old workflow were actually useful.

If completion alone made the difference, compare options available in the editor the team already uses. If the work benefits from delegating a change across several files, try the current desktop workflow and inspect the resulting diff, test output and review steps. Establish which parts run locally and which require a connected account.

Keep subscription questions separate from editor compatibility. An old Codeium account, a familiar keyboard shortcut and a current entitlement to agent usage are three different things. Verify each one before rolling out a replacement across the team.`,
  sources: [
    { label: 'Codeium website', url: 'https://devin.ai/desktop' },
  ],
}
