import type { ToolContent } from '~/types/toolContent'

export const githubContent: ToolContent = {
  overview: `For a shared component library, use a pull request to show the change, screenshots and automated checks together. Keep the review focused on the public interface. A passing build cannot tell you whether another team depends on an undocumented style or shortcut.

## How GitHub works

The Git implementation is optimized for performance at any scale. GitHub provides built-in continuous integration and deployment through YAML-based workflow definitions running on GitHub-hosted runners. Actions integrates with repository events, running automatically on pushes, pull requests, schedules, and custom triggers.

The AI pair programmer provides inline code suggestions, chat-based assistance, and codebase-aware responses directly within IDEs. The GitHub integration means Copilot understands repository context, pull requests, issues, and project history. The package registry hosts npm, Docker, Maven, NuGet, and other package types. Organizations publish private packages, manage dependencies, and control access through unified GitHub permissions.

Developers publish documentation sites, project pages, and personal websites by pushing static files to repositories. The platform handles SSL, CDN distribution, and custom domains automatically. Dependabot automatically updates dependencies and alerts about vulnerabilities. Open-source projects choose GitHub because developers are already there. Developers choose GitHub because open-source projects are there.

## Repository Hosting

GitHub Enterprise Server enables self-hosted deployment for organizations with strict infrastructure requirements. Companies run GitHub on their own infrastructure while maintaining compatibility with GitHub.com features. The platform's feature set can overwhelm teams needing simple repository hosting. The extensive features require learning which capabilities apply to specific workflows.

The ecosystem creates value exceeding the sum of individual features.`,
  sources: [
    { label: 'GitHub website', url: 'https://github.com' },
  ],
}
