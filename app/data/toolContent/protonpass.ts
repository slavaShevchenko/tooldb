import type { ToolContent } from '~/types/toolContent'

export const protonPassContent: ToolContent = {
  overview: `A separate alias for a shopping account can keep its messages distinct from personal mail. The alias also becomes part of the account recovery process. Record which service uses it before disabling forwarding or switching providers.

## How Proton Pass works

The vault itself stores the expected item types. Logins hold a username, a password, a website address and optional notes or one-time codes. Secure notes capture anything that does not fit the login shape, such as Wi-Fi keys, software licence strings or recovery instructions. Credit cards store payment details for faster autofill at checkout.

When creating an account on a website, Proton Pass can produce a random string with configurable length and character classes, save it directly into the vault and autofill it on the next visit. The manager also runs a health check over the vault that flags reused passwords, weak passwords, credentials that appear in known breach datasets and sites without two-factor authentication enabled.

Mail sent to that alias is delivered to the real inbox, and replies work in both directions. If the alias starts receiving spam, it can be disabled individually without touching the real address. Proton Sentinel is the account protection layer that sits above the vault. It combines automated monitoring with human review to detect attempts to compromise a Proton account, including phishing pages that mimic Proton login screens, credential stuffing against the account, and suspicious sign-in patterns from unknown devices or locations.

Importers accept data from LastPass, 1Password, Bitwarden, Dashlane, NordPass, Chrome, Firefox and Safari, as well as plain CSV files, which makes migration practical rather than theoretical. Sharing works through vaults: a user creates a vault, invites other Proton accounts to it and assigns read-only or admin rights, so a household can share streaming logins and a small team can share access to a domain registrar.

Losing the master password and all recovery codes is unrecoverable by design, because Proton holds no key material. Proton Pass fits privacy-conscious individuals, families on a shared Proton subscription, journalists, developers and small teams that need shared credentials without an enterprise identity provider.`,
  sources: [
    { label: 'Proton Pass website', url: 'https://proton.me/pass' },
  ],
}
