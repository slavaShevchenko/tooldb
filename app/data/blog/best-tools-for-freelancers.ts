import type { BlogPostData } from '~/types/blog'

export const bestToolsForFreelancers: BlogPostData = {
  slug: 'best-tools-for-freelancers',
  image: '/images/blog-image/best-tools-for-freelancers.webp',
  title: 'Freelance tools for revisions that turn into extra work',
  description: 'Connect a proposal, a time log and an invoice so you can explain exactly what changed when a client asks for another round.',
  published: true,
  publishedAt: '2026-10-16',
  updatedAt: '2027-01-01',
  content: [
    '“Could you also do the mobile version?” is a small request if mobile layouts are already in the quote. It’s a second piece of work if the client approved a desktop mockup only. The answer should be easy to find while you’re still on the call.',
    'The awkward part is often the word “revision.” Changing a color in an approved layout is one kind of revision. Designing how a table with eight columns works on a phone is another. A proposal that says “two revisions included” can leave both parties with reasonable but very different expectations.',
    '**Keep the agreement close to the work.** A proposal in [PandaDoc](/tools/pandadoc) can give you a place to spell out deliverables, screen sizes and revision rounds. Save the accepted version. When the scope changes, give the new request its own reference.',
    'Write one example of an included revision and one example of a new deliverable. For a checkout mockup, changing the wording of the payment button could be included. Adding an entirely new error state for declined cards might be separate. A client reading concrete examples can often flag a missing requirement before anyone has started designing.',
    'Try a short change note. “CR-04 adds the checkout layout at 390 px, including one review round. Three hours at $40 comes to $120. The revised delivery date is Thursday.” Ask the client to confirm before starting.',
    '**Price the interruption as well as the drawing.** The three hours might include ninety minutes adapting the layout, thirty minutes reviewing the payment flow, thirty minutes preparing files and thirty minutes handling the agreed feedback. That breakdown gives a buyer the option of postponing part of the request or supplying something themselves.',
    'In [Toggl](/tools/toggl), log the extra work under CR-04. Check the [billable default for new entries](https://support.toggl.com/en-us/article/creating-a-time-entry-wg8nug/) before recording time spent fixing an error in the original layout. Keep that correction separate. At invoicing time, use the same reference on the line in [FreshBooks](/tools/freshbooks) so the client can trace it back to the approval.',
    'Toggl lists the billable status control as a paid feature. A freelancer tracking just a handful of jobs can still keep an ordinary time log with the change reference and a separate note about what the client approved. The distinction that matters is whether the hours belong on an invoice. Fixing your own typo and implementing a newly requested screen should be easy to tell apart.',
    '**Check how the client pays.** If the client manages contractors in [Deel](/tools/deel), agree on where to submit the invoice and who accepts the work. Confirm whether they already have a payment request on file before sending another one.',
    'Keep a short record of the final delivery with the approval. If the person paying the invoice never attended a design call, “CR-04, mobile checkout approved Thursday” is far more useful than “three extra hours.” That same reference can lead the client back to the file, the agreement and the resulting amount.',
    'After three projects, add up the hours spent on extra layouts. You may have found an option worth putting on the next proposal.',
  ],
}
