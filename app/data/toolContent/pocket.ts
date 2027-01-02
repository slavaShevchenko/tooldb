import type { ToolContent } from '~/types/toolContent'

export const pocketContent: ToolContent = {
  overview: `Pocket let readers save articles from the web and return to them later in a reading list. Mozilla has closed the service, including its web and mobile applications, the Mac app and the browser extensions. The most useful question for a former reader is which parts of the collection still exist outside Pocket.

A saved web address, a copy of the article and an annotation are different things. You may have a link to a magazine feature that now sits behind a subscription, a highlight from a page that has moved or a tag organizing several years of research. A replacement reader can only import the information available to it.

## Inspecting an export before importing everything

If you saved a Pocket export, keep an untouched copy while testing a new reader. A saved address alone cannot bring back an article that its publisher has removed.

Choose a few records you know well. Include a tagged article, a page you had already read, an item saved twice and a link that redirects to another address. Open the export in a suitable viewer and note which details are actually present. If an annotation is missing from the source file, changing the import settings cannot recover it.

After the trial import, search by title, domain and tag. Check the reading order. An importer that uses today’s date for every item may make five years of saved reading appear as a single afternoon. If the date is important to a research project, keep the original export alongside the new collection.

If you never made an export, look for browser bookmarks, shared links, notes and files you saved independently. A locally stored PDF or a reading list sent to a colleague may recover part of a collection. Avoid assuming that a new account with another provider can access a closed Pocket library.

## Choosing what to replace

For occasional reading, a browser bookmark folder may already cover most of the job. A commuter who reads without a connection should test whether an article remains available in airplane mode, including any diagrams. A researcher may care more about searching annotations and exporting them with a source address.

Try leaving the next service before you settle in. Save several pages, add a note and download an export. Open it outside the app. A few minutes spent checking what you can take with you is particularly valuable if the collection represents years of work.`,
  sources: [
    { label: 'Pocket website', url: 'https://getpocket.com/home' },
  ],
}
