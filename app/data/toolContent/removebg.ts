import type { ToolContent } from '~/types/toolContent'

export const removebgContent: ToolContent = {
  overview: `Canva says the standalone remove.bg service migrated to Canva in December 2026. The current routes depend on how you used it. A designer making a cutout in a visual editor can look at Canva’s Background Remover. A developer processing product photographs through an application should examine the Leonardo.Ai API for programmatic removal.

The distinction matters for a shop with hundreds of images. A working browser editor can solve a one-off correction without providing any way to keep an automated catalog import running. Likewise, an API that produces a transparent file can still leave a designer with a difficult edge to repair.

## Evaluating the cutout rather than the preview

Use several photographs you own that previously needed manual correction. A bicycle wheel tests the gaps between spokes. A glass bottle tests whether the label and translucent edges survive. A fine chain against a pale surface can reveal whether the model removes parts of the subject along with the background.

Place each result over white, black and the actual color of your product page. Inspect it at catalog thumbnail size and at the resolution used for zoom. A pale fringe that disappears against white can become obvious on a dark theme. Decide whether the original shadow should remain, be replaced or be removed before scoring the result.

For an editorial workflow, time the correction and export as well as the initial automatic cut. The important measure is how long it takes to obtain the file that goes live.

## Replacing a catalog integration

Check the current API documentation for accepted inputs, returned file types, image dimensions and processing limits. Run a small batch through a copy of the importer. Verify that every output stays attached to the correct product variant and that a failed request leaves the original photograph intact.

Keep original images and approved cutouts in storage your team controls. Canva’s migration guidance says historical account data, credit usage reports and invoices are no longer available for direct download through remove.bg. Look for prior receipts in your accounting records if you need to reconstruct an old expense.

Compare current editor access and API usage separately. A team may need both, but the cost of a designer’s occasional revision and the cost of processing every incoming supplier image depend on quite different usage patterns.`,
  sources: [
    { label: 'Remove.bg website', url: 'https://www.canva.com/help/removebg-migrated-to-canva/' },
  ],
}
