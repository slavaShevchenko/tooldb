import type { ToolContent } from '~/types/toolContent'

export const crowdstrikeContent: ToolContent = {
  overview: `CrowdStrike sells several security products under the Falcon name. For endpoint operations, the practical unit of work is often a single device and the activity associated with it. An alert is useful when the analyst can establish what happened, who is responsible for that device and how to record the outcome. The scope of monitoring and support depends on the modules the organization chooses.

## What the operations team needs from an alert

For a buying decision, walk through a routine support case with the people who will handle alerts. A device goes offline during an investigation. Identify who sees its last known state, where the case is recorded and how the support team gets an update.

## How CrowdStrike works

The Falcon agent consumes minimal CPU and memory resources while delivering real-time protection, threat detection, and visibility across endpoints, workloads, and cloud infrastructure. Behavioral analysis detects anomalous activities that may indicate compromise, even when attackers use novel techniques that evade signature-based detection.

Organizations can also conduct their own threat hunting using CrowdStrike's query language and investigation tools to search across endpoint telemetry for indicators of compromise. The platform continuously discovers assets and identifies vulnerabilities without requiring active scanning that can impact system performance. CrowdStrike correlates vulnerability data with threat intelligence to prioritize vulnerabilities that are actively exploited in the wild rather than simply listing all known vulnerabilities.

The platform provides runtime protection for cloud infrastructure, detecting threats in real-time across AWS, Azure, and Google Cloud environments. CrowdStrike monitors authentication activities across the environment, detecting suspicious login attempts, privilege escalation, and lateral movement that may indicate compromised credentials.

Falcon OverWatch provides managed threat hunting, and Falcon Go provides simplified protection for small businesses. Enterprise you can customize deployments based on specific requirements and risk profiles.`,
  sources: [
    { label: 'CrowdStrike website', url: 'https://www.crowdstrike.com' },
  ],
}
