import type { ToolContent } from '~/types/toolContent'

export const cloudflareZeroTrustContent: ToolContent = {
  overview: `A contractor may need the staging dashboard for a week without needing access to every service on the office network. Inventory the applications, user groups and owners before moving a team.

Browser access and installed clients can have different deployment requirements. Include both in a pilot.

## How Cloudflare Zero Trust works

Policies combine identity from an external provider, group membership, country of origin, device posture state, authentication method and risk signals, and the outcome can be allow, block, prompt for a second factor, isolate the session in a remote browser, or require a service token.

Access connects to Okta, Microsoft Entra ID, Google Workspace, Ping Identity, JumpCloud and any provider that speaks SAML or OpenID Connect, and can also authenticate users with a one-time PIN emailed or texted to an address, which suits small teams with no identity provider at all. Service tokens and mutually authenticated TLS cover machine-to-machine traffic with no human identity attached.

It filters DNS and HTTP traffic for enrolled users and locations by category, domain, file type, user, device posture and time. In-line CASB checks SaaS applications for misconfiguration as traffic passes, and remote browser isolation runs high-risk sessions in a container in Cloudflare's network so nothing lands on the endpoint.

A small connector, cloudflared, runs inside the private network and establishes an outbound-only connection to Cloudflare. Tunnels route traffic to internal services by hostname, support TCP and UDP for SSH, RDP and arbitrary protocols, and can run as a redundant pair for high availability. Access for Infrastructure extends the idea to privileged operations by issuing short-lived certificates for SSH and RDP sessions instead of distributing standing keys.

## Secure Web Gateway

Device posture and the WARP client tie the pieces together. Digital Experience Monitoring adds fleet visibility into client crashes, connectivity problems and path latency, turning the complaint that the VPN is slow into data. Admin actions, authentication decisions and policy evaluations are logged and can stream to a SIEM or object storage through Logpush.

Zscaler and Netskope are the enterprise incumbents in secure web gateway and zero trust access, with deep data loss prevention and inspection and a sales motion aimed at large organisations. Prisma Access from Palo Alto Networks, Cisco and Fortinet bundle SASE with their firewall franchises. Twingate competes on the same application-access idea with a lighter client, Tailscale on mesh networking for small teams.

Full TLS inspection requires deploying a Cloudflare certificate to endpoints, with the usual trust work, and can break certificate-pinned applications. Posture checks depend on integrations with specific endpoint and MDM vendors, so coverage needs verifying against an actual fleet. It is also an access and filtering platform rather than a replacement for branch firewall hardware.

A team under fifty users gets a production-grade zero trust deployment for nothing, which neither Zscaler nor Netskope matches. A mid-sized company already using Cloudflare for DNS, CDN or WAF gets one vendor, one policy surface and one bill. A large enterprise with entrenched data loss prevention requirements and an existing Cisco or Palo Alto estate will find comparable capability in the incumbents and will negotiate on support, residency and integration depth rather than price.`,
  sources: [
    { label: 'Cloudflare Zero Trust website', url: 'https://www.cloudflare.com/zero-trust/' },
  ],
}
