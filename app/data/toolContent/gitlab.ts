import type { ToolContent } from '~/types/toolContent'

export const gitlabContent: ToolContent = {
  overview: `Put quick checks on merge requests and reserve expensive deployment tests for changes that need them. Teams sharing runners should look at queue time as well as execution time. A five-minute build can still delay a review by an hour if jobs compete for the same machine.

## How GitLab works

Each tool requires separate authentication, configuration, and maintenance. GitLab consolidates these capabilities, providing workflow from idea to production without context-switching between platforms. The system handles complex scenarios — multi-stage pipelines, parallel jobs, manual approvals, environments, deployment strategies, and matrix builds.

Organizations install GitLab on their own servers, maintaining complete data sovereignty and customization options. The self-managed option distinguishes GitLab from GitHub's primarily SaaS approach. Code ownership policies control who can modify specific code. Issue tracking and project management integrate with code. Issues, epics, and milestones connect directly to code changes and merge requests.

Developers publish, version, and manage container images through the same platform hosting source code. Maven, npm, PyPI, NuGet, Conan, and other package types receive native support. Organizations publish private packages and control access through GitLab permissions.

GitLab Pages provides static site hosting for documentation and project sites. The platform handles SSL, CDN distribution, and custom domains. The AI capabilities through GitLab Duo provide AI assistance across the DevOps lifecycle. Code suggestions, vulnerability explanations, merge request summaries, and pipeline debugging use AI to improve development efficiency.

Small teams may find GitLab's capabilities excessive for their needs, preferring simpler alternatives. Monorepos with extensive history and large binary files may need Git LFS and careful configuration.`,
  sources: [
    { label: 'GitLab website', url: 'https://docs.gitlab.com/ci/pipelines/' },
  ],
}
