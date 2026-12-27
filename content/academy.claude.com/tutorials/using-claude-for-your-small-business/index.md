# Using Claude for your small business

Walk through three workflows from the Small Business plugin — plan payroll, close the month, get a Monday brief — and what Claude does at each step.

15 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-ls1g400e.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-l14xsm61.png)

Embedded media: https://www.youtube-nocookie.com/embed/lserpKbUDjc?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=lserpKbUDjc)

*This video shows Claude in Cowork. If you don't see Cowork, start a new conversation in Claude and follow the same steps.*

Running a small business means working across a lot of tools — your books, your payments, your CRM, your inbox. The answers you need usually live across all of them.

With the [Claude for Small Business(opens in new tab)](https://www.anthropic.com/news/claude-for-small-business) plugin installed and set up in [Claude(opens in new tab)](https://academy.claude.com/tutorials/get-started-in-claude-cowork-in-three-steps), a short prompt can help run a multi-step workflow for your business.

Below are three examples: what each prompt runs, what Claude does at each step, and what you have when it's done.



***Tip***: To set up the plugin that enables the workflows below and see the full inventory of skills, visit [How to install and use the Claude for Small Business plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin)

**To learn more:** see [Customize Claude(opens in new tab)](https://academy.claude.com/tutorials/customize-claude-cowork) and [Customizing plugins in Claude(opens in new tab)](https://academy.claude.com/tutorials/how-to-customize-plugins-in-cowork)

In this guide

1. [Get a pulse on your businessOne Monday-morning page that covers what you'd otherwise check across four browser tabs.](https://academy.claude.com/tutorials/using-claude-for-your-small-business)
2. [Close the month with fewer errorsReconcile your books against your settlements and hand your accountant a packet that's already done.](https://academy.claude.com/tutorials/using-claude-for-your-small-business)
3. [Plan payroll with confidenceSee whether payroll is covered, then chase what's owed — with reminders calibrated to how each customer pays.](https://academy.claude.com/tutorials/using-claude-for-your-small-business)

## Get a pulse on your business[](https://academy.claude.com/tutorials/using-claude-for-your-small-business)

Help me build a Monday morning brief every week in Slack. Pull my cash position from QuickBooks, incoming settlements from PayPal, pipeline movement from HubSpot, and what's on my calendar this week. Tell me the three things that need my attention today.



Small BusinessOpen in Claude

This prompt starts the /monday-brief skill, which gives Claude instructions for reading every connected business tool and writing a single page you can scan in a minute. After [customizing the plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin), Claude leads with what matters most for your business.

1

Claude reads every connected tool

Accounting for cash and receivables, payment processor for sales trend, CRM for pipeline, calendar for the week, email for anything urgent.

2

Claude writes a section per connected tool

With one tool you get one section; each tool you add fills in another. The skill notes which tools it read from so you can verify any number at its source.

3

Claude ranks what most needs you

A short list of things to act on first, with the reason each one made the list.

Outcome

A one-page brief, ready every Monday morning if you put it on a schedule.

## Close the month with fewer errors[](https://academy.claude.com/tutorials/using-claude-for-your-small-business)

Close out March for me. Reconcile my QuickBooks transactions against PayPal settlements, flag anything that doesn't match, and write the P&L narrative as a document I can send straight to my accountant.



Small BusinessOpen in Claude

This prompt starts the /close-month skill, which gives Claude instructions for reconciling your books, flagging anything that doesn't line up, and writing a close packet for your accountant. After [customizing the plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin), Claude follows your category conventions and the flags you care about.

1

Claude reconciles accounting against payments

Compares what each system recorded, matches by amount and date, and lists what doesn't line up — missed settlements, missed deposits, fee mismatches.

2

Claude flags what needs a second look

Uncategorized transactions, likely duplicates, expenses without a receipt.

→

You sort the flags

Tell Claude what each one is — *“the Coastline charge is packaging, cost of goods”* — and it updates the spreadsheet.

3

Claude writes the close packet

A reconciliation spreadsheet with every transaction matched or flagged, plus a one-page plain-English summary you can forward to your accountant.

Outcome

The close packet, ready for your accountant to work from. Claude prepares the reconciliation; the call on what to change in your books stays with you and your accountant.

## Plan payroll with confidence[](https://academy.claude.com/tutorials/using-claude-for-your-small-business)

Get me ready for payroll on the 15th. Pull my cash position from QuickBooks, my incoming PayPal settlements, and any overdue invoices. Show me whether the next 30 days covers payroll, then draft a reminder for each overdue customer matched to how they've paid before. Show me the drafts before anything sends.



Small BusinessOpen in Claude

This prompt starts the /plan-payroll skill, which gives Claude instructions for forecasting the next 30 days of cash and drafting reminders for overdue invoices. After [customizing the plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin), Claude knows your team and how each customer pays.

1

Claude reads cash and builds the forecast

Reads your bank balance, open invoices, bills due, and incoming settlements, and builds a 30-day cash view with the low point and payroll dates marked.

→

You review the forecast and decide whether to chase

Chase what's overdue, or skip ahead to the next payroll.

2

Claude ranks overdue and drafts the reminders

Reads each overdue invoice, scores the customer on how they've paid before, and drafts a reminder calibrated to that history — friendly for someone who pays on time, firmer for a repeat late payer.

→

You read each draft, change what you want, and approve

Tell Claude which reminders to send.

Outcome

A 30-day cash chart, a ranked overdue list with payment history, a reminder for each one ready to send, and a clear read on whether payroll is covered.

## Things to note[](https://academy.claude.com/tutorials/using-claude-for-your-small-business)

- **Choose how Claude checks with you.** The plugin's skills tell Claude to get your approval before it sends, posts, or pays. Your [permission settings(opens in new tab)](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) and [what you allow each tool to do(opens in new tab)](https://claude.com/docs/connectors/getting-started) also decide when Claude has to stop and ask. Some settings let it go ahead without asking, and one of them may be your default. For anything that involves money or customers, check both, set Claude to ask you first, and read each action before you approve it.
- **The big decisions stay with you** — Claude prepares the work and shows you what it found, but the calls that matter — what to charge, what to sign, what to send your accountant — are yours and your professionals' to make.
- **The skills update when you correct them** — tell `/invoice-chase` you chase at 15 days, or tell `/monday-brief` what to lead with, and ask Claude to add the change to the plugin. Save the plugin again when Claude shows the updated version, and the next run uses the change. The pattern is in [How to customize plugins in Claude(opens in new tab)](https://academy.claude.com/tutorials/how-to-customize-plugins-in-cowork).
- **Your existing permissions hold** — Claude reads what your account in each tool can read. It can't see data you don't already have access to.
- **How Anthropic uses your data depends on your plan.** Read the policy for [individual plans(opens in new tab)](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training) or for [Team and Enterprise plans(opens in new tab)](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training).

## Learn more[](https://academy.claude.com/tutorials/using-claude-for-your-small-business)

- [Introducing Claude for Small Business(opens in new tab)](https://www.anthropic.com/news/claude-for-small-business) — the launch announcement
- [How to install and use the Claude for Small Business plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin) — install the plugin, browse what's in it, and run your first task
- [How to customize plugins in Claude(opens in new tab)](https://academy.claude.com/tutorials/how-to-customize-plugins-in-cowork) — make the skills run from your context
- [What are skills(opens in new tab)](https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills) — how skills work in Claude
- [AI Fluency for Small Business(opens in new tab)](https://academy.claude.com/courses/ai-fluency-for-small-businesses) — a free course on running a small business with AI

Was this helpful?

## Up next

- [![](https://academy.claude.com/assets/v1/thumbnail.light-n72n3pr1.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-gj20jqdi.png)

  How to install and use the Claude for Small Business plugin

  ·Tutorial·15 min

  ·Tutorial](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin)[Start How to install and use the Claude for Small Business plugin](https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin)
