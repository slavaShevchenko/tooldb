import type { ToolContent } from '~/types/toolContent'

export const pardotContent: ToolContent = {
  overview: `Pardot is the former name of Salesforce Marketing Cloud Account Engagement. Older implementation guides often use the two names interchangeably. A marketing team might use the product to follow a prospect from a campaign landing page to a sales conversation while the sales team continues to work in Salesforce.

## Finding Pardot inside Salesforce

Consider a visitor who downloads an industry report and returns for a webinar. Those actions suggest different levels of interest, but neither proves that the visitor can approve a purchase. It helps to separate evidence of activity from evidence that the prospect fits the business, then agree on the point at which a representative should call.

Administrators researching an access problem should confirm the exact Salesforce marketing product first. Instructions for Engagement and Account Engagement can look similar while referring to different settings.

## Following one prospect across systems

Select a sample record that already exists in the CRM and submit a campaign form with a new job title. Check which record changes, how long the update takes and what the sales representative sees. The answer depends on the way the accounts, fields and synchronization rules have been configured.

Pay particular attention to exclusions when revisiting an older campaign. A customer who has asked to stop receiving promotional messages should remain excluded when a salesperson updates a record or an event organizer sends a new registration list. Include that path in the handover documentation.`,
  sources: [
    { label: 'Pardot website', url: 'https://trailhead.salesforce.com/trailblazer-community/feed/0D54S00000GffPcSAJ' },
  ],
}
