import type { ToolContent } from '~/types/toolContent'

export const joplinContent: ToolContent = {
  overview: `A student can draft formulas and reading notes in the same notebook. If a plugin changes how part of a note displays, make sure the note still makes sense on the device used in class.

## How Joplin works

Joplin serves privacy-conscious users, open-source advocates, and anyone wanting control over their note data without vendor lock-in or subscription dependencies. Users choose sync methods matching their privacy and convenience needs — Nextcloud for self-hosted privacy, Dropbox or OneDrive for convenience, S3 for technical users, WebDAV for custom infrastructure, or Joplin Cloud for managed simplicity.

Joplin provides full markdown syntax for formatting while offering WYSIWYG editor for users preferring visual editing. Browser extensions save web pages, articles, and screenshots directly to Joplin with formatting preserved. Native applications for Windows, Mac, Linux, iOS, and Android provide consistent experiences across devices. Notes sync automatically, enabling capture on phones and access on computers or tablets.

Joplin's plugin system enables community-created extensions adding features like calendar integration, kanban boards, and specialized editors.`,
  sources: [
    { label: 'Joplin website', url: 'https://joplinapp.org' },
  ],
}
