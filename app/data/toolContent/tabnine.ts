import type { ToolContent } from '~/types/toolContent'

export const tabnineContent: ToolContent = {
  overview: `Tabnine’s documentation describes code completion inside an editor. As a developer types, the extension uses the surrounding context to suggest a continuation. Suggestions can cover part of a line, a larger function or code that follows a natural-language comment. The interaction is most useful when the developer already knows roughly what belongs at the cursor and wants help expressing it in the style of the project.

The former Tabnine homepage now redirects to Tricentis. The linked documentation explains how an existing installation works, but we could not independently confirm the current route for a new customer to obtain the same product. Check licensing and installation support for your editor before planning a team rollout.

## Judging a completion in context

Take a repository that formats dates in one shared helper. Begin writing a new table column that displays a last-updated date. A suggestion might produce a perfectly valid call to a browser formatting API while overlooking the project helper that already handles missing values, locale and time zone.

That is a useful test because a suggestion can compile and still make the application less consistent. Try a missing date, a date around midnight and a different locale. Inspect whether the assistant reuses the established helper and imports it from the correct place. Then compare the effort of accepting and correcting the suggestion with writing the original call yourself.

For larger suggestions, examine the assumptions hidden in the proposed implementation. A function that treats an empty result as an error may contradict a product decision expressed elsewhere in the codebase. Existing tests and a short review matter more than the length of the completion.

## Keeping an installation working

Record the editor build and the extension version on a machine that has the desired behavior. Before a major update, use a separate editor profile to check sign-in, suggestions, keyboard shortcuts and any organizational settings. If two completion extensions are active, test them separately so you can identify which one supplied the result.

For purchasing, document whether the team needs inline suggestions, a conversational assistant or an agent that changes files. Ask the vendor which of those are supported in the proposed distribution and what happens to existing seats. Historical pricing pages cannot answer those questions for a new agreement.`,
  sources: [
    { label: 'Tabnine website', url: 'https://docs.tabnine.com/main/getting-started/code-completion' },
  ],
}
