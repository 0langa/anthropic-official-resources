# Getting started with Claude

What Claude can do, how to write your first prompt, and how to set up a task with your own files and tools.

5 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-khg817wt.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-h1zlg9b3.png)

Claude is an AI assistant made by Anthropic. It can read your documents, draft and edit, work across your tools, and reason through hard problems with you. Here's what to know on your first day, and where to go once it clicks.

## Your first prompt[](https://academy.claude.com/tutorials/getting-started-with-claude)

Just write to Claude in plain language. The tips below help, and if anything in your request is unclear you can ask Claude to ask you questions before it starts. You can attach documents to give it more to go on.

Explorer: a mock Claude composer shows a sample first prompt with an attached file, a numbered legend explaining what each part gives Claude, and controls to explore for adding files, connecting tools, and choosing a model.

planning-meeting-transcript.docx

DOCX

I missed this morning’s planning meeting. The transcript is attached. Tell me what was decided, what’s now mine to do, and what I should follow up on before tomorrow’s standup. Keep it to a few bullets I can read between calls.

Add files or photos⌘UAdd folderRecord a skillSkillsConnectorsDesign systemPluginsResearchWeb searchMemory

Attach documents, spreadsheets, images or PDFs and Claude works from what is in them.

**Add folder:** hand Claude a whole folder to read from and save into. Desktop app only.

**Record a skill:** do a task once while Claude watches your screen and it keeps the steps as a skill. Desktop app only.

**Skills:** saved instructions for work you do the same way every time.

**Design system:** your colours, type and components, applied to every deck and design Claude makes.

**Plugins:** bundles of skills and connectors for a kind of work, often set up by your team.

**Research:** many searches over several minutes, returned as one cited brief.

**Web search:** on by default on the individual plans; on Team and Enterprise, check with your administrator for availability. Where you see the switch, turn it off when the answer should come only from your documents.

**Memory:** when it’s on, Claude draws on what it knows about you and your work.

Browse connectorsManage connectorsDriveEmailCalendarMessagingCRM

Connectors let Claude read and act in the apps you already use: email, calendar, drive, chat, your CRM.

✓Claude FableFor your toughest challenges✓Claude OpusFor complex work and everyday tasks✓Claude SonnetMost efficient for simpler tasks✓Claude HaikuFastest for quick answersEffort

ProjectSonnet

What this prompt gives Claude

- 1**Context.** What the work is for: here, a meeting you missed.
- 2**The task.** What you want back: the decisions, your action items, what to follow up.
- 3**The format.** How long and in what shape: a few bullets.
- 4**The material.** The transcript is attached, so Claude works from the actual content.

A few controls to start with

Add filesConnect your toolsModel

Select a control to see where it is and what it does.

Your first prompt doesn't have to be perfect. If the answer isn't quite right, say so and Claude will adjust. A little further down you'll set up a task of your own, with your files and tools connected.

## What a Claude response can look like[](https://academy.claude.com/tutorials/getting-started-with-claude)

Claude answers in whatever form the task calls for, and the list keeps growing. Ask for the thing you actually need, whether that is a plain answer, a chart drawn inline, a deck, a design or a doc made in the conversation, a spreadsheet for Excel, or a recipe you can cook from. Claude makes it, and you steer it.

Explorer: a five-tab carousel showing the different forms a Claude response can take, from plain text and inline diagrams to editable artifacts, downloadable files, and ready-made cards, with sample prompts for each.

Plain textInline visualsArtifactsFilesCards

The default: a useful answer, written in plain language.

Q3-readout.pdfPDF

Pull the key changes from the Q3 readout. Plain language, what matters most, and what I should chase before the board meets.

#### What changed in Q3

Three things stand out in the numbers, and they pull in different directions. Two are clear wins, and one needs a closer look before the board readout.

- **Revenue is up 12%** on the new tier, almost all of it net-new rather than upsell.
- **Churn fell to 3.1%** after the July onboarding rework landed.
- **APAC growth is flat**, and pipeline coverage there is thinner than other regions.

##### The new tier is doing the work

Of the $880K added in Q3, roughly $810K came from accounts that didn’t exist in Q2. Attach rate on new logos hit 23%, up from 9%. That’s a real adoption signal, not a pricing artifact. Average deal size held steady.

##### Where the quarter landed

<table><thead><tr><th aria-label="Metric"></th><th class="num">Q2</th><th class="num">Q3</th><th class="num">QoQ</th></tr></thead><tbody><tr><td>Revenue</td><td class="num">$3.64M</td><td class="num">$4.07M</td><td class="num pos">+12%</td></tr><tr><td>— New tier</td><td class="num">$410K</td><td class="num">$880K</td><td class="num pos">+115%</td></tr><tr><td>Churn</td><td class="num">4.2%</td><td class="num">3.1%</td><td class="num pos">−1.1 pt</td></tr><tr><td>APAC</td><td class="num">$540K</td><td class="num">$542K</td><td class="num neg">flat</td></tr><tr><td>Net</td><td class="num">$730K</td><td class="num">$1.05M</td><td class="num pos">+44%</td></tr></tbody></table>

##### The APAC question

Flat isn’t a crisis, but it is the line that breaks the pattern. Every other region grew. Pipeline coverage is at 1.8x against a 3x target. Two things worth checking before the deck goes out: whether the Q2 hiring slip pushed ramp into Q4, and whether the new tier hasn’t been positioned for the APAC ICP yet.

Happy to draft the slide on this if useful, or pull the rep-level pipeline if you want to go a level deeper first.

Map our contract-review flow as a diagram for the wiki. Show what gets auto-approved vs. sent to legal.

Here’s the flow. Two lanes split what’s automated from what needs a person, and the dashed loop is the redline back-and-forth.

AUTOMATEDNEEDS A HUMANredlines go back and forth until agreedyesnoRequest inSlack or emailStandardterms?Auto-approvetemplate + e-signusually same dayLegal reviewflag the deltasmedian 2–3 daysFiled≈ 90% of requests take this lane

Mock up the signup flow for the new tier on mobile: landing, plan picker, confirmation. Use the Halden design system.

Three artboards, built from Halden’s components and type styles so they match what engineering ships. The plan picker defaults to annual with the saving called out; I left the monthly state as a toggle. Nudge anything by hand, or tell me what to change and I’ll redraw it.

New-tier signup flowClaude Design · Only youOpen

Q3-readout.pdfPDF

Turn the Q3 readout into the board pre-read deck. Six slides, lead with the churn story.

Here’s the deck. Churn leads on slide 1 as you asked, the revenue bridge carries slide 2, and APAC gets one slide with the recovery plan rather than three. Edit anything directly, or leave me a comment on the slide and I’ll rework it.

Q3 board pre-readClaude Slides · Only youOpen

Write this up as a doc the leadership team can comment on before Thursday’s readout.

Drafted it as a doc. Other people can’t open it until you share it, so use Share to open it to the leadership team. Anything addressed to me in a comment, I’ll pick up and edit. The numbers are from the Q3 model as it stands today, so if FP&A restates, say so and I’ll refresh them.

Q3 stakeholder briefClaude Docs · Only youOpen

I’m rearranging my living room. It’s 14 by 18 feet, and I have a couch, coffee table, media console, reading chair, and an 8×10 rug. Build me something I can drag the pieces around in.

Built it as an interactive artifact, drawn to scale on a 1-foot grid, with the TV on the console and a monstera by the window. Drag the pieces around; it warns you when something blocks the door.

Living room plannerArtifact · Only youOpen

Tap the card to open the planner

New-tier signup flowMCDPSaving…Share

ShareExport

General access

Only people invited

Anyone at HaldenViewer ▾

Anyone with the link

People at Halden open it from the link or from Shared with you in their Artifacts tab. Give edit access and they can change it in place or send Claude a comment.

Copy link

46%TextImageTableShapesDownload

PDF (.pdf)

Web page (.html)

PowerPoint, current fonts (.pptx)

Basic fonts work on any computer

PowerPoint, basic fonts (.pptx)

Present

1

3.1%

2

3

4

23%

5

6

Q3 2026 performance readout · board pre-read

New-tier adoption lifted revenue 12% in Q3. APAC is the one region to fix before Q4.

Revenue bridge, Q2 to Q3 ($M)

4.53.01.503.644.07+0.47−0.04+0.00Q2New tierExistingAPACQ3

1

New tier added $0.47M, almost all of it net-new

23% attach on new logos, up from 9%; deal size held, so this is adoption, not pricing.

2

Onboarding rework cut churn 1.1 pts to 3.1%

Largest single-quarter improvement on record; +18 pt NPS in the cohort.

3

APAC was flat against +12% everywhere else

Coverage 1.8x vs. 3.0x target; two AE ramps slipped to Q4.

Source: company actuals (Oct 8, 2026); FP&A model v3.2; CRM pipeline snapshot2

MC

Slide 2 of 6

MCMaya Chennow

Make the APAC bar clay too, so it reads as the exception, and label it “flat”.

Sent to Claude · Claude is working…

Q3 2026 performance readout · board pre-read

New-tier adoption lifted revenue 12% in Q3. APAC is the one region to fix before Q4.

Revenue bridge, Q2 to Q3 ($M)

4.53.01.503.644.07+0.47−0.04+0.00Q2New tierExistingAPACQ3

1

New tier added $0.47M, almost all of it net-new

23% attach on new logos, up from 9%; deal size held, so this is adoption, not pricing.

2

Onboarding rework cut churn 1.1 pts to 3.1%

Largest single-quarter improvement on record; +18 pt NPS in the cohort.

3

APAC was flat against +12% everywhere else

Coverage 1.8x vs. 3.0x target; two AE ramps slipped to Q4.

Source: company actuals (Oct 8, 2026); FP&A model v3.2; CRM pipeline snapshot2

Previous**2** / 6NextExit (Esc)

Heading 1BITableExport

###### Q3 stakeholder brief

For the leadership readout, Thursday Oct 8 · Draft for comment · Numbers from Q3 model v3.2

Q3 closed ahead of plan. Revenue rose 12% quarter over quarter on the strength of the new tier, which added $880K in bookings, nearly all of it net-new rather than upsell. Costs grew 4%, leaving net up 44%. Both operational bets from the Q2 plan are paying off; the open question is concentration, because one region, APAC, did not participate in the growth.

What changed

<table><thead><tr><th aria-label="Metric"></th><th class="n">Q2</th><th class="n">Q3</th><th class="n">QoQ</th></tr></thead><tbody><tr><td>Revenue</td><td class="n">$3.64M</td><td class="n">$4.07M</td><td class="n pos">+12%</td></tr><tr><td>New tier</td><td class="n">$410K</td><td class="n">$880K</td><td class="n pos">+115%</td></tr><tr><td>Churn</td><td class="n">4.2%</td><td class="n">3.1%</td><td class="n pos">−1.1 pt</td></tr><tr><td>APAC</td><td class="n">$540K</td><td class="n">$542K</td><td class="n neg">flat</td></tr></tbody></table>

What is working

- The July onboarding rework cut churn from 4.2% to 3.1%, the largest single-quarter improvement on record. Accounts that went through the new flow score +18 points on NPS against the cohort average, so the retention gain looks durable rather than seasonal.
- New-tier attach reached 23% of new logos, up from 9%. Average deal size held, which makes this adoption rather than discounting.

Watch list

APAC was flat while every other region grew. Pipeline coverage there sits at 1.8x against a 3x target. Two causes look most likely: the Q2 hiring slip pushed two AE ramps into Q4, and the new tier has not been positioned for the APAC buyer.

Recommendation

Hold the Q4 plan. Run a four-week APAC sprint on pipeline build and a localised new-tier brief, and re-baseline the APAC target at the November ops review. Lead Thursday with the churn story; it is the cleanest evidence the bets are working.

DPDev Patel2 min

@Claude add the NPS lift from the onboarding cohort here; the board asked about durability last time.

Claude edited · added the +18 pt NPS line and its source

Design system: HaldenShapesFit artboardsExportProperties

**01** Landing

9:41

Halden

Forecasting that closes the books with you, not after you.

The new Halden tier adds live consolidation and scenario runs for finance teams of five or more.

Start 14-day trial

**02** Choose plan

9:41

Step 2 of 3

Choose your plan

MonthlyAnnual

Team

$24 per seat / month

Reporting, 10 entities

Scale *Save 18%*

$39 per seat / month

Live consolidation, scenarios, SSO

Continue with Scale

390 × 802

**03** Confirmation

9:41

Step 3 of 3

You’re on Scale.

Your trial runs to Oct 22. We’ll email finance-ops@ before anything is charged.

Plan**Scale, annual**

Seats**8**

First invoice**Oct 23 · $3,744**

Open your workspace

Living room planner14′ × 18′, 252 sq ft, to scaleReset

MediaCoffeeCouchReadingFloor11′ 9″

FURNITURE

Rug 8×1096×120″

Couch84×38″

Coffee table48×24″

Media console60×18″

Reading chair32×35″

Floor lamp14×14″

Monstera19×19″

11′ 9″

Couch → TV · good for 85″

80%

Floor still clear

Drag a piece; it snaps to the 1′ gridRotate selected

Put the Q3 numbers in a spreadsheet I can open in Excel, with the formulas live, export the brief as a PDF for the board pack, and save the pre-read deck as a PowerPoint file.

Three files. The workbook keeps the QoQ column as formulas so it recalculates if you change an actual; the PDF is the brief as it stands now, paginated for the pack; the .pptx opens in PowerPoint or Keynote with the charts as native, editable shapes.

Q3 budgetSpreadsheet·XLSXQ3 stakeholder briefDocument·PDFQ3 board pre-readPresentation·PPTX

Q3 budget

E7fx=(D7-C7)/C7

A

B

C

D

E

1

Q3 budget review

Q2 actual

Q3 actual

QoQ

2

Revenue

3,640

4,070

+11.8%

3

— New tier

410

880

+114.6%

4

— Existing base

3,230

3,190

−1.2%

5

Cost of revenue

1,180

1,220

+3.4%

6

Operating costs

1,730

1,800

+4.0%

7

Net

730

1,050

+43.8%

8

9

Operating metrics

10

Churn

4.2%

3.1%

−1.1 pt

11

New-tier attach

9.0%

23.0%

+14.0 pt

12

APAC revenue

540

542

+0.4%

13

Pipeline coverage

2.6×

1.8×

−0.8×

Q3 model

Inputs

By region

Q3-stakeholder-brief.pdf1 / 2−100%+

Q3 stakeholder brief

For the leadership readout  ·  October 8, 2026  ·  Page 1 of 2

Q3 closed materially ahead of plan. Revenue rose 12% quarter over quarter on the strength of the new tier, which added $880K in net-new bookings, nearly all incremental rather than upsell. Costs grew 4%, leaving net up 44%. The two operational bets we made coming into the quarter—the onboarding rework and the new-tier launch—are both delivering, and the open question is concentration: one region, APAC, did not participate in the growth.

What changed

<table><thead><tr><th aria-label="Metric"></th><th class="n">Q2</th><th class="n">Q3</th><th class="n">QoQ</th></tr></thead><tbody><tr><td>Revenue</td><td class="n">$3.64M</td><td class="n">$4.07M</td><td class="n pos">+12%</td></tr><tr><td>— New tier</td><td class="n">$410K</td><td class="n">$880K</td><td class="n pos">+115%</td></tr><tr><td>— Existing</td><td class="n">$3.23M</td><td class="n">$3.19M</td><td class="n neg">−1%</td></tr><tr><td>Churn</td><td class="n">4.2%</td><td class="n">3.1%</td><td class="n pos">−1.1 pt</td></tr><tr><td>APAC</td><td class="n">$540K</td><td class="n">$542K</td><td class="n neg">flat</td></tr><tr><td>Net</td><td class="n">$730K</td><td class="n">$1.05M</td><td class="n pos">+44%</td></tr></tbody></table>

What’s working

- The July onboarding rework cut churn from 4.2% to 3.1%, the largest single-quarter improvement on record.
- New-tier attach rate hit 23% of new logos, up from 9% in Q2. Average deal size held, so this is adoption, not pricing.
- NPS for accounts that went through the new onboarding flow is +18 points above the cohort average.

Watch list

APAC growth was effectively flat ($542K vs. $540K) while every other region grew. Pipeline coverage there is at 1.8x against a 3x target. Two factors look most likely: the Q2 hiring slip pushed two AE ramps into Q4, and the new tier hasn’t been positioned for the APAC ICP. The messaging assumes a US procurement cycle.

Recommendation

Hold the Q4 plan as written. Stand up a four-week APAC sprint focused on (1) pipeline build to recover coverage and (2) a localized new-tier positioning brief. Re-baseline the APAC target at the November ops review with that work in hand. Suggest leading the board readout with the churn story. It’s the cleanest evidence the operational bets are paying off.

Q3-board-pre-read.pptx1 / 6−78%+

1

3.1%

2

3

4

23%

5

6

Q3 2026 performance readout · board pre-read

Churn fell to 3.1% in Q3, the largest single-quarter improvement on record.

3.1%

Monthly churn, Q3 2026

Down 1.1 pts from 4.2% in Q2

1

The July onboarding rework did the work

Accounts on the new flow score +18 pt NPS above the cohort average.

2

Retention and the new tier compound

Revenue rose 12% to $4.07M; the bridge is on slide 2.

Source: company actuals (Oct 8, 2026); FP&A model v3.2; CRM pipeline snapshot1

What’s the weather in San Francisco this weekend?

Mild and partly cloudy through Sunday, with a chance of showers Monday.

San Francisco

61°

Partly cloudy  ·  H 64° L 53°

Fri64°53°

Sat68°55°

Sun63°54°

Mon59°51°

Tue66°55°

Something quick with the salmon and the leftover rice for four tonight?

Miso-glazed salmon bowls: about 30 minutes, one pan, and it uses the rice you already have.

Miso-glazed salmon rice bowls

*−***4 servings***+*30 minOne pan

Ingredients

- 4 salmon fillets (about 150 g each)
- 2 tbsp white miso
- 1 tbsp honey, 1 tbsp soy
- 3 cups cooked rice
- 1 cucumber, 2 scallions

Steps

1. Whisk miso, honey and soy; brush over the salmon.
2. Roast at 220°C for 10 to 12 minutes until it flakes.
3. Warm the rice, slice the cucumber, split into bowls and top.

Start cookingChange unitsPrint · Copy · Share recipe

Find a half-day hike near Tahoe with the best views.

Eagle Falls is the one. Short, steep, and the lake view at the top is the postcard.

Eagle Falls & Eagle Lake Trail

Emerald Bay State Park · ★ 4.8 (12,604)

1.9 mi

Length

442 ft

Elev. gain

~1h 5m

Est. time

Moderate · Out & back

Places · 2 more trails nearby

Make me a 30-minute trail-running playlist. Steady, no lyrics.

Built one from your liked songs. Six instrumental tracks, all sitting around 165 BPM.

Playlist · For you

Trail Tempo

6 songs · 31 min · ~165 BPM

1

An Ending (Ascent)

Brian Eno

4:23

2

Outro

M83

5:46

3

Strobe — Radio Edit

deadmau5

5:05

4

First Breath After Coma

Explosions in the Sky

9:33

Saved to your music library

Ask like this

1 of 5

“What changed in Q3, in plain words?”“Summarize this for my manager”

The default. Claude answers in text unless another form fits the task better.

### Plain text[](https://academy.claude.com/tutorials/getting-started-with-claude)

The default is a useful answer in the chat.

### Inline visuals[](https://academy.claude.com/tutorials/getting-started-with-claude)

Diagrams, charts, and interactive explainers drawn inside the response. Ask *"show me how this works"* or *"chart this data"* and the visual appears alongside the words. [More on custom visuals(opens in new tab)](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat-and-cowork).

### Artifacts[](https://academy.claude.com/tutorials/getting-started-with-claude)

The work product itself, made in the conversation and opened beside the chat. Several kinds have their own editors, and anything else becomes an interactive artifact.

- **Claude Design:** screens, flows and visuals laid out as artboards you can edit by hand, in your design system.
- **Claude Slides:** a deck you can present in Claude, download as PowerPoint or PDF, or export to Google Slides.
- **Claude Docs:** a document your team reads, comments on and edits in place with Claude.
- **Claude Sheets:** a spreadsheet with formulas that you, your team and Claude edit together. In beta on paid plans.
- **Claude Whiteboards:** a shared board where you, your team and Claude map out ideas together. In beta on paid plans.
- **Claude Data:** a dashboard of your data, where each chart shows when its data was last refreshed. Available on paid plans.
- **Claude Motion:** an animated explainer, chart or product walkthrough you can download as an MP4 file. In beta on Team and Enterprise plans.
- **Interactive artifacts:** ask for a planner, a calculator or a small tool and Claude builds it to use right there.

Ask Claude to change any of them, or edit a design, deck, doc, sheet, board or dashboard directly. You can share them with your team, and you'll find them again in the Artifacts tab in the sidebar. On an Enterprise plan, an organization Owner chooses which of these are on. [More on artifacts(opens in new tab)](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them).

### Files[](https://academy.claude.com/tutorials/getting-started-with-claude)

When you need the file format itself, such as a spreadsheet for Excel, a PDF to send on or a deck to open in PowerPoint, Claude creates the file for you to download, open in Google Drive, or open in the app that owns it. [More on file creation(opens in new tab)](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude).

### Cards[](https://academy.claude.com/tutorials/getting-started-with-claude)

Ready-made answers for everyday asks, such as the weather, a recipe with a step-by-step cooking mode, places on a map, or a draft you can send from your email, plus cards from the apps you connect. [More on visual and interactive content(opens in new tab)](https://support.claude.com/en/articles/13641943-visual-and-interactive-content).

## Set up your first task[](https://academy.claude.com/tutorials/getting-started-with-claude)

You've seen what Claude can give back. Now set up your first task. The walkthrough below covers what to give Claude, which controls to set, and how to ask for what you need.

Simulation: a working replica of the claude.ai composer lets you pick a kind of work and follow a checklist to give Claude a tool or file, fill in a detail, and check the model or raise the effort, building toward a ready-to-send task.

Try a task forgeneral work

General workPersonalSalesMarketingLegalFinance

### Turn the month into your update

Walk through the setup

Give Claude your tools to read

Click the dashed field and choose which tools Claude reads from. [Learn more →](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)

Say who it’s for

Claude pitches the update at that level.

Check the model

Open the model selector. The default is enough for a short deck. [Learn more →](https://academy.claude.com/tutorials/choosing-a-claude-model-for-work)

Ready to send.

That is the whole setup: what Claude should read, what you want back, and the form it should take.

Read across pick a tool

DriveEmailCalendarMessagingCRMAll tools

 for the last month: where my time went, what got decided, what slipped. Turn it into my month-end update for , a few slides I can talk through in ten minutes.

Add files or photos⌘UAdd folderRecord a skillSkillsConnectorsDesign systemPluginsResearchWeb searchMemory

HaldenDefaultNoneManage design systemsNew design system

Browse connectorsManage connectorsDriveEmailCalendarMessagingCRM

✓Claude FableFor your toughest challenges✓Claude OpusFor complex work and everyday tasks✓Claude SonnetMost efficient for simpler tasks✓Claude HaikuFastest for quick answersEffort

Higher effort means more thorough responses, but takes longer and uses your limits faster.

✓LowQuick replies to simple questions✓MediumLight, casual tasks✓HighDefaultBalanced for everyday work✓MaxThe hardest problems. Takes longest.

ProjectSonnet

The + menu has a few more options for when a task needs them:

- **[Connectors(opens in new tab)](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities):** let Claude read and act in the apps you already use, such as your email, calendar, drive, chat and CRM. Turn one on once and every conversation can search it, quote from it and, where you allow it, write back. [Browse the directory(opens in new tab)](https://claude.com/connectors).
- **[Web search(opens in new tab)](https://support.claude.com/en/articles/10684626-enable-and-use-web-search):** on by default for Free, Pro, Max, and Ultra plans. On Team and Enterprise plans it's off by default, and an admin can turn it on. When the answer should come only from your documents, turn it off or, if your + menu has no web search toggle, tell Claude in your prompt not to search.
- **[Research(opens in new tab)](https://support.claude.com/en/articles/11088861-use-research-on-claude):** runs many searches and returns one cited brief. It takes minutes, so save it for the big questions. Available on paid plans.
- **[Skills(opens in new tab)](https://support.claude.com/en/articles/12512176-what-are-skills):** saved instructions for work you do the same way every time, including a tone or format you want on demand. On most paid plans, you can also [record yourself(opens in new tab)](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) doing a task once in the Claude desktop app and keep it as a skill.
- **Add folder** ([desktop app(opens in new tab)](https://academy.claude.com/tutorials/navigating-the-claude-desktop-app)): hand Claude a whole folder on your computer to read from and save into, instead of uploading files one at a time. Available on paid plans.

[See when to use Web search, Extended thinking, and Research(opens in new tab)](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research).

## What Claude remembers[](https://academy.claude.com/tutorials/getting-started-with-claude)

Once you've explained your project, your team, or how you like to work, you shouldn't have to explain it again. A few features carry the important things forward so each conversation starts where the last one left off:

- **[Projects(opens in new tab)](https://support.claude.com/en/articles/9517075-what-are-projects):** a place for one ongoing piece of work. Add the files Claude should always have on hand, write a few lines of instruction (the brand voice, the format, the things to never forget), and every conversation inside starts already knowing them. Make one when you keep re-uploading the same files or re-explaining the same rules.
- **[Instructions for Claude(opens in new tab)](https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features):** a short note in Settings that Claude keeps in mind in every conversation, such as who you are, what to assume and how to talk to you. Set it once and it applies everywhere.
- **[Memory(opens in new tab)](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context):** what Claude remembers about you across conversations, such as your team, your projects and how you like to work. It fills in as you go, and you can read or edit it any time. If it isn't on yet, turn it on in Settings.

## Beyond the chat window[](https://academy.claude.com/tutorials/getting-started-with-claude)

Chat is where most people start. The same Claude shows up in a few other places, shaped for different kinds of work.

- The [desktop app(opens in new tab)](https://academy.claude.com/tutorials/navigating-the-claude-desktop-app) brings the same chat onto your computer and adds quick entry from anywhere. On Mac, quick entry also lets you send screenshots and dictate.
- [Claude Code(opens in new tab)](https://support.claude.com/en/articles/14552382-your-first-day-in-claude-code) is Claude in the terminal and editor, for engineers and developers.
- [Claude Design(opens in new tab)](https://support.claude.com/en/articles/14604416-get-started-with-claude-design) now starts from a conversation, from [your list of artifacts(opens in new tab)](https://claude.ai/artifacts), or from Design in the sidebar if you have it. It lays out screens, flows and prototypes as artboards you can edit by hand, in your design system.
- [Claude Tag(opens in new tab)](https://support.claude.com/en/articles/15594475-what-is-claude-tag) brings Claude into your team's Slack workspace. Tag Claude in a channel or thread and it carries out the task there, working from the conversation and the tools your admin has connected.
- Claude also runs inside the apps where you already work: [Excel(opens in new tab)](https://claude.com/docs/office-agents/excel), [Word(opens in new tab)](https://claude.com/docs/office-agents/word), [PowerPoint(opens in new tab)](https://claude.com/docs/office-agents/powerpoint), [Outlook(opens in new tab)](https://claude.com/docs/office-agents/outlook), [Chrome(opens in new tab)](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome), and on [mobile(opens in new tab)](https://support.claude.com/en/collections/9387080-claude-mobile-apps).

## Asking Claude about Claude[](https://academy.claude.com/tutorials/getting-started-with-claude)

When you're not sure what a button does or why an answer fell flat, Claude can help you troubleshoot:

- **Ask how a feature works:** *"What does Research do, and when would I use it instead of web search?"*
- **Get a sharper prompt to improve your output:** *"Ask me questions about what I’m trying to do, then write me a better prompt."*
- **Screenshot what you don't recognize:** Claude reads images. Drop in a screenshot of any Claude screen and ask what something does.

Was this helpful?

## Up next

- [Claude 101

  ·Course·13 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
