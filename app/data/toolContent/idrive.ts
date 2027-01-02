import type { ToolContent } from '~/types/toolContent'

export const idriveContent: ToolContent = {
  overview: `Choose a folder with an older draft, a recent edit and a deleted file. Restore a copy to a different location and open each file. Measure how long recovery takes over your normal connection. An upload completion message cannot answer that question.

## How IDrive works

Continuous data protection runs in the background, automatically backing up new and modified files without manual intervention. Disk image backup creates complete system snapshots enabling bare-metal recovery to same or different hardware. When a laptop hard drive fails, the entire system — operating system, applications, settings, and files — restores to a new machine without manual reinstallation and reconfiguration.

Mobile applications for iOS and Android provide automatic photo and video backup, file access, and selective sync for mobile devices. Camera roll uploads occur over WiFi to preserve cellular data, with options for cellular backup when traveling. Remote wipe capabilities protect data on lost or stolen devices.

## Ransomware Protection

Physical hard drive shipping addresses the bandwidth bottleneck for large initial backups. Backing up multiple terabytes over typical internet connections can take weeks or months. IDrive ships a physical drive to your location for local backup transfer, then you return the drive for upload to cloud storage at their data center bandwidth. The same service works for large restores when downloading terabytes would take impractical time.

For IT teams responsible for protecting organizational data across distributed workforces, these management capabilities scale backup operations beyond manual per-device configuration. When ransomware encrypts current files, historical versions remain accessible in IDrive's version history. Point-in-time recovery restores systems to states before infection without paying ransoms.`,
  sources: [
    { label: 'IDrive website', url: 'https://idrive.com' },
  ],
}
