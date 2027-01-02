import type { ToolContent } from '~/types/toolContent'

export const keeperSecurityContent: ToolContent = {
  overview: `Start by separating ordinary staff logins from administrative credentials used only during maintenance. The people who need each record, the reason they need it and the person approving access can differ.

A demonstration of password autofill alone will tell you little about those administrative workflows.

## How Keeper Security works

Keeper's own staff cannot read a customer vault, and a server-side compromise does not by itself expose plaintext.

Vaults are organised into shared folders and team structures with granular permissions, so a group holds a credential rather than a person owning it privately. Access can be granted with an expiry, rotated on a schedule and revoked the moment someone leaves, which is what turns credential hygiene from a policy document into an enforced control. Role-based access control maps permissions to job function, and the admin console exposes policies for password complexity, permitted sharing, clipboard behaviour, screen capture and session timeouts. Directory synchronisation covers Active Directory, LDAP and SCIM provisioning through identity providers including Okta and Microsoft Entra ID, with SAML and OpenID Connect single sign-on so users authenticate through corporate identity.

Keeper Secrets Manager addresses machine identities, the gap most password managers leave open. It stores API keys, tokens, certificates and service credentials, exposes them to applications through an API, SDKs and CLI, and integrates with CI/CD and infrastructure tooling including Kubernetes, Jenkins, Terraform and GitHub Actions. Secrets are granted to a workload by policy rather than baked into a repository or an environment file, access is scoped and time-limited, rotation is automated, and every retrieval is logged.

## Secrets Manager

It is a browser-based client for RDP, VNC and SSH that requires nothing installed on the administrator's machine, brokers sessions against policy, records them for review and supports just-in-time elevation so standing administrative rights can be removed. Combined with Secrets Manager and the core audit trail it covers much of what a dedicated privileged access management suite does at a fraction of the deployment effort, though it does not replace the deeper session orchestration of CyberArk, Delinea or BeyondTrust in a mature programme.

BreachWatch and Dark Web Monitoring are add-on modules that screen vault credentials against known breach corpora and dark web sources, alerting users and administrators when a stored password appears in leaked data. Extensions cover Chrome, Edge, Firefox and Safari, administrative tooling includes a command-line interface and PowerShell modules for scripted provisioning, and import utilities support migration from LastPass, 1Password, Bitwarden, Dashlane or spreadsheet-based storage — the practical barrier to switching managers is usually the vault export rather than the licence.

Keeper fits regulated enterprises and public sector organisations that need certifications, audit trails and directory integration, platform and DevOps teams that need machine secrets under policy control alongside human passwords, and businesses wanting privileged session brokering without a full privileged access management suite.`,
  sources: [
    { label: 'Keeper Security website', url: 'https://www.keepersecurity.com' },
  ],
}
