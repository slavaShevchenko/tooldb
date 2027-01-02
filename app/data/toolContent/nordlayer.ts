import type { ToolContent } from '~/types/toolContent'

export const nordLayerContent: ToolContent = {
  overview: `A distributed team may have a legacy application that accepts traffic only from approved network locations. Identify which employees need that application and which devices they use before selecting a gateway setup.

## How NordLayer works

At the core of the product is the cloud VPN gateway. Traffic from employees then terminates in that gateway before reaching internal resources, so nothing has to be exposed on a public IP address.

For offices, NordLayer provides site-to-site connectivity through dedicated gateway appliances. Site-to-site tunnels remove the need for every employee at a branch to run a client, and they let head-office-only applications stay reachable from smaller locations. Setting up this part does require networking knowledge, because address ranges must not overlap and firewall rules need to allow the tunnel traffic.

Remote access is handled by native clients for Windows, macOS, Linux, iOS and Android. The clients support the NordLynx protocol, a WireGuard-based implementation that negotiates a connection quickly and keeps latency low, alongside OpenVPN for environments where UDP is blocked or where policy requires it. The second is auto-reconnect with a kill switch, which prevents an unencrypted session from quietly taking over when a user moves between a hotel network and mobile data.

## Access Control

Administrators can federate login with Google Workspace, Microsoft Entra ID and Okta, so account creation and deactivation follow the corporate directory. When a person leaves the company and their identity is disabled, their VPN access disappears with it. Two-factor authentication can be enforced at the NordLayer layer through an authenticator app, and device posture checks allow access rules to depend on whether a machine is managed, encrypted and up to date. User groups map people and devices to specific gateways, which is how a company gives the finance team access to the accounting subnet while engineering reaches only the development environment.

NordLayer positions this combination of network access, identity and threat filtering as a practical entry point into the secure access service edge category rather than a full SASE stack. Lite covers remote access VPN, centralised management, basic identity federation and two-factor authentication for small teams that only need encrypted connectivity. Core adds site-to-site gateways, cloud gateways with granular network segmentation, ThreatBlock filtering, device posture and richer administrative controls.

Advanced routing, custom protocol support and high-availability gateway clusters are constrained relative to what a hardware appliance vendor offers.`,
  sources: [
    { label: 'NordLayer website', url: 'https://nordlayer.com' },
  ],
}
