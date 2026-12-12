# Write the design doc or RFC

A structured proposal with prior art and trade-offs filled in.

10 minEngineeringClaude Cowork

Try in ClaudeCopy prompt

![](https://academy.claude.com/assets/v1/thumbnail.light-pbyyssck.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-oj6tpm7w.png)

Film: the user asks Claude to research prior art and constraints, then draft a design doc in their template. Claude searches connected wiki and code, pauses to ask about sections only the user can decide, then returns a structured draft with trade-offs and open questions.

Write the design doc or RFC

You need to turn rough notes into a design doc your team can review.

Confluence

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23181717'%20d='M12%20.3a12%2012%200%200%200-3.8%2023.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73%201.2.09%201.84%201.24%201.84%201.24%201.07%201.83%202.81%201.3%203.49%201%20.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93%200-1.31.47-2.38%201.24-3.22-.13-.3-.54-1.52.11-3.18%200%200%201.01-.32%203.3%201.23a11.5%2011.5%200%200%201%206%200c2.29-1.55%203.3-1.23%203.3-1.23.65%201.66.24%202.88.12%203.18.77.84%201.23%201.91%201.23%203.22%200%204.61-2.8%205.63-5.48%205.92.43.37.81%201.1.81%202.22v3.29c0%20.32.22.7.82.58A12%2012%200%200%200%2012%20.3'/%3e%3c/svg%3e)

GitHub

RFCs / 0087-streaming-events

Template, notes, pipeline diagram

Folder

notes-streaming-migration.md

Eleven bullets

MD

rfc-template.md

Nine sections

MD

Engineering

/architecture

/documentation

/system-design

How can I help you today?

**RFC-0072: Kafka as the platform event bus - Platform Engineering - Confluence**×

+

←→↻

northloop.atlassian.net/wiki/spaces/PLAT/pages/210437/RFC-0072+Kafka+as+the+platform+event+bus

*MO*⋮

**Confluence**HomeRecentSpacesTeamsAppsCreateSearch*DA*

PE**Platform Engineering**

Overview

Blog

PAGES

Runbooks

Architecture decisions

ADR-019 Analytics batch window

RFCs

RFC-0061 Kinesis for clickstream

RFC-0072 Kafka as the platform event bus

RFC-0079 Service mesh rollout

Platform Engineering / RFCs

# RFC-0072: Kafka as the platform event bus

*MO*Owned by M. Oduya. Last updated 14 Nov 2025. 6 min readACCEPTED

## Context

Three teams need to publish domain events other services consume (payments-ledger first, then orders and identity). Point-to-point queues have grown to eleven; there is no replay and no shared schema. RFC-0061 evaluated Kinesis for clickstream in March and was rejected on resharding at peak and cost.

## Decision

Run Amazon MSK as the platform event bus: 3 brokers, kafka.m5.large, eu-west-1, 7-day retention, schema registry owned by Platform (open: hand to Data Platform in H2?). First tenant payments-ledger, January 2026. New tenants onboard through platform/kafka-config with a topic naming convention and a partition budget.

## Consequences

Platform carries broker on-call. Consumers that need under a minute of freshness (Growth activation, analytics ingestion) should evaluate this bus before proposing new infrastructure; capacity today is sized for ledger plus two tenants at roughly 20k messages/s sustained, so a high-volume tenant means a partition and broker review.

**/**system-design RFC for moving our event pipeline to streaming. Look up prior art and constraints, then draft in our template with two or three approaches and trade-offs, a recommendation and open questions. I'll fill in the parts only I know.

Reading the template and your notes0s

Read4 sources

Readrfc-template.md and notes-streaming-migration.md

Searchedevent pipeline and streaming, 3 pages

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23181717'%20d='M12%20.3a12%2012%200%200%200-3.8%2023.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73%201.2.09%201.84%201.24%201.84%201.24%201.07%201.83%202.81%201.3%203.49%201%20.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93%200-1.31.47-2.38%201.24-3.22-.13-.3-.54-1.52.11-3.18%200%200%201.01-.32%203.3%201.23a11.5%2011.5%200%200%201%206%200c2.29-1.55%203.3-1.23%203.3-1.23.65%201.66.24%202.88.12%203.18.77.84%201.23%201.91%201.23%203.22%200%204.61-2.8%205.63-5.48%205.92.43.37.81%201.1.81%202.22v3.29c0%20.32.22.7.82.58A12%2012%200%200%200%2012%20.3'/%3e%3c/svg%3e)Readevent-loader and kafka-config repos

Openedcurrent-pipeline-diagram.png

Draft the rollout sections for you, or leave them empty?

Leave them for me

Draft something I’ll correct

Leave them for me

Leave them for me.

Used 4 sources44s

I read your notes and template, searched Confluence and the two repos for prior art, and drafted RFC-0087 with three approaches and trade-offs, citing RFC-0072, RFC-0061 and ADR-019. Recommendation is A, phased; Rollout plan and Operational impact are titled and left for you, and three open questions are listed.

0087-streaming-events.md

Document

Download

**0087-streaming-events.md**MDSaved to RFCs / 0087-streaming-events

# RFC-0087. Event pipeline: batch to streaming

Status: Draft. Author: D. Achterberg, Data Platform. Reviewers: Platform Eng, Growth Eng. 28 Aug 2026. Template: rfc-template.md.

## 1 Problem

`event_loader_nightly` (data-platform/event-loader) lands about 1.8 billion product events a day in the warehouse once a night inside the 02:00–06:00 UTC window ADR-019. Consumers read data 4–6 hours old at best; last month the run took 3 h 41 m of its 4 h window. Growth’s activation triggers need events under a minute old.

## 3 Prior art

RFC-0072 Kafka as the platform event bus accepted Nov 2025: MSK, 3 brokers, first tenant payments-ledger. RFC-0061 Kinesis for clickstream rejected Mar 2025: resharding at peak, cost. event-loader README documents the 4–6 h lag; owner Data Platform.

## 4 Approaches

<table class="appr" style="font-size:13.5px"><thead><tr><th></th><th>A. Kafka (MSK, RFC-0072) + Flink</th><th>B. Kinesis + Firehose</th><th>C. Micro-batch every 5 min</th></tr></thead><tbody><tr><td style="color:rgba(20,20,19,.58)">p95 freshness</td><td>under 60 s</td><td>60–90 s (Firehose buffer)</td><td>7–9 min</td></tr><tr><td style="color:rgba(20,20,19,.58)">New things we run</td><td>one Flink job (Data Platform)</td><td>none</td><td>none</td></tr><tr><td style="color:rgba(20,20,19,.58)">Added cost / month</td><td>≈ $3.9k</td><td>≈ $6.2k at 21k events/s</td><td>≈ $0.4k</td></tr><tr><td style="color:rgba(20,20,19,.58)">At 55k events/s peak</td><td>double partitions; pattern proven on ledger</td><td>55 shards plus resharding, RFC-0061’s blocker</td><td>warehouse load inside the ADR-019 window</td></tr><tr><td style="color:rgba(20,20,19,.58)">Meets Growth’s under 1 min</td><td>yes</td><td>marginal</td><td>no</td></tr><tr><td style="color:rgba(20,20,19,.58)">Prior art</td><td><span class="lk" style="color:#1264a3;background:rgba(18,100,163,.07);border-radius:4px;padding:0 5px;white-space:nowrap;font-size:.92em">RFC-0072</span></td><td><span class="lk" style="color:#1264a3;background:rgba(18,100,163,.07);border-radius:4px;padding:0 5px;white-space:nowrap;font-size:.92em">RFC-0061</span></td><td><span class="lk" style="color:#1264a3;background:rgba(18,100,163,.07);border-radius:4px;padding:0 5px;white-space:nowrap;font-size:.92em">ADR-019</span></td></tr></tbody></table>

## 5 Recommendation

A, phased: dual-write for two weeks, cut activation events over first, retire the nightly DAG after a parity report.

## 6 Rollout and migration plan

*Left for you: sequencing and staffing are not in the wiki or the repo.*

## 7 Operational impact and on-call

*Left for you: Platform carries broker on-call today (RFC-0072); who carries the Flink job is your call.*

## 8 Open questions

- Who owns the schema registry, Platform or Data Platform?
- Flink on EKS or managed?
- Dedupe key for mobile events that arrive offline-late.

Each approach is weighed against the others and links to earlier proposals.

**0087-streaming-events.md**MDSaved to RFCs / 0087-streaming-events

# RFC-0087. Event pipeline: batch to streaming

Status: Draft. Author: D. Achterberg, Data Platform. Reviewers: Platform Eng, Growth Eng. 28 Aug 2026. Template: rfc-template.md.

## 1 Problem

`event_loader_nightly` (data-platform/event-loader) lands about 1.8 billion product events a day in the warehouse once a night inside the 02:00–06:00 UTC window ADR-019. Consumers read data 4–6 hours old at best; last month the run took 3 h 41 m of its 4 h window. Growth’s activation triggers need events under a minute old.

## 3 Prior art

RFC-0072 Kafka as the platform event bus accepted Nov 2025: MSK, 3 brokers, first tenant payments-ledger. RFC-0061 Kinesis for clickstream rejected Mar 2025: resharding at peak, cost. event-loader README documents the 4–6 h lag; owner Data Platform.

## 4 Approaches

<table class="appr" style="font-size:13.5px"><thead><tr><th></th><th>A. Kafka (MSK, RFC-0072) + Flink</th><th>B. Kinesis + Firehose</th><th>C. Micro-batch every 5 min</th></tr></thead><tbody><tr><td style="color:rgba(20,20,19,.58)">p95 freshness</td><td>under 60 s</td><td>60–90 s (Firehose buffer)</td><td>7–9 min</td></tr><tr><td style="color:rgba(20,20,19,.58)">New things we run</td><td>one Flink job (Data Platform)</td><td>none</td><td>none</td></tr><tr><td style="color:rgba(20,20,19,.58)">Added cost / month</td><td>≈ $3.9k</td><td>≈ $6.2k at 21k events/s</td><td>≈ $0.4k</td></tr><tr><td style="color:rgba(20,20,19,.58)">At 55k events/s peak</td><td>double partitions; pattern proven on ledger</td><td>55 shards plus resharding, RFC-0061’s blocker</td><td>warehouse load inside the ADR-019 window</td></tr><tr><td style="color:rgba(20,20,19,.58)">Meets Growth’s under 1 min</td><td>yes</td><td>marginal</td><td>no</td></tr><tr><td style="color:rgba(20,20,19,.58)">Prior art</td><td><span class="lk" style="color:#1264a3;background:rgba(18,100,163,.07);border-radius:4px;padding:0 5px;white-space:nowrap;font-size:.92em">RFC-0072</span></td><td><span class="lk" style="color:#1264a3;background:rgba(18,100,163,.07);border-radius:4px;padding:0 5px;white-space:nowrap;font-size:.92em">RFC-0061</span></td><td><span class="lk" style="color:#1264a3;background:rgba(18,100,163,.07);border-radius:4px;padding:0 5px;white-space:nowrap;font-size:.92em">ADR-019</span></td></tr></tbody></table>

## 5 Recommendation

A, phased: dual-write for two weeks, cut activation events over first, retire the nightly DAG after a parity report.

## 6 Rollout and migration plan

*Left for you: sequencing and staffing are not in the wiki or the repo.*

## 7 Operational impact and on-call

*Left for you: Platform carries broker on-call today (RFC-0072); who carries the Flink job is your call.*

## 8 Open questions

- Who owns the schema registry, Platform or Data Platform?
- Flink on EKS or managed?
- Dedupe key for mobile events that arrive offline-late.

Run this every weekday at 9am: if there is a new notes file in RFCs / inbox, look up prior art and draft it in rfc-template.md the same way, my sections left empty.

**RFC inbox drafts**Weekdays at 9:00 AM

Each run

Checks RFCs / inbox for new notes files

Looks up prior art in Confluence and GitHub

Writes a numbered draft in the template*your sections left empty*

Claude Academy



0:03 / 0:551×

Illustration. Product screens are simplified.

Write the design doc or RFC

You need to turn rough notes into a design doc your team can review.

Using the Engineering plugin’s system design skill, ask for prior art and trade-offs before the draft.

Claude reads your notes and template, then searches the wiki and code for earlier decisions.

When something is yours to decide, Claude stops and asks.

Claude tells you what it found, then gives you the draft RFC.

Each approach is weighed against the others and links to earlier proposals.

The parts you kept are titled and empty for reviewers to see.

You can schedule the same draft for every new notes file in the inbox folder.

Your team gets a complete design doc and reviews the decision, not the writing.

RFC for moving our event pipeline to streaming. Look up prior art and constraints, then draft in our template with two or three approaches and trade-offs, a recommendation and open questions. I'll fill in the parts only I know.

Draft the rollout sections for you, or leave them empty? Leave them for me / Draft something I’ll correct

I read your notes and template, searched Confluence and the two repos for prior art, and drafted RFC-0087 with three approaches and trade-offs, citing RFC-0072, RFC-0061 and ADR-019. Recommendation is A, phased; Rollout plan and Operational impact are titled and left for you, and three open questions are listed.

0087-streaming-events.md

Skill: /system-design (Engineering)

Connectors: Confluence, GitHub

## Set up[](https://academy.claude.com/use-cases/design-doc)

### Try a plugin[](https://academy.claude.com/use-cases/design-doc)

The Engineering plugin ships with `/system-design` as a starting point, already structured to work through requirements and trade-offs, then write a design document with diagrams. If your admin manages plugins and it's not available yet, skip this step. The prompt below works without it.



EngineeringStreamline engineering workflows — standups, code review, architecture decisions, incident response, and technical documentation. Works with your existing tools or standalone.

[Add](https://claude.ai/desktop/customize/plugins/new?marketplace=github.com%2Fanthropics%2Fknowledge-work-plugins&plugin=engineering)

`/system-design`Design systems, services, and architectures.

[Open in Claude](https://claude.ai/new?surface=cowork&q=%2Fsystem-design)

`/architecture`Create or evaluate an architecture decision record (ADR).

[Open in Claude](https://claude.ai/new?surface=cowork&q=%2Farchitecture)

Show all 10 skills

### Connect your tools[](https://academy.claude.com/use-cases/design-doc)

Claude is more powerful when it works directly with your systems. You control permissions and access. [Learn about tool access(opens in new tab)](https://support.claude.com/en/articles/13730515-manage-claude-s-tool-access).

[Add a connector(opens in new tab)](https://claude.ai/desktop/customize/connectors) for each tool you want Claude to use.

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3clinearGradient%20id='cfA'%20x1='22.64'%20y1='24.36'%20x2='9.98'%20y2='17.07'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%230052CC'/%3e%3cstop%20offset='1'%20stop-color='%232684FF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='cfB'%20x1='1.36'%20y1='-.36'%20x2='14.02'%20y2='6.93'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0'%20stop-color='%230052CC'/%3e%3cstop%20offset='1'%20stop-color='%232684FF'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20fill='url(%23cfA)'%20d='M.87%2018.26c-.25.4-.52.87-.75%201.23a.75.75%200%200%200%20.25%201.02l4.96%203.05a.75.75%200%200%200%201.04-.25c.2-.33.45-.76.73-1.21%201.95-3.22%203.91-2.83%207.45-1.14l4.92%202.34a.75.75%200%200%200%201-.36l2.36-5.34a.75.75%200%200%200-.38-.98c-1.04-.49-3.1-1.46-4.96-2.36-6.68-3.24-12.36-3.03-16.62%204Z'/%3e%3cpath%20fill='url(%23cfB)'%20d='M23.13%205.74c.25-.4.52-.87.75-1.23a.75.75%200%200%200-.25-1.02L18.67.44a.75.75%200%200%200-1.04.25c-.2.33-.45.76-.73%201.21-1.95%203.22-3.91%202.83-7.45%201.14L4.53.7a.75.75%200%200%200-1%20.36L1.17%206.4a.75.75%200%200%200%20.38.98c1.04.49%203.1%201.46%204.96%202.36%206.68%203.24%2012.36%203.03%2016.62-4Z'/%3e%3c/svg%3e)

Confluence

Look up prior RFCs and architecture pages and write the new doc straight into your engineering space. Confluence access comes through the Atlassian connector (Jira and Confluence).

[Connect](https://claude.ai/desktop/directory/atlassian)

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23181717'%20d='M12%20.3a12%2012%200%200%200-3.8%2023.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73%201.2.09%201.84%201.24%201.84%201.24%201.07%201.83%202.81%201.3%203.49%201%20.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93%200-1.31.47-2.38%201.24-3.22-.13-.3-.54-1.52.11-3.18%200%200%201.01-.32%203.3%201.23a11.5%2011.5%200%200%201%206%200c2.29-1.55%203.3-1.23%203.3-1.23.65%201.66.24%202.88.12%203.18.77.84%201.23%201.91%201.23%203.22%200%204.61-2.8%205.63-5.48%205.92.43.37.81%201.1.81%202.22v3.29c0%20.32.22.7.82.58A12%2012%200%200%200%2012%20.3'/%3e%3c/svg%3e)

GitHub

Read the relevant code and past ADRs so the proposal references the system as it actually is.

[Connect](https://claude.ai/connect-github)

![](data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill='%23000'%20d='M4.46%204.44c.74.6%201.02.56%202.42.46l13.18-.79c.28%200%20.05-.28-.05-.32l-2.19-1.58c-.42-.33-.98-.7-2.05-.6L2.99%202.53c-.46.05-.56.28-.37.46l1.84%201.45Zm.8%203.1v13.87c0%20.74.37%201.02%201.21.98l14.49-.84c.84-.05.93-.56.93-1.16V6.6c0-.6-.23-.93-.74-.88l-15.14.88c-.56.05-.75.33-.75.93Zm14.3.74c.1.42%200%20.84-.42.89l-.7.14v10.24c-.6.33-1.16.51-1.63.51-.74%200-.93-.23-1.49-.93l-4.56-7.16v6.93l1.44.33s0%20.84-1.16.84l-3.21.18c-.1-.18%200-.65.33-.74l.84-.23V9.98l-1.16-.1c-.1-.42.14-1.02.79-1.07l3.44-.23%204.75%207.25V9.42l-1.21-.14c-.1-.51.28-.88.74-.93l3.21-.18Z'/%3e%3c/svg%3e)

NotionOptional

Pull the RFC template and publish the draft into your design-review database.

[Connect](https://claude.ai/desktop/directory/notion)

[Browse connectors in Claude](https://claude.ai/desktop/customize/connectors)



**Want to try this task before setting anything up?** Drag in your files, or give Claude access to a folder in the Claude desktop app. Then start with the prompt.

### Set your working folder[](https://academy.claude.com/use-cases/design-doc)

Drag the files you'll use (your RFC template, the one-pager or notes you've already written, related past RFCs, the service's architecture diagram) into one folder and [give Claude access to it(opens in new tab)](https://academy.claude.com/tutorials/navigating-the-claude-desktop-app) in the Claude desktop app. Claude reads from there and writes the draft back to it. [Create a project(opens in new tab)](https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork) from your RFCs folder so your template and past RFCs stay attached.

RFCs / 0087-streaming-events

rfc-template.mdJan 4, 20262 KB

notes-streaming-migration.mdApr 24, 20265 KB

current-pipeline-diagram.pngMar 11, 2026142 KB

In Cowork’s chat bar:RFCs / 0087-streaming-events

## The prompt[](https://academy.claude.com/use-cases/design-doc)

### Copy this into Claude[](https://academy.claude.com/use-cases/design-doc)

Write a design doc for moving our event pipeline from batch to streaming. Look up prior art and architecture constraints, then draft the proposal in our RFC template: problem, goals and non-goals, two or three approaches with trade-offs, the recommendation, and open questions. I'll fill in the parts only I know.



RFCs / 0087-streaming-eventsOpen in Claude

### Why this works[](https://academy.claude.com/use-cases/design-doc)

Prompt

**Ask for prior art explicitly.** Claude searches your wiki and past RFCs so the doc cites what's been tried before.

Prompt

**Force two or three approaches.** You get a real trade-off table, not a sales pitch for the first idea.

Prompt

**Say which parts you'll fill in.** Claude handles structure and lookup; you spend time on the actual judgment call.

Source

**Give it your template to follow.** Output follows your sections and headings, so reviewers see the structure they expect.

### Get a better draft[](https://academy.claude.com/use-cases/design-doc)

Practice

**Add an example to match.** Drop an example you like into the folder and Claude matches your structure and voice.

Practice

**Ask it to flag uncertainty.** Add "flag anything you're not confident about" so you know where to look first when you review the draft.

## Make Claude work for you[](https://academy.claude.com/use-cases/design-doc)

Tell Claude your own rules for this task, such as your prior-art sources and your reviewers' standing questions, then save what you've done as a skill of your own. A few minutes of conversation and it runs with your standards from then on.

Make what we've done in this task so far into a skill called /rfc-draft.



RFCs / 0087-streaming-eventsOpen in Claude

Review the skill, and save it if Claude hasn't already.



**Tip:** tell Claude to edit the skill for you.

## Make it repeatable[](https://academy.claude.com/use-cases/design-doc)

### Run it from any one-pager[](https://academy.claude.com/use-cases/design-doc)

Design docs start as a paragraph in a Slack thread or a notes file. Make an inbox folder inside your RFCs folder and save each new one-pager there. Ask Claude to set up a scheduled task or open **Scheduled** in the sidebar, and `/rfc-draft` turns any new one-pager in your RFCs/inbox folder into a structured first draft.

Set up a scheduled task for weekdays at 9am: check RFCs/inbox for new one-pagers, run /rfc-draft on each one, and write the structured draft to a numbered folder under RFCs/.



RFCsOpen in Claude

Scheduled taskActive

RFC inbox drafts

Weekdays at 9am, picks up new one-pagers from RFCs/inbox, runs `/rfc-draft` with prior-art lookup, and writes a structured draft to a numbered RFC folder.

Every **weekday at 9:00am**[Open in Claude](https://claude.ai/desktop/scheduled-task)

To use a folder on your computer during a scheduled task, keep your computer on and awake with the Claude desktop app open so Claude can access it.

## Share with your teammates[](https://academy.claude.com/use-cases/design-doc)

Your `/rfc-draft` skill now carries your template, your prior-art sources, and your reviewers' standing questions. Share it so every tech lead's RFC arrives in the same shape, and architecture review spends time on the decision instead of the formatting.



Share the skill

You can share a skill you created. In [your skills(opens in new tab)](https://claude.ai/customize/skills/yours), open the **...** menu next to `/rfc-draft`, select **Share**, and pick your teammates. For your whole organization, open the skill and select **Publish to org**, if your admin allows. They get the skill with your template and your reviewers' standing questions baked in, so they don't have to build it again.

## What changes for design review[](https://academy.claude.com/use-cases/design-doc)

You have a complete RFC draft in your template, with prior art and trade-offs filled in from your own sources — ready to edit and review instead of write from a blank page.

You did this for one proposal. The same approach covers API changes, schema migrations, and architecture decisions — each one becomes a skill your team runs the same way.

[Next: Build an "Ask the Company" agent](https://academy.claude.com/use-cases/ask-the-company)

Was this helpful?

## Up next

- [Claude 101

  ·Course·13 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
