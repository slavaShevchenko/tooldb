import type { ToolContent } from '~/types/toolContent'

export const continueContent: ToolContent = {
  overview: `Continue built developer tools that connected an editor and its project context to language models. The team has joined Cursor. Continue says the open-source code remains available. For someone maintaining an older setup, the distinction between an extension installed locally and a hosted account matters more than the name on the download page.

## What an open-source coding assistant leaves behind

Take a repository where the team relied on a shared instruction file. A developer might still be able to read those instructions even if a service that distributed model settings has changed. Check where each setting lives and which parts of the setup the project actually requires.

A team with existing Continue configurations should inventory the editor extension, model connection and any hosted services separately. Available source code does not establish that an old account or hosted feature still works.

Keep a copy of project instructions and identify who will maintain any dependencies you keep.

## Moving an existing development workflow

Choose a small change that has already passed review, such as updating the empty state of a component and its unit test. Work in a disposable copy and record which files the assistant needed, what it changed and which parts a human corrected. The result gives you a baseline for evaluating another editor or model.

Keep reusable instructions in language the team can read without the original client. Document the command that runs the relevant tests and the conventions a reviewer cares about. That work remains useful if the next assistant reads configuration differently or if the team decides to keep only a subset of its original automation.`,
  sources: [
    { label: 'Continue website', url: 'https://continue.dev/' },
  ],
}
