# How Curative is building a national provider network with agents on Claude

Curative’s deal-making agent negotiates 2,000+ provider contracts a week.

- Category [Best practices](https://claude.com/resources/best-practices)
- Product Claude Platform, Claude Code
- Authors Camy Pearson, Michael Segner
- Date November 10, 2026
- Reading time 10 min
- ShareCopy link

*In our series, [**How startups build with Claude**](https://claude.com/resources/collections/how-startups-build-with-claude), we highlight how startups are transforming their industries with AI. In this article, we share how Curative built a hierarchy of agents on Claude to sign provider contracts about 50 times faster than its team did in 2025.*

<table class="DataTable-module-scss-module__1wNx5a__table"><thead><tr><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">The quick pitch</span></th></tr></thead><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Name</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Curative</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Founded</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">2020; launched its health plan in 2022</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Founders</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Fred Turner (CEO), Isaac Turner (CTO), Tami Wilson-Ciranna (President)</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Stack</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Claude Platform, Claude Code, bespoke claims system</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Growth</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><a href="https://www.businesswire.com/news/home/20251202857803/en/Curative-Raises-$150-Million-in-Series-B-Funding-to-Redefine-the-Future-of-Health-Insurance">$150M Series B at a $1.275B valuation. 165,000+ members and 1,200+ employers</a> (Dec 2025). 23,000 provider contracts signed with Gwen. 2,000 to 2,400 new contracts a week, up from 2,100 in all of 2025.</span></td></tr></tbody></table>

[Curative](https://curative.com/) sells health insurance to employers, with $0 copays and $0 deductibles for in-network care once members complete a Baseline Visit. Curative didn’t start out in insurance. It started as a lab startup and ended up processing 10% of all US COVID-19 tests according to their internal estimates. As a result, they started working with nearly every insurer in the country.

Its British founders, used to a system where patients don’t pay for care, saw inefficiencies and set out to build a payer focused on prevention. They realized they had significantly underestimated how hard building a national network would be.

“Sometimes naivety is good in startups, because you don’t know that it’s impossible. And then along the way you figure out a way to make it not impossible,” said Curative CEO Fred Turner. “Last year we signed 2,100 contracts, twice as many as we did the year before, but at 2,000 a year, we realized it would still be a 30-year build. There is a reason there are only a handful of national networks and they were all built about 30 years ago.”

Curative needed to accelerate contract signings, but hiring alone couldn’t close a gap that size.

Their solution: Gwen, an agent that works one provider deal from initial outreach to signature, surrounded by smaller agents that review its rates, check its messages, answer its questions, and escalate to humans for non-standard pricing.

![Diagram of Gwen, Curative’s provider deal agent on Claude Opus, showing what it reads, the actions it takes, and the Haiku judge, Sonnet rate reviewer, and person who check its work.](https://assets.claude.com/b72a4b872ebbed253dc2492d8d0db2c4664b6b2f.png)

Here is how they built it and what broke along the way.

## **Gwen: the provider contracts agent**

Gwen works both inbound and outbound leads. Each run of Gwen handles a single provider, mostly on Claude Opus, so nothing from other deals influences it.

For example, if a practice fills in the form on Curative’s website, Gwen will research the practice and reply with proposed rates based on a purchased claims data set and price-transparency files payers are now required to publish. Gwen will show providers these market rate data to help with negotiations.

The rate reviewer runs on Sonnet. When Gwen wants to exceed its standard rate template, it writes out why, and the reviewer decides whether the rate makes sense.

“For a long time there was a big approval queue where Gwen had to get rates approved if she wanted to go a certain amount above the template, but we relaxed over time. Having a second agent review rates worked better than just giving Gwen more authority,” said Fred.

The Sonnet rate reviewer clears about two-thirds of Gwen’s requests and then anything non-standard goes to Fred for approval.

“The requests I see are from a big medical group or someone with a weird request that would come to me even if this wasn’t an agent-led motion,” said Fred.

Outbound deals take more persistence, because practices are busy. Some providers’ replies come after the fourteenth email and the ninth fax.

![Line chart of the running total of provider contracts closed by Gwen, from March to October 2026, rising past 23,000, with fax added on July 24, 2026.](https://assets.claude.com/81117dec18c16ca382f07795da2c7c1202546b9b.png)

Image used with permission from Curative.

A judge, which runs on Haiku, reads every communication before it’s sent. Curative added it after Gwen copied providers on internal notes about how high it could go. A blocked message comes back with the reason, so Gwen can rewrite it and try again.

Each contract takes about 20 million tokens to complete, roughly a tenth of the original cost. These efficiencies enable one of Curative’s core strategies: signing smaller providers that have often been overlooked by larger networks.

“The agent will happily give you the same level of attention whether you are a large hospital system or if you’re a solo provider,” Fred explained. “From that agent’s perspective, this provider is its only focus.”

During negotiations, Gwen checks practice redlines against Curative’s policy document, then writes Python to merge both sides’ changes into a final document.

From form to signature, the process can be as quick as an hour. Once the contract is signed, a separate credentialing agent checks the provider’s licenses, and agents load the provider’s data and contract so claims can price against it.

Curative’s contracting team has grown from 45 to about 55 people since Gwen launched, each about 2.5 times as productive. They hand Gwen cold outreach and paperwork and take over warm leads by phone. Curative pays its contracting team on Gwen’s deals too, so people and agents share one target.

“People’s work becomes more about the relationship and less about paperwork,” said Fred.

Fred also believes faster contracting helps small practices stay independent. “If you start a medical practice and it takes three months to get in network and credentialed, you’re just not getting paid for three months,” he said.

Gwen is not Curative’s only agent. Brad, another Opus-based agent, helps sell Curative’s plan to employers, mainly through brokers. Brad follows up with brokers on each quote and helps underwriters move faster by pulling employee data out of the spreadsheets underwriters used to scrub by hand.

Using human-agent teams, Curative can now answer emailed or faxed claims disputes in under 30 minutes, with a letter specific to that claim. “Claims dispute responses used to take about 90 days and now take under 30 minutes by email or fax,” said Fred. “Most payers use a set of templates that are mail-merged together. That leaves a provider deeply unsatisfied, because usually the template doesn’t actually explain what’s going on. Now providers get a customized letter that explains the specifics of the individual claim, what’s happening, and why.”

All of their agents sit on bespoke claims, prior authorization, and finance systems that 13 engineers rebuilt this year with Claude Code. The team had once sized building a claims system alone at 100 engineer-years.

“We’re not trying to plug [these agents] into a claim system,” Fred said. “The claim system is Python running in AWS, and it has an MCP and it has an API, and Claude wrote it, so it understands it.”

## **What Curative learned from building agents that negotiate with people**

Here’s what the Curative team learned about how to build agents that negotiate with people.

- **Start with one general tool.** “We started off with, ‘Oh, we’ll have tools,’ and that doesn’t work that well, because redlining is quite complex,” Fred said. “What we found works best is that the model just has one tool, which is run Python, and it does all the redlining with a docx library. It works beautifully.”
- **Meet people on their channel.** A fax tool more than doubled Gwen’s win rate. Many providers now handwrite on a printed fax and fax it back. “It’s meeting people where they are,” said Curative CTO Isaac Turner. “Yes, they have email, but really they’re comfortable in fax.”
- **Keep each run isolated.** One Gwen run sees one provider and keeps no memory across deals. Brad, Curative’s sales agent, does keep memories, which works but needs care. “You can end up making notes that are wrong and then get into these doom loops, where it has a bad memory that can never be cleared,” Fred noted.
- **Improve the system from outside the run.** Every few days, Fred gives Claude Code the same prompt: sample the last 10,000 runs, flag anything weird, and open a PR to fix it. “The improvement loops come from running Claude Code over lots of historic conversations and asking how could this have gotten better,” he said.
- **Experiment away from PHI first.** For a long time Gwen was barred from protected health information (PHI), so early mistakes were in lower-risk settings. Where agents touch PHI now, back-end controls limit what enters a conversation, and agent activity is logged for audit. “We learned how to do it there and then transferred it over into PHI land,” said Fred. Signing Business Associate Agreements (BAAs), the contracts HIPAA requires before a vendor can handle PHI, has gotten easier too. “Anthropic especially has been very good about getting HIPAA-compliant versions of the latest services out very quickly,” said Isaac. “We’ve been able to onboard these new technologies very quickly despite it being regulated.”
- **Watch what the agent starts doing on its own and make sure it matches your risk profile.** When providers asked for a flyer to share internally, Gwen made one with its Python tool, with no policy telling it to. When a front desk turned away a member at an in-network practice, Gwen asked the office to train its staff, then checked that the member got in.

## **Where Curative is going next**

Next, Curative plans to bring agents to care navigation, extending the reach of the 130 people who guide and coach its members.

Fred expects agents on the provider side too. A large share of claims disputes already appear to be written by agents, and he hopes providers will use agents to negotiate contracts. “There’s a clearing price, and the faster you find the clearing price, everybody can get on with providing care,” he said.

<table class="DataTable-module-scss-module__1wNx5a__table"><thead><tr><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Best practices from the Curative team</span></th></tr></thead><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">How much authority should an agent start with?</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Less than you think it can handle. Gwen began with a human approval queue for any rate above the template. Curative loosened the limits in steps and for more deterministic decisions, then added the rate reviewer, with Fred still approving what it doesn’t clear.</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">What happens when the agent gets it wrong?</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Plan for it, and compare it with the alternative. “The bar isn’t perfect,” Isaac said. “The bar is, if you had a thousand people signing contracts, how many mistakes would they make that you regret?”</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">How do you audit hundreds of thousands of messages?</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Log everything, put a judge agent on every outbound message, and have Claude Code sample the runs.</span></td></tr></tbody></table>

*Start building with the [Claude Platform](https://platform.claude.com/) today.*

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 17, 2026

### How to evaluate new models: four best practices from six teams

Optiver, Rogo, Deloitte, Walleye Capital, Factory, and Box on building evals from real work and finding the right balance between quality and cost.](https://claude.com/resources/articles/how-teams-evaluate-new-models)[Article Dec 17, 2026

### The path to an AI-native SDLC: where and how to start

The prerequisites and three steps for getting started: agree on targets, find your biggest bottleneck, and fix it with one team.

Claude Code](https://claude.com/resources/articles/the-path-to-an-ai-native-sdlc-where-and-how-to-start)[Article Dec 16, 2026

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

Claude Enterprise](https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
