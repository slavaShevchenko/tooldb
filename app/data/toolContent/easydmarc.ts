import type { ToolContent } from '~/types/toolContent'

export const easydmarcContent: ToolContent = {
  overview: `Build an inventory that includes the newsletter service, invoicing system and support desk. Compare it with the sources shown in a report. A low-volume sender might be the system responsible for password resets, so identify its owner before changing a domain policy.

## How EasyDMARC works

DMARC enforcement prevents this spoofing but requires correct SPF and DKIM configuration plus gradual policy progression from monitoring to enforcement. EasyDMARC manages this complexity through interfaces rather than command-line DNS manipulation. Visual dashboards transform opaque aggregate reports into actionable intelligence. Unauthorized senders appear prominently with options to investigate and block.

The guided setup wizard walks through DMARC, DKIM, and SPF implementation step-by-step, generating correct DNS records based on your email infrastructure. Rather than researching protocol specifications and hoping records are formatted correctly, teams answer questions about their email setup and receive copy-paste ready DNS entries. Validation tools confirm proper deployment before policy enforcement, preventing the email delivery disasters that occur when authentication records contain errors.

After reviewing sources and fixing issues over weeks or months, teams progressively tighten policies to quarantine and finally reject unauthenticated messages. Threat detection identifies active spoofing attempts against your domain in real-time. MSP-specific features enable managed service providers to monitor client domains from centralized dashboards with white-label reporting.`,
  sources: [
    { label: 'EasyDMARC website', url: 'https://easydmarc.com' },
  ],
}
