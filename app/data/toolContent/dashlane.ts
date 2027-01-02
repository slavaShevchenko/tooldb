import type { ToolContent } from '~/types/toolContent'

export const dashlaneContent: ToolContent = {
  overview: `When several people maintain a company social account, keeping the sign-in in one managed vault makes it easier to assign responsibility. Individual accounts are still preferable when a service provides them because each action has a named owner.

## How Dashlane works

Day-to-day use is what determines whether a password manager actually gets adopted. Passkey support has been added alongside traditional passwords, which matters as more services move to FIDO-based authentication.

The admin console manages users, groups and policies, enforces password quality rules, sets two-factor requirements and controls whether the built-in VPN or clipboard features are available. Single sign-on supports SAML and OpenID Connect with providers including Okta, Microsoft Entra ID, Google Workspace and OneLogin, letting employees open their vault through the corporate identity flow. SCIM provisioning creates and deprovisions accounts automatically from the directory, which is what turns password management from an audit finding into a controlled process.

Both are also common sources of confusion, because users assume the VPN grants network access to company systems, which it does not. Bitwarden competes aggressively on price and offers self-hosting that Dashlane does not, which matters to organisations with data residency constraints.

It fits individuals and families willing to pay for cross-device sync.`,
  sources: [
    { label: 'Dashlane website', url: 'https://www.dashlane.com' },
  ],
}
