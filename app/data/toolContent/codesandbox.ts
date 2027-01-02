import type { ToolContent } from '~/types/toolContent'

export const codesandboxContent: ToolContent = {
  overview: `A maintainer can isolate a UI regression with a minimal project and sample data. Pin the runtime and package versions so another developer sees the same problem when they open it next week.

A full cloud environment may be unnecessary for a single component example. CodeSandbox also offers Sandpack for embedding a playground.

## How CodeSandbox works

A developer can clone an existing Git repository, point CodeSandbox at it and have a running dev server within seconds, dependencies included, without touching a local machine.

What is layered on top is the collaboration and sharing model. Multiple people can edit the same sandbox simultaneously with live cursors, a shared terminal and a shared preview. Links to a sandbox are stable, which makes them useful in bug reports, code review discussions, documentation and job interviews. A snapshot captures the exact state of a project at a moment in time, and hibernated sandboxes can be woken by a link click, so a shared project does not need to stay running to stay accessible.

CodeSandbox can import a repository, track a branch, commit changes and open pull requests against the upstream repository. It generates preview deployments for branches and commits, giving each pull request a live URL that reviewers can open without checking anything out.

CodeSandbox maintains a large library of starter templates for common frameworks and stacks, and any sandbox can be published as a template for a team or the public. For documentation teams this is a cheap way to give readers a runnable starting point. For onboarding, a new engineer can be handed a template that boots the company's stack in a browser and start contributing on day one, which removes the classic multi-day environment setup tax.

## Cloud Environments

Gitpod similarly provides remote workspaces with a strong open-source story and self-hosting option.

Cold start time, while fast, is not zero: a paused sandbox has to be resumed and dependencies may need to be rehydrated, so the first click after hibernation is slower than subsequent ones. Very large monorepos with heavy native build steps can strain environment limits, and teams with unusual toolchains may hit friction that does not appear in a template demo. The browser editor, despite being a VS Code fork, is not identical to desktop VS Code, and some extensions do not run.

CodeSandbox fits frontend and full-stack teams that want to remove local environment setup from onboarding, reviewers who want a live preview per pull request, maintainers who want shareable runnable reproductions for issues, and documentation authors who want embeddable examples. It fits companies that want a browser-based escape hatch for contractors and external collaborators who should not receive VPN access. It does not fit teams whose work is dominated by native mobile builds, embedded firmware, GPU-heavy training jobs or enormous polyglot monorepos that need dedicated build infrastructure. It is also a poor fit for organisations with strict source code residency requirements unless an enterprise agreement covers them.

If your entire workflow is on GitHub and you want a general-purpose remote machine, Codespaces is the lower-friction path.`,
  sources: [
    { label: 'CodeSandbox website', url: 'https://codesandbox.io' },
  ],
}
