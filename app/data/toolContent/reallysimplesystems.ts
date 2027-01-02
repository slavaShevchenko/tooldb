import type { ToolContent } from '~/types/toolContent'

export const reallysimplesystemsContent: ToolContent = {
  overview: `Really Simple Systems became Spotler CRM after joining Spotler Group. Its earlier name survives in contact exports, training material and integration menus. If you have inherited a sales process that refers to both names, first establish whether the records belong to one company account. Creating a second CRM and importing everything into it can turn a straightforward naming change into a duplicate-data project.

The core sales task is still familiar. A team needs to know which company it is talking to, who is involved, what the potential sale is worth and which action should happen next. Spotler describes a sales pipeline in which opportunities move through stages. The value of that view depends on what each stage actually means to the people entering the data.

## Reconstructing a deal from the old system

Choose a customer with two contacts and two open opportunities. One involves an annual renewal, the other a possible expansion. Assign a different owner and expected close date to each. Ask a colleague to find the last conversation about the expansion and the next step for the renewal.

The exercise exposes a common problem in older spreadsheets and CRMs. If all the information sits in one company note, a change to the renewal can easily look like a change to the expansion. Write down which information belongs to the company, the individual or a particular sale before mapping fields into a new account.

For an existing integration, identify which application creates each record. A website form might create a contact while a salesperson opens the opportunity later. Submit a test inquiry from a known address and check whether it updates the contact or creates another entry.

## Deciding whether to stay

If an integration guide references Really Simple Systems, identify the account and version it describes before rebuilding the connection. A name change alone does not establish whether an old connector still works.

Ask Spotler to show how the current plan supports the pipeline, reports and access levels you rely on. Reconcile one monthly forecast with an earlier report, paying attention to how closed or postponed deals are treated. If the old report counted the expected value of a deal differently, a new total may reflect a changed calculation rather than a better month.

A team that only needs a shared address book can usually keep the evaluation simple. A team whose forecast drives hiring or purchasing should make agreement on the underlying records a condition of the move.`,
  sources: [
    { label: 'Really Simple Systems website', url: 'https://spotler.com/about-us/news/really-simple-systems-is-now-spotler-crm' },
    { label: 'Spotler pipeline management', url: 'https://spotler.com/crm/pipeline-management' },
  ],
}
