# How Anthropic's finance team uses Claude to shape the narrative behind the numbers

Alice Fong, on the corporate finance and strategy team at Anthropic, shares how she uses Claude to maintain a single coherent financial narrative for the CFO and board, and free up 10 to 20 hours a week for higher-impact work.

- Category [Best practices](https://claude.com/resources/best-practices)
- Product Claude apps
- Date May 22, 2026
- Reading time 8 min
- ShareCopy link

In finance, your job is to shape the story behind the numbers: explaining why a key metric shifted, setting expectations based on market trends, and connecting financial results to product strategy. But it's easy to spend most of your time just making sure the numbers are right—re-reading a deck for the fourth time after the figures refresh again—instead of thinking about what those figures mean.

For example, I'm responsible for running the analysis and pulling the metrics that go into the quarterly board deck our team prepares for the CFO. Normally, by the time a deck ships, I’ve had to revise it several times. The numbers keep getting refreshed up to the morning the deck goes out, and with every refresh the commentary has to be checked against the latest numbers. On top of that, the deck is collaborative, with partners updating their own slides simultaneously. Every update means the entire narrative has to be re-baselined: does the commentary on slide 4 still reconcile with the figure on slide 17, did someone introduce a metric without defining it? I’d have to keep re-reading the entire deck to make sure the story is still consistent.

Claude does all of this for me now: it holds the integrity layer underneath the work, so my time goes to the narrative on top. It is also part of my monthly review process and my model audits, giving me time back that I can now spend collaborating with my team, or on creative thinking and the parts of finance that require judgment.

## A bird’s-eye view of a fast-moving business

I joined Anthropic's corporate finance and strategy team in March 2025. Corporate finance sits at the center of the finance organization: the other finance teams partner directly with the business—go-to-market finance with sales, for example—and everything they learn flows back to us. Our job is to prepare the narrative that the CFO and the board need to see: how revenue performed, what's happening to margins, how cash is being deployed, and what it means for the rest of the year.

That narrative has to stay coherent while the business changes underneath it. At Anthropic, that means product launches, model launches, pricing changes, and shifts in how we segment our sales motion, among other factors, often all in the same week. Corporate finance has to absorb the full rate of change of the company and still hand the board a story that holds together.

## How I use Claude across my workflows

I use [Claude (opens in new tab)](https://claude.com/product/overview) and [Claude for Excel (opens in new tab)](https://claude.com/claude-for-microsoft-365) in parallel: Claude helps me with writing and synthesizing information in a document or deck, and I use Claude for Excel to edit with Claude directly in the financial model.

Working on the board deck I mentioned earlier, I hand the file to Claude and ask it to validate that every number and claim reconciles to a single source of truth. I also ask it to read the narrative the way a board member would, flagging where it contradicts itself or assumes context the reader doesn't have. Claude catches things I'd otherwise miss, and it does it every time the numbers move, not just once.

Another example is our monthly financial review, a Google Doc with a tab for each month, structured as a variance analysis against forecast. When I'm ready to write up a month, I drop the relevant financial table from our model into the doc, link the supporting context, and ask Claude to write the first pass in the voice we already use: revenue was A versus B, off by C%, driven by D. I edit from there. Consistency of voice month over month matters as much as the numbers and Claude accomplishes that when I reference the prior month’s document.

As Claude and our products improve, so too does my way of working with them. Claude for Excel, for example, has gone from being unable to follow references across tabs to being able to trace a balance sheet that won't balance through multiple tabs to find the root cause. When I open a model I haven't seen before, I ask Claude to summarize the key drivers and flag structural issues before I invest time in it.

Across all of these workflows—narrative integrity on board materials, model diagnostics in Google Sheets and Excel, and first-pass commentary in Claude—I've reclaimed hours that now go straight into the work that actually requires judgment: framing, scenario questions, and the forward-looking analyses.

<table class="DataTable-module-scss-module__1wNx5a__table"><thead><tr><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Workflow</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Cadence</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Tool</span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">What Claude does</span></th></tr></thead><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Board deck</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Quarterly</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Claude</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Reconciles numbers across slides and checks narrative consistency</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Monthly financial review</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Monthly</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Claude</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Drafts first-pass commentary in the established voice</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Financial model work</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">As needed</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Claude for Excel</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Traces references across tabs and diagnoses model issues</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Cross-team context</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Continuous</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Google Workspace and Slack connectors</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Pulls decisions and reasoning from docs, email, and Slack</span></td></tr></tbody></table>

## Context makes it all work

This works because Claude sees the same context I do: documents and local files, email, and Slack, to name a few sources of team knowledge. When I come across a doc that matters, I commit it to project memory. When a decision gets made in a long cross-functional thread, I have Claude pull out the conclusion and the reasoning so it's on hand the next time the topic surfaces in a board cycle.

I also keep separate projects for separate audiences: one for the monthly review, one for the board deck. The tone and conventions differ, so the memory does too, and Claude generates the content accordingly.

## Claude across the finance org

Across the financial organization, my colleagues use many of the [skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) that are now packaged into Claude [plugins for financial services (opens in new tab)](https://www.anthropic.com/news/finance-agents). Here are a few examples of how the CFO organization uses Claude today:

- **Finance & strategy:** Interactive forecasting and cohort dashboards [built from a prompt by analysts themselves (opens in new tab)](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude): no SQL or engineering involvement needed. A daily revenue and metrics digest lands in leadership’s Slack at 7 am.
- **Accounting:** GL-to-subledger and bank reconciliations, with breaks classified and reviewer commentary drafted as a first pass. Flux runs on all three financial statements. Anyone on the team can [ask Claude a question in Slack (opens in new tab)](https://claude.com/resources/articles/self-service-data-analytics-in-slack-how-anthropic-deploys-claude-tag-for-ad-hoc-questions) and get a sourced answer.
- **Corporate development and IR:** Screening reports for three to four acquisition targets a day, built from notes and public data, then rolled up into memos in minutes. The team spends their time on judgment and making the call, not on the first draft.
- **Tax & treasury:** Transfer pricing, R&D credit, and nexus questions answered with primary-source citations. Indirect-tax and cash reconciliations run on the same skill pattern as accounting.

## Advice for finance teams on getting started with Claude

When I joined Anthropic a year ago, AI tools were mostly LLMs: great at text, not so great with numbers. What pulled me in was watching Claude for Excel improve. I can literally track the difference as models get better.

If you're on the fence, start simple: ask Claude to read a doc and summarize it, then keep pushing the boundaries. It's most valuable on workflows that recur, including board cycles and monthly reviews, where consistency compounds and project memory gets richer every pass. You don't need an elaborate stack; I run almost entirely on Claude [projects (opens in new tab)](https://academy.claude.com/courses/claude-101/introduction-to-projects), Claude for Excel, and Google workplace [connectors (opens in new tab)](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors).

And if you don't know which Claude product to use, just ask Claude. With Claude in the loop, I can keep up with the pace of change underneath the work. I get to the insights faster, with fewer surprises or bottlenecks, and I can spend more time on the framing and forward-looking analysis.

*Get started with [Claude (opens in new tab)](https://claude.com/resources/articles/how-anthropics-finance-team-uses-claude-to-shape-the-narrative-behind-the-numbers) today.*

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 16, 2026

### How the Claude Code team uses Artifacts

Some artifacts serve a purpose for a short period of time, others become lasting tools a team comes back to. This is how the Claude Code team tells them apart and keeps the lasting ones up to date.](https://claude.com/resources/articles/how-the-claude-code-team-uses-artifacts)[Article Dec 16, 2026

### Rethinking Claude Code best practices

Our best practices moved from the prompt to your setup. Here’s how to set up long-running sessions that are more secure, stay on task, and end up with code that passes your checks.

Claude Code

(opens in new tab)](https://claude.dev/blog/rethinking-claude-code-best-practices/)[Article Dec 14, 2026

### Don't let infrastructure slow down your agent build

Enterprise agent projects are rarely delayed because the agent is too hard to build. More often, they are blocked on data, access, and infrastructure.

Claude Platform](https://claude.com/resources/articles/dont-let-infrastructure-slow-down-your-agent-build)[Article Dec 11, 2026

### Giving defenders the advantage in the AI transition

Anthropic Cybersecurity Lead Michael Moore shares steps security teams can take now to defend against AI-enabled attacks, and why he thinks AI will favor defenders in the long run.

Claude Enterprise](https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition)[Article Dec 8, 2026

### Our PRs doubled every 45 days. Here's how code review kept up.

How we decide which changes need a human reviewer: across the Claude Code CLI and the Claude apps, reverts fell by about two thirds while we landed more than seven times as many changes.

Claude Code

(opens in new tab)](https://claude.dev/blog/our-prs-doubled-every-45-days/)[Article Dec 8, 2026

### Unhobbling agent harnesses

Common harness anti-patterns that hobble frontier models, and two commands in the claude-api skill, harness-audit and prompt-audit, to help you find and fix them.

Claude Platform 1 more: Claude CodeClaude Code

(opens in new tab)](https://claude.dev/blog/unhobbling-agent-harnesses/)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
