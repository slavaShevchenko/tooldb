import type { ToolContent } from '~/types/toolContent'

export const bitbucketContent: ToolContent = {
  overview: `A team already planning work in Jira can trace a bug from its original ticket through the proposed fix and build results. The connection is useful only if developers consistently associate changes with the right ticket. Try following a fix split across two repositories.

## How Bitbucket works

The deep native integration connects code repositories with issue tracking, enabling development workflows. Developers reference Jira issue keys in commit messages, and Bitbucket automatically updates issue status, links commits to tickets, and displays development activity within Jira. Product managers see code progress alongside project timelines.

Developers define build, test, and deployment workflows in YAML configuration files, and Bitbucket executes them automatically on code changes. Pipelines run in Docker containers, supporting virtually any technology stack. The integration means CI/CD works immediately without configuring external services like Jenkins, CircleCI, or GitHub Actions.

Developers create pull requests for feature branches, enabling team members to review code changes before merging. Inline commenting allows discussion of specific code lines. Branch restrictions prevent unauthorized merges to protected branches. Merge checks can require passing builds before merging.

## Repository Management

Confluence integration allows embedding repository information in documentation. Trello integration connects project boards with code repositories. IP allowlisting restricts repository access to specific networks. Branch permissions control who can push to protected branches. Teams can use feature branches, Gitflow, trunk-based development, or other methodologies.

GitHub's developer community creates network effects — more open-source projects, more integrations, more third-party tools, and easier developer recruitment. Teams hiring developers might find more candidates familiar with GitHub workflows. The CI/CD capabilities, while integrated, don't match specialized tools' depth. Teams with complex CI/CD requirements might use Bitbucket for code hosting while employing specialized CI/CD tools.`,
  sources: [
    { label: 'Bitbucket website', url: 'https://bitbucket.org' },
  ],
}
