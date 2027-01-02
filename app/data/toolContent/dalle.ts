import type { ToolContent } from '~/types/toolContent'

export const dalleContent: ToolContent = {
  overview: `DALL·E 3 was a text-to-image model. An application supplied a written description and received an image to display or process. OpenAI now lists the model as removed from its API. Developers maintaining an older integration may still find otherwise working examples that specify the retired model name, while designers may have folders of approved images they want to reuse.

Those two situations need different treatment. A finished image stored in your own asset library can still be placed in a design. A button that generates a fresh illustration every time a customer creates a page depends on an available service. Check which of those things the application actually does before planning a replacement.

## Finding the dependency beyond the model name

Start at the point where a user requests an image. Follow the request through the application, the response parser and the step that saves the result. A retired model name might be stored in an environment setting, a queued job or a saved template created by an earlier release.

The old response may have been treated as a temporary link that a worker downloaded. A different model may provide encoded image data or support different output dimensions. Review the current documentation for the chosen replacement and check how the file is stored, resized and served. A successful response from the generation service does not tell you whether the image survived the rest of that journey.

## Repeating a design brief across models

Use a small set of original briefs from the product. One might call for an object on an uncluttered background, another for a landscape with empty space on the left for a headline. Put the results into the actual cards, mobile crops and social previews where they will appear.

Count how often important details get cropped or a designer has to redraw part of the output. A cheap first attempt can be expensive once revisions are included. Keep the approved original files and note the settings used for each replacement. A prompt by itself is a record of what somebody requested, not a way to reproduce the same picture exactly.

For a new project, choose from currently supported image models and check their live limits and pricing. Historical DALL·E 3 examples are useful for understanding an older implementation, but they no longer describe an available API product.`,
  sources: [
    { label: 'DALL-E website', url: 'https://developers.openai.com/api/docs/models/dall-e-3' },
  ],
}
