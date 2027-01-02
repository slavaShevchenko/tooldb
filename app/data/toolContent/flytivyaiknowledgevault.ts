import type { ToolContent } from '~/types/toolContent'

export const flytivyaiknowledgevaultContent: ToolContent = {
  overview: `Flytivy AI Knowledge Vault is a Windows application for searching material spread across folders, PDFs and notes. You select local sources and the app prepares information about the files. A dedicated AI Ask panel lets you look for relevant material using a question, while the file view gives you a route back to the documents themselves.

That combination is useful when you remember a decision but have forgotten where you made it. An operating system search works well if you know the filename. A question such as “Which supplier agreed to replace damaged stock?” may involve a quotation, an email saved as a PDF and notes from a later call. Finding the right files is only the first part of the job.

## Working with conflicting documents

Take a project folder containing an early proposal, the signed agreement and a change requested after signing. The proposal names a delivery date in April, the agreement says May and a later note suggests June. All three are plausible matches for a question about delivery.

Search for the deadline, then open the source behind each result. The date on a file is not necessarily the date a change was approved. Record the decision separately with a reference to the signed document. A later draft may explain why the issue came up without changing the obligation.

Include a scan, a table and a document whose name tells you little in the trial. A filename match, a recognized line of text and an answer drawn from the right row of a table are different achievements. See which kinds of material are actually searchable in your collection.

## Local files and AI processing

The publisher describes a local-first vault and says document sync is not required to prepare the collection. Treat the storage of the index and the processing of a question as separate issues. Ask what content is sent for an AI request, how it is retained and how to remove a folder from the index. Use nonconfidential samples until those answers are clear.

A shared company knowledge base may still be a better fit for policies that everyone edits in one place. This tool is most relevant when the source material already lives on a Windows computer and the immediate problem is locating evidence you can inspect yourself.`,
  sources: [
    { label: 'Flytivy AI Knowledge Vault product details', url: 'https://powercm-software.com/Flytivyknowledgevault/' },
    { label: 'Flytivy AI Knowledge Vault website', url: 'https://powercm-software.com' },
  ],
}
