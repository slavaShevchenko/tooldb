import type { ToolContent } from '~/types/toolContent'

export const piwikproContent: ToolContent = {
  overview: `A site operating in several markets can document which reports depend on each tag. When preferences change, compare the resulting measurements in a test visit. A shift in the share of measurable visits can resemble a traffic decline even if customer demand stays constant.

## How Piwik PRO works

Piwik PRO connects its Consent Manager to Tag Manager. A team can specify which permission a tag requires and decide what to measure when that permission is available. That distinction matters when a dashboard combines several steps, such as viewing a product, adding it to a basket and completing a purchase.

## A dip after a banner change

Mark the day of the release on your report. Look at completed orders in the store alongside purchases recorded by analytics. If recorded purchases fall while actual orders stay steady, examine the consent choices and tag settings before changing the campaign.

Repeat the journey with different choices in a fresh browser. Write down what you expect to see for each step, including any events that should be absent. That record gives the next person editing a tag a concrete way to check their work.`,
  sources: [
    { label: 'Consent Manager guide', url: 'https://help.piwik.pro/support/privacy/consent-manager/' },
    { label: 'Piwik PRO Tag Manager', url: 'https://piwik.pro/tag-manager/' },
  ],
}
