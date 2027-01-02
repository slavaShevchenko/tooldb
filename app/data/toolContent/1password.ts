import type { ToolContent } from '~/types/toolContent'

export const onePasswordContent: ToolContent = {
  overview: `In 1Password, a vault is a collection of items you can keep private or share with other people. That makes the choice of vault more consequential than the choice of a folder name. A shared account for a client project might belong with the delivery team. Recovery details for the company’s own domain probably belong with a much smaller group.

## A vault is a decision about who gets access

A small agency can keep client accounts in separate vaults and grant a contractor access only to the project they work on. Plan the end of the contract too. Removing vault access cannot erase a password someone has already copied. Identify shared credentials that need rotating.

## How 1Password works

You can generate passwords directly within the 1Password interface when creating new accounts or updating existing credentials. The platform's browser extensions and mobile apps automatically fill login credentials when users visit websites or open applications. The platform can also automatically fill payment information, addresses, and other form data.

Individual items can be shared securely with specific people for limited time periods. The platform's two-factor authentication management helps users organize and access 2FA codes without requiring separate authenticator apps. 1Password can store and generate time-based one-time passwords (TOTP) for accounts that support two-factor authentication, automatically filling both username/password and 2FA codes during login.

Teams can share credentials securely while maintaining visibility into who has access to sensitive information. The platform's travel mode helps users protect sensitive information when crossing borders or traveling to high-risk locations. Travel mode lets users temporarily remove sensitive vaults from their devices, preventing border agents or others from accessing confidential information during device inspections. You can restore removed vaults after reaching their destination.

Custom item types let users create specialized templates for different types of information. 1Password's emergency kit provides a recovery mechanism if users forget their master password or lose access to their devices. The emergency kit contains the Secret Key and recovery information necessary to regain access to the 1Password account.`,
  sources: [
    { label: '1Password website', url: 'https://1password.com' },
  ],
}
