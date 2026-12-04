# Getting started with Claude for finance

What Claude can do for finance teams, how to set it up with your data and templates, and how to try a first task with your team.

15 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-ozf89xwo.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-c96saqt3.png)

Finance teams spend much of their time gathering numbers, explaining them, and getting them reviewed. A lot of that work comes back on a regular schedule.

Claude can help with each of those steps. It can work from your own data and templates, draft the explanation, and point to its sources so a reviewer can check them. With your sources connected, you can finish the work with your team and set up the parts that repeat.

## What Claude can do in your finance work[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

After you give Claude access to your finance tools and work, it can help you create:

- 

  **Reports and commentary from your own numbers:** such as variance commentary, a board update, or a budget summary, as a doc, slides, or a dashboard.
- 

  **Drafts your team can finish together:** a reviewer can edit the work directly or leave a comment asking Claude to make the change.
- 

  **Work that follows your templates and rules:** a project can hold your files and instructions, such as a reporting template or an account mapping.
- 

  **Recurring work, ready on time:** such as a flash report after close or a weekly cash summary, saved as a skill or run on a schedule.

## 1. Get set up once[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

After setup, chats in your finance project start from your ledger exports and templates, without you pasting anything in.

### Connect your ledger and your files[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

A connector gives Claude access to a tool your team already uses, such as your ledger. Claude can then look up the numbers it needs, so you don’t have to export and upload them first.

- **Add connectors:** connect your ledger first, then the place where your workbooks and templates are stored.
- **Permissions:** in each connected tool, Claude works through your account, so it has the same access you do.
- **Approvals:** depending on your permission setting, Claude asks for your approval before an action such as changing a record. Scheduled tasks have their own approval mode, and a new one may be set to act without asking. After you create one, open it and check its mode.



NetSuite

GL detail, balances, and budget lines for close and variance questions.

[Connect](https://claude.ai/directory/netsuite)



Ramp

Your Ramp spend data, for a closer look at a variance.

[Connect](https://claude.ai/directory/ramp)



Microsoft 365

Workbooks, templates, and past commentary in SharePoint or OneDrive.

[Connect](https://claude.ai/directory/microsoft-365)



Snowflake

Actuals and budget tables, if finance reports from a data warehouse.

[Connect](https://claude.ai/directory/snowflake)

[Browse connectors in Claude](https://claude.ai/customize/connectors)

If your books are in QuickBooks, Xero, or another system, [browse all finance connectors(opens in new tab)](https://claude.ai/directory/department-finance).

### Add the Finance plugin[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

The Finance plugin gives Claude a method for variance analysis, reconciliation, journal entries, and other close tasks before you’ve written any instructions. Each method is a skill, a written procedure Claude follows for one task. Once you’ve added it, you can use these skills in any chat by typing / and the skill’s name. You can also [customize the plugin(opens in new tab)](https://academy.claude.com/tutorials/how-to-customize-plugins-in-cowork) so its skills follow your team’s process.



FinanceStreamline finance and accounting workflows, from journal entries and reconciliation to financial statements and variance analysis. Speed up audit prep, month-end close, and keeping your books clean.

[Add](https://claude.ai/desktop/customize/plugins/new?marketplace=github.com%2Fanthropics%2Fknowledge-work-plugins&plugin=finance)

`/variance-analysis`Decompose financial variances into drivers with narrative explanations and waterfall analysis.

`/reconciliation`Reconcile accounts by comparing GL balances to subledgers, bank statements, or third-party data.

Show all 5 skills

### Create a Variance review project[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

A project keeps the files and instructions you reuse in one place, and each chat you start there uses them. The example below is a project for monthly variance commentary. You could also make one for board reporting or the annual budget.

1. Open [**Projects**(opens in new tab)](https://claude.ai/projects) and click **New project**.
2. Name the project. If you see a **Project coordinator** switch, make sure it’s off so you can share the project with your team. Then click **Create project**.
3. Add your own versions of the files shown below, or the closest files you have. Last month’s approved commentary is there as an example of your format. Copy the instructions below into your project’s instructions, and change the details to match your team.
4. After each close, add that month’s budget-vs-actuals export, with its transaction detail.
5. From now on, start new chats about variance commentary in this project.

[Share the project(opens in new tab)](https://support.claude.com/en/articles/9519189) with financial planning and analysis (FP&A) so analysts work from the same template, mapping, and threshold. Sharing needs a Team or Enterprise plan. Give **Can edit** to whoever owns those files and **Can view** to everyone else, because editors can also change who has access. Everyone you share it with can open its files, so leave out payroll detail and anything else they shouldn’t see.

Variance review



Instructions

Copy instructions

Use only numbers from the files in this project or from our connected ledger, and give the export row or account for each figure. A variance is material when it is over 10% or $10,000. A positive variance on an expense line is unfavorable. Follow the order in commentary-template.docx.

If something you need isn’t available, say so instead of estimating. Do not post anything to the ledger, and do not give tax or audit advice.



Files 4 files

- commentary-template.docx
- account-mapping.xlsx
- february-commentary-approved.docx
- march-budget-vs-actuals.xlsx



On Team and Enterprise plans

Your admin chooses which connectors and plugins members can add, and can turn off features such as skills, sharing, or dashboards. If something on this page is missing for you, ask your admin first. The doc and slides below need only your project files, so you can start while you wait.

## 2. Try it on a real task[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

In your Variance review project, with your ledger connected and your templates added, Claude has the context it needs to work on your finance tasks.

A good first task can draw on these sources and be something you can easily check. For instance, after a month closes, you may need to explain the variances for a cost center. Try it on a month you’ve already closed, where you know the reason for each variance. Leave that month’s approved commentary out of the project for this test.

Open a chat in the project and send a message like this one. Change the month, cost center, and threshold to match yours.

Who it’s for, in what form

Draft the March variance commentary for Commercial operations, cost center 410. Our controller reviews it before Thursday’s staff meeting. Make it a doc I can share with the controller to edit.

Sources to use and cite

Build it from the budget-vs-actuals export in this project, in the order of our commentary template. Explain every variance over 10% or $10,000, and cite the export row for each figure.

Assumptions and gaps

Where the data doesn’t explain a variance, or the budget owner still has to confirm something, mark it “To confirm” instead of filling it in. List the assumptions you made at the end.

Draft the March variance commentary for Commercial operations, cost center 410. Our controller reviews it before Thursday’s staff meeting. Make it a doc I can share with the controller to edit.

Build it from the budget-vs-actuals export in this project, in the order of our commentary template. Explain every variance over 10% or $10,000, and cite the export row for each figure.

Where the data doesn’t explain a variance, or the budget owner still has to confirm something, mark it “To confirm” instead of filling it in. List the assumptions you made at the end.

In your Variance review projectCopy prompt

To get the same numbers as slides or a dashboard, change the sentence that asks for a doc. For a dashboard, also name your ledger as the source in place of the export.

- **Doc:** choose a doc when a reviewer, such as your controller, will read the explanation closely and edit it.
- **Slides:** choose slides when you will present the numbers.
- **Dashboard:** choose a dashboard when the team checks the numbers through the close.

Ask for it as

DocSlidesDashboard

Doc

Document: a sample variance commentary that Claude drafts for a finance cost center, citing each figure, flagging items needing confirmation, and listing assumptions, showing how to produce a reviewable draft a controller can check before relying on it.

March 2026 variance commentaryShare





March 2026 variance commentary

Apr 6, 2026Hannah Osei

Commercial operations, cost center 410. Draft for Joanna Price to review by Thu, Apr 9



**In short:** March closed $117,300 over budget, or 15.2% [21].

- Actual was $887,300 against a budget of $770,000. Four lines are $121,000 over, and all other lines net to $3,700 under.
- Up to $59,167 may be timing: $43,167 that may move to prepaids, and $16,000 that looks like February work.
- Travel is $54,000 over, and the offsite has no budget line in this cost center.
- Each of the four lines has one item marked To confirm

Lines over 10% or $10,000

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Line</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Variance</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">What the detail tab shows</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Status</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><strong>Travel</strong></td><td class="border px-sm py-xs align-top"><span class="flex flex-col items-end whitespace-nowrap tabular-nums"><span>+$54,000</span><span class="text-footnote text-secondary">90% [14]</span></span></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">Hotel invoices and flights dated March 12 to 14, which looks like the sales offsite.</span></td><td class="border px-sm py-xs align-top"><span class="flex min-w-40 flex-col items-start gap-0.5"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span><span>Where the offsite was budgeted.</span></span></td></tr><tr><td class="border px-sm py-xs align-top"><strong>Insurance</strong></td><td class="border px-sm py-xs align-top"><span class="flex flex-col items-end whitespace-nowrap tabular-nums"><span>+$31,000</span><span class="text-footnote text-secondary">1,033% [17]</span></span></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">Annual premium of $34,000 posted in full in March, for March 2026 to February 2027.</span></td><td class="border px-sm py-xs align-top"><span class="flex min-w-40 flex-col items-start gap-0.5"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span><span>Whether eleven months, $31,167, move to prepaid insurance.</span></span></td></tr><tr><td class="border px-sm py-xs align-top"><strong>Contractors</strong></td><td class="border px-sm py-xs align-top"><span class="flex flex-col items-end whitespace-nowrap tabular-nums"><span>+$24,000</span><span class="text-footnote text-secondary">13% [9]</span></span></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">Three agency invoices posted in March, two of them dated February.</span></td><td class="border px-sm py-xs align-top"><span class="flex min-w-40 flex-col items-start gap-0.5"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span><span>Whether $16,000 is February work posted late.</span></span></td></tr><tr><td class="border px-sm py-xs align-top"><strong>Events</strong></td><td class="border px-sm py-xs align-top"><span class="flex flex-col items-end whitespace-nowrap tabular-nums"><span>+$12,000</span><span class="text-footnote text-secondary">24% [11]</span></span></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">Venue deposit for the May customer summit.</span></td><td class="border px-sm py-xs align-top"><span class="flex min-w-40 flex-col items-start gap-0.5"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span><span>Whether the deposit is a prepaid until May.</span></span></td></tr><tr><td class="border px-sm py-xs align-top">All other lines</td><td class="border px-sm py-xs align-top"><span class="flex flex-col items-end whitespace-nowrap tabular-nums"><span>−$3,700</span><span class="text-footnote text-secondary">[6, 12, 19]</span></span></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">Salaries and benefits, Software, and Facilities, each within 3% of budget.</span></td><td class="border px-sm py-xs align-top"><span class="flex min-w-40 flex-col items-start gap-0.5"><span>Under the threshold</span></span></td></tr><tr><td class="border px-sm py-xs align-top"><strong>Total</strong></td><td class="border px-sm py-xs align-top"><span class="flex flex-col items-end whitespace-nowrap tabular-nums"><span class="font-semibold">+$117,300</span><span class="text-footnote text-secondary">15.2% [21]</span></span></td><td class="border px-sm py-xs align-top"><span class="block min-w-52">The five rows above add up to the export total.</span></td><td class="border px-sm py-xs align-top"><span class="flex min-w-40 flex-col items-start gap-0.5"><span>Matches row 21</span></span></td></tr></tbody></table>

What changes next month

If both prepaid entries are booked, March closes $74,133 over budget (9.6%).

- **Insurance:** as a prepaid, $31,167 leaves March, and each month from April to February carries $2,833.
- **Events:** as a prepaid, $12,000 leaves March and is expensed in May with the summit.
- **Contractors:** if $16,000 is February work, the March level is $8,000 over budget.
- **Travel:** the detail tab shows no offsite costs dated after March 14.



**Sources:** march-budget-vs-actuals.xlsx, tabs CC410 and Detail, in the order of commentary-template.docx. Numbers in brackets are rows on tab CC410.

**Not in the export:** a budget line for the offsite, and a description for four Travel transactions [14]. Those four are in the total and left out of the explanation.

**Assumptions:** the March 12 to 14 travel costs are the sales offsite, and this export is the final version after close.

Show more

Slides

Make it five slides I can present at Thursday’s staff meeting.

Make it five slides I can present at Thursday’s staff meeting.

In your Variance review projectCopy prompt



Artifact: a slide from a Claude-generated deck showing a bridge chart from budget to actual for a cost center, with variance drivers, three decisions, and a pointer to the owners who confirm them.

March 2026 review: Commercial operationsShare



62%

Commercial operations · Cost center 410 · March 2026

March closed $117K over budget, and up to $59K of that may be timing

+15.2%

$887.3K against a $770.0K budget

Budget to actual, $KAxis starts at 700

770.0Budget+54.0Travel+31.0Insurance+24.0Contractors+12.0Events−3.7All other887.3Actual

Travel is the largest variance, and 410 has no offsite budget

$59K may be timing: prepaids and February invoices

Decisions for Thursday

1

Move $43K to prepaids

Insurance and the May deposit. March would be $74K over.

2

Fund the $54K offsite

Cost center 410 has no budget line for it.

3

Mark $16K as posted late

Two of three agency invoices are dated February.

To confirmOwners are on slide 5

Source: march-budget-vs-actuals.xlsx, tab CC410, rows 6 to 21FP&A month-end review2



1. 1
2. 2
3. 3
4. 4
5. 5

Dashboard

Make it a dashboard the FP&A team can open, built on our connected ledger data so it stays current.

Make it a dashboard the FP&A team can open, built on our connected ledger data so it stays current.

In your Variance review projectCopy prompt



Simulation: a Claude-built dashboard shows a cost center's monthly budget against actuals, with key totals, a variance-by-line chart, and a trend line, flagging only lines that cross a materiality threshold for owner confirmation.

Commercial operations: budget vs. actualsShare



Updated 12m ago

Commercial operations: budget vs. actuals

Cost center 410March 2026Over 10% or $10,000

Actual

$887,300

+$125,800 vs. Feb

Budget

$770,000

Same as February

Over budget

$117,300

15.2%of budget

FY26 to date

+$102,800

1.5%of budget

Variance to budget by line, March

Four of seven lines cross the threshold, and they are $121,000 over.

Travel$10,000+$54,000

Insurance+$31,000

Contractors+$24,000

Events+$12,000

Facilities−$400

Software−$900

Salaries and benefits−$2,400

Actual against budget by month, $K

The year was $14,500 under budget through February. March put it over.

700800900+117.3887.3Actual770.0BudgetJulSepNovJanMar

Lines over the threshold

<table class="w-full border-collapse text-body text-primary"><thead><tr><th class="border-b border-strong px-sm py-xs text-footnote font-medium text-secondary first:ps-0 last:pe-0 text-start" scope="col">Line and what posted</th><th class="border-b border-strong px-sm py-xs text-footnote font-medium text-secondary first:ps-0 last:pe-0 text-end" scope="col">Budget</th><th class="border-b border-strong px-sm py-xs text-footnote font-medium text-secondary first:ps-0 last:pe-0 text-end" scope="col">Actual</th><th class="border-b border-strong px-sm py-xs text-footnote font-medium text-secondary first:ps-0 last:pe-0 text-end" scope="col">Variance</th><th class="border-b border-strong px-sm py-xs text-footnote font-medium text-secondary first:ps-0 last:pe-0 text-start" scope="col">Status</th><th class="border-b border-strong px-sm py-xs text-footnote font-medium text-secondary first:ps-0 last:pe-0 text-start" scope="col">Budget owner</th></tr></thead><tbody><tr class="last:[&amp;&gt;td]:border-b-0 last:[&amp;&gt;th]:border-b-0"><th class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 min-w-40 text-start font-normal" scope="row"><span class="block font-medium">Travel</span><span class="block text-footnote text-secondary">Hotels and flights, March 12 to 14</span></th><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums text-secondary">$60,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums">$114,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums"><span class="block font-medium">+$54,000</span><span class="block text-footnote text-secondary">+90%</span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0"><span class="inline-flex items-center gap-1 h-control-nested whitespace-nowrap align-[round(calc((1em_-_var(--cds-font-size-caption))*0.36),1px)] before:invisible before:-me-1 before:w-0 before:whitespace-pre before:content-['_'] before:text-caption before:leading-[inherit] rounded-[calc(var(--cds-h-control-nested)/2)] border border-solid border-transparent px-[calc(var(--cds-pad-sm)-1px)] data-[size=xs]:px-sm in-data-[size=xs]:not-data-[size]:px-sm font-sans leading-[round(calc(var(--cds-font-size-caption)*1.25),1px)] font-medium font-badge shrink-0 bg-tint-yellow text-warning forced-colors:[&amp;:not(:focus-visible)]:[outline:1px_solid_CanvasText] forced-colors:[&amp;:not(:focus-visible)]:[outline-offset:-1px]" data-cds="Badge" data-size="sm"><span class="text-caption leading-[inherit]">To confirm</span></span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 whitespace-nowrap text-secondary">Head of sales</td></tr><tr class="last:[&amp;&gt;td]:border-b-0 last:[&amp;&gt;th]:border-b-0"><th class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 min-w-40 text-start font-normal" scope="row"><span class="block font-medium">Insurance</span><span class="block text-footnote text-secondary">Annual premium posted in full</span></th><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums text-secondary">$3,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums">$34,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums"><span class="block font-medium">+$31,000</span><span class="block text-footnote text-secondary">+1,033%</span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0"><span class="inline-flex items-center gap-1 h-control-nested whitespace-nowrap align-[round(calc((1em_-_var(--cds-font-size-caption))*0.36),1px)] before:invisible before:-me-1 before:w-0 before:whitespace-pre before:content-['_'] before:text-caption before:leading-[inherit] rounded-[calc(var(--cds-h-control-nested)/2)] border border-solid border-transparent px-[calc(var(--cds-pad-sm)-1px)] data-[size=xs]:px-sm in-data-[size=xs]:not-data-[size]:px-sm font-sans leading-[round(calc(var(--cds-font-size-caption)*1.25),1px)] font-medium font-badge shrink-0 bg-tint-yellow text-warning forced-colors:[&amp;:not(:focus-visible)]:[outline:1px_solid_CanvasText] forced-colors:[&amp;:not(:focus-visible)]:[outline-offset:-1px]" data-cds="Badge" data-size="sm"><span class="text-caption leading-[inherit]">To confirm</span></span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 whitespace-nowrap text-secondary">Controller</td></tr><tr class="last:[&amp;&gt;td]:border-b-0 last:[&amp;&gt;th]:border-b-0"><th class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 min-w-40 text-start font-normal" scope="row"><span class="block font-medium">Contractors</span><span class="block text-footnote text-secondary">Three agency invoices, two dated February</span></th><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums text-secondary">$185,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums">$209,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums"><span class="block font-medium">+$24,000</span><span class="block text-footnote text-secondary">+13%</span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0"><span class="inline-flex items-center gap-1 h-control-nested whitespace-nowrap align-[round(calc((1em_-_var(--cds-font-size-caption))*0.36),1px)] before:invisible before:-me-1 before:w-0 before:whitespace-pre before:content-['_'] before:text-caption before:leading-[inherit] rounded-[calc(var(--cds-h-control-nested)/2)] border border-solid border-transparent px-[calc(var(--cds-pad-sm)-1px)] data-[size=xs]:px-sm in-data-[size=xs]:not-data-[size]:px-sm font-sans leading-[round(calc(var(--cds-font-size-caption)*1.25),1px)] font-medium font-badge shrink-0 bg-tint-yellow text-warning forced-colors:[&amp;:not(:focus-visible)]:[outline:1px_solid_CanvasText] forced-colors:[&amp;:not(:focus-visible)]:[outline-offset:-1px]" data-cds="Badge" data-size="sm"><span class="text-caption leading-[inherit]">To confirm</span></span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 whitespace-nowrap text-secondary">Operations lead</td></tr><tr class="last:[&amp;&gt;td]:border-b-0 last:[&amp;&gt;th]:border-b-0"><th class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 min-w-40 text-start font-normal" scope="row"><span class="block font-medium">Events</span><span class="block text-footnote text-secondary">Venue deposit, May customer summit</span></th><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums text-secondary">$50,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums">$62,000</td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 text-end tabular-nums"><span class="block font-medium">+$12,000</span><span class="block text-footnote text-secondary">+24%</span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0"><span class="inline-flex items-center gap-1 h-control-nested whitespace-nowrap align-[round(calc((1em_-_var(--cds-font-size-caption))*0.36),1px)] before:invisible before:-me-1 before:w-0 before:whitespace-pre before:content-['_'] before:text-caption before:leading-[inherit] rounded-[calc(var(--cds-h-control-nested)/2)] border border-solid border-transparent px-[calc(var(--cds-pad-sm)-1px)] data-[size=xs]:px-sm in-data-[size=xs]:not-data-[size]:px-sm font-sans leading-[round(calc(var(--cds-font-size-caption)*1.25),1px)] font-medium font-badge shrink-0 bg-tint-yellow text-warning forced-colors:[&amp;:not(:focus-visible)]:[outline:1px_solid_CanvasText] forced-colors:[&amp;:not(:focus-visible)]:[outline-offset:-1px]" data-cds="Badge" data-size="sm"><span class="text-caption leading-[inherit]">To confirm</span></span></td><td class="border-b px-sm py-sm align-middle first:ps-0 last:pe-0 whitespace-nowrap text-secondary">Events lead</td></tr></tbody></table>



Working in Excel or PowerPoint

Add [Claude for Excel(opens in new tab)](https://claude.com/docs/office-agents/excel) or [Claude for PowerPoint(opens in new tab)](https://claude.com/docs/office-agents/powerpoint) to use Claude inside your files.

### Read and evaluate the commentary[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

Once Claude gives you a result, read and evaluate it before you use or share it. Ask Claude to cite its sources, so you can trace each point. Ask it to state its assumptions, so you can see where context may be missing. The message above asks for both.

Check the result in this order:

1. Match the total to the export before you read any explanation. If the two differ, ask Claude which rows it added up.
2. Compare each figure with the row it cites.
3. Compare each explanation with the reason you already know.

When something is wrong, tell Claude in the same chat and ask it to correct the commentary.

Anthropic’s [AI Fluency course(opens in new tab)](https://academy.claude.com/courses/ai-fluency-framework-foundations) calls this kind of evaluation discernment. You and your reviewer, such as your controller, sign off on the commentary.

### Share the commentary with your team[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

Using Claude Docs, you can share and edit the commentary with your team directly in Claude. Other people can’t open the doc until you share it.

Once the figures match, click **Share** and give edit access to a reviewer, such as your controller. They can rewrite a line, or leave a comment for Claude with **Send to Claude** checked.

You share slides or a dashboard the same way. By default, a shared dashboard loads its data through each person’s own connections, so they need the ledger connected too. If your organization allows [live sharing(opens in new tab)](https://support.claude.com/en/articles/17454700) (beta) and you turn it on, everyone who can open the dashboard sees results from your connection, even without access to the ledger. That includes people who get access later. They can see everything a shared query returns, including data that isn’t on the page. They can also change a query’s parameters, and it still runs with your access. Check each chart’s query before you turn on live sharing.

Film: the user watches a controller comment on a shared variance commentary doc, asking for a line split; the user routes that request to Claude, which edits the doc and explains the change before the controller approves it.

March 2026 variance commentaryShare





March 2026 variance commentary

Apr 6, 2026Hannah Osei



**In short:** March closed $117,300 over budget, or 15.2% [21].

- Four lines are $121,000 over, and all other lines net to $3,700 under.
- $16,000 is timing, up to $43,167 more may be, and three lines still have one item to confirm.

Lines over 10% or $10,000

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Line</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">What the detail tab shows</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Travel</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$54,000 [14]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Hotel invoices and flights dated March 12 to 14. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> where the offsite was budgeted.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Insurance</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$31,000 [17]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Annual premium of $34,000 posted in full. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether eleven months move to prepaid.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong><span><span class="rounded-sm editor-comment">Contractors</span></span></strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$24,000 [9]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line"><span class="rounded-sm transition-colors duration-slow ease-out bg-transparent">$8,000 is March work, invoiced March 20 (detail row 163).
$16,000 is February work posted late, invoiced February 13 and 27 (detail rows 148 and 149).</span> <span class="whitespace-nowrap [&amp;&gt;[data-doc-mark]:empty]:hidden [&amp;&gt;[data-doc-mark]:has(*)]:hidden"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true"><span class="rounded-sm transition-colors duration-slow ease-out bg-transparent"></span></span></span> <span class="rounded-sm transition-colors duration-slow ease-out bg-transparent">
Explained by invoice dates. All $24,000 posted in March.</span></span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Events</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$12,000 [11]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Venue deposit for the May customer summit. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether it is a prepaid until May.</span></td></tr></tbody></table>

JPJoanna Pricenow

Can we split this line into March work and February work posted late?

HOHannah Oseinow

@Claude Split this line by invoice date.

Claudenow

I split the line by invoice date: $8,000 is March work and $16,000 is February work. The total is unchanged.

JPJoanna Pricenow

Approved for Thursday’s staff meeting, with the open items as marked.



March 2026 variance commentary

Apr 6, 2026Hannah Osei



**In short:** March closed $117,300 over budget, or 15.2% [21].

- Four lines are $121,000 over, and all other lines net to $3,700 under.
- Up to $59,167 may be timing, and each of the four lines has one item to confirm.

Lines over 10% or $10,000

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Line</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">What the detail tab shows</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Travel</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$54,000 [14]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Hotel invoices and flights dated March 12 to 14. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> where the offsite was budgeted.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Insurance</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$31,000 [17]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Annual premium of $34,000 posted in full. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether eleven months move to prepaid.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong><span><span class="rounded-sm editor-comment-working">Contractors</span></span></strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$24,000 [9]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Three agency invoices, two of them dated February. <span class="whitespace-nowrap [&amp;&gt;[data-doc-mark]:empty]:hidden [&amp;&gt;[data-doc-mark]:has(*)]:hidden"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether $16,000 is February work posted late.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Events</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$12,000 [11]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Venue deposit for the May customer summit. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether it is a prepaid until May.</span></td></tr></tbody></table>

JPJoanna Pricenow

Can we split this line into March work and February work posted late?

HOHannah Oseinow

@Claude Split this line by invoice date.

Claude

Claude is working on itClaude is working on itrunning

Claude is working on it



March 2026 variance commentary

Apr 6, 2026Hannah Osei



**In short:** March closed $117,300 over budget, or 15.2% [21].

- Four lines are $121,000 over, and all other lines net to $3,700 under.
- Up to $59,167 may be timing, and each of the four lines has one item to confirm.

Lines over 10% or $10,000

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Line</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">What the detail tab shows</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Travel</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$54,000 [14]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Hotel invoices and flights dated March 12 to 14. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> where the offsite was budgeted.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Insurance</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$31,000 [17]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Annual premium of $34,000 posted in full. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether eleven months move to prepaid.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong><span><span class="rounded-sm editor-comment-active">Contractors</span></span></strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$24,000 [9]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Three agency invoices, two of them dated February. <span class="whitespace-nowrap [&amp;&gt;[data-doc-mark]:empty]:hidden [&amp;&gt;[data-doc-mark]:has(*)]:hidden"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether $16,000 is February work posted late.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Events</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$12,000 [11]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Venue deposit for the May customer summit. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether it is a prepaid until May.</span></td></tr></tbody></table>

JPJoanna Pricenow

Can we split this line into March work and February work posted late?

Split this line by invoice date.​

Send to Claude



March 2026 variance commentary

ShareExport

Add peopleInvite

People with access

- HOHannah Osei (you)Owner
- JPJoanna PriceCan edit

General access

Only people invited



March 2026 variance commentary

Apr 6, 2026Hannah Osei



**In short:** March closed $117,300 over budget, or 15.2% [21].

- Four lines are $121,000 over, and all other lines net to $3,700 under.
- Up to $59,167 may be timing, and each of the four lines has one item to confirm.

Lines over 10% or $10,000

<table class="w-full border-collapse text-heading leading-snug"><thead><tr><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">Line</th><th class="border bg-neutral px-sm py-xs text-start align-top font-normal" scope="col">What the detail tab shows</th></tr></thead><tbody><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Travel</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$54,000 [14]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Hotel invoices and flights dated March 12 to 14. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> where the offsite was budgeted.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Insurance</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$31,000 [17]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Annual premium of $34,000 posted in full. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether eleven months move to prepaid.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong><span><span class="rounded-sm">Contractors</span></span></strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$24,000 [9]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Three agency invoices, two of them dated February. <span class="whitespace-nowrap [&amp;&gt;[data-doc-mark]:empty]:hidden [&amp;&gt;[data-doc-mark]:has(*)]:hidden"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether $16,000 is February work posted late.</span></td></tr><tr><td class="border px-sm py-xs align-top"><span class="flex flex-col"><strong>Events</strong><span class="whitespace-nowrap text-footnote tabular-nums text-secondary">+$12,000 [11]</span></span></td><td class="border px-sm py-xs align-top"><span class="whitespace-pre-line">Venue deposit for the May customer summit. <span class="whitespace-nowrap"><span class="box-decoration-clone rounded-sm bg-editor-highlight-yellow px-0.5" data-doc-mark="true">To confirm</span></span> whether it is a prepaid until May.</span></td></tr></tbody></table>

March 2026 variance commentary

ShareExport

Add peopleInvite

People with access

- HOHannah Osei (you)Owner

General access

Only people invited

Joanna Price
:   Can we split this line into March work and February work posted late?

Hannah Osei
:   Split this line by invoice date.

Claude
:   I split the line by invoice date: $8,000 is March work and $16,000 is February work. The total is unchanged.

Joanna Price
:   Approved for Thursday’s staff meeting, with the open items as marked.



- 1. Share
- 2. Comment
- 3. You ask Claude
- 4. Claude edits
- 5. Approve

You give your controller edit access to the commentary.

The controller comments on the Contractors line.

You reply with Send to Claude checked, and ask Claude to split the line.

Claude splits the line and explains the change in the thread.

The controller replies that the commentary is approved for Thursday’s staff meeting.

The examples on this page use fictional companies, people, and figures.

## 3. Keep what worked for next time[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

Save the request as a skill, then put it on a schedule so a draft is ready after each close.

### Turn the request into a skill[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

A skill lets you run the same request for any cost center.

1. In the same chat, send a message like this one. It turns your conversation into a repeatable skill called variance-commentary.
2. Save the skill when Claude finishes. If skills are off for you, keep your first message and reuse it instead.
3. Test it once. In a new chat in the project, type /variance-commentary with the same cost center and month, and compare the two drafts.
4. After the next close, add the new export and run the skill again.

Save this request as a skill called variance-commentary. It should ask which cost center, month, and export to use, and keep the rest of this request as it is. It should not send or post anything.

Save this request as a skill called variance-commentary. It should ask which cost center, month, and export to use, and keep the rest of this request as it is. It should not send or post anything.

In the same chatCopy prompt



/variance-commentarySave

1. Ask which cost center, month, and export to use.
2. Explain every variance over 10% or $10,000, and cite the export row for each figure.
3. Mark open items “To confirm,” and list assumptions at the end.
4. Do not send or post anything.

### Run the skill on a schedule[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

For tasks you do on a regular schedule, such as variance commentary or a flash report, you can have Claude run them as [scheduled tasks(opens in new tab)](https://support.claude.com/en/articles/13854387). This one runs **the variance-commentary skill from the last step** on weekdays, when it finds a new export. Check each draft against its export before you share it.

Scheduled tasks run when no one is watching, and our [safety guidance(opens in new tab)](https://support.claude.com/en/articles/13364135) says not to schedule tasks that access sensitive files. Use this one only if your team doesn’t treat this export as sensitive. Otherwise, run /variance-commentary yourself after close.

To set it up, describe the task and how often it should run. Review what Claude proposes, then click **Schedule**. If Claude doesn’t propose a schedule, click **Open Scheduled** below, then **New task**, then **Create with Claude**. If a connector tool needs your approval during a run, the run may wait for your answer or finish without that tool. Change the folder and file names in the example to ones Claude can open through your connectors.

Scheduled

[Open Scheduled](https://claude.ai/scheduled-task)

Post-close variance commentary

If a budget-vs-actuals export was added to the Close folder in SharePoint since 8:00 AM on the previous weekday, **run /variance-commentary** for cost center 410 and the month it covers, using that export. Make the draft a doc, in the order of commentary-template.docx. Do not send or post anything.

Active · Weekdays at 8:00 AM

### Share the skill with FP&A[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

A skill packages your process, so others can run it on their own cost centers and get commentary in the same format.

- **To share it:** on Team and Enterprise plans, you can share the skill unless sharing is off for your organization.
- **What colleagues can do:** they can turn on and run a [shared skill(opens in new tab)](https://support.claude.com/en/articles/12512180) but can’t change it.

## 4. Where to go next[](https://academy.claude.com/tutorials/getting-started-with-claude-for-finance)

- [**Validate a revenue model with Claude for Excel**(opens in new tab)](https://academy.claude.com/tutorials/how-to-use-claude-in-excel-for-accounting-revenue-model-validation): a video walkthrough inside the workbook.
- [**Explain a variance**(opens in new tab)](https://academy.claude.com/use-cases/explain-a-variance): the task on this page, run with the Finance plugin’s variance skill.
- [**Reconcile transactions across your accounts**(opens in new tab)](https://academy.claude.com/use-cases/reconcile-transactions-across-your-accounts): bank exports matched to ledger files, with the discrepancies listed for review.

Was this helpful?
