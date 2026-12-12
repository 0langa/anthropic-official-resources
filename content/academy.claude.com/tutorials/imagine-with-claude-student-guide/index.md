# Visuals that appear as you study with Claude

A guide for students. What the feature is, how to use it well, and what it can do for your coursework.

10 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-m2mff15b.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-lc54n5dd.png)

Some things land faster drawn than said, and a good teacher knows when to reach for the whiteboard.

Now, Claude can do that too. When a visual is the clearer answer to what you asked, Claude builds one as part of its response. The visual sits alongside the text, shaped directly to your ask — a diagram you click into as Claude explains, a chart you filter while you ask follow-ups, something that plays when the concept is a sound.

The visual streams in alongside the text and the conversation keeps going. You can adjust it, click into what's still unclear, or ask a follow-up and Claude draws the next one. If something turns out worth keeping, you can copy or download it for later.

**You don't need to do anything special.** Claude decides when a visual would help. You can also ask to explicitly trigger it — any version of "draw this," "show me," or "can I see that" works.

### What this is, practically[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

- **Appears as part of Claude's answer** — in the flow of the conversation, not a side panel. If you've used [Artifacts(opens in new tab)](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them), this is the lighter version.
- **Interactive, often.** Sliders, draggable points, buttons, interactive elements, and even sound.
- **Built from what you gave it** — can use context from the conversation, files you uploaded, or what Claude knows about you.
- **Diagrams, charts, tools** — not image generation.
- **Web and desktop**, all plans while in beta.

## A few moments where this may help you[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Here's what it looks like in practice — the prompt, the response, and the visual appearing mid-answer.

### Seeing the explanation drawn out[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

A concept from lecture, a dense passage from a textbook, a thing you keep hearing about but can't picture— drawn so you can see what it actually means.

Diagram: Claude builds a single Turkish word suffix by suffix, labeling each piece's grammatical role and showing the updated English meaning, to illustrate how agglutinative languages stack fixed-order suffixes into one word.

Turkish is supposedly agglutinative — suffixes stack up. I get that in principle but I can't picture how one word ends up meaning a whole sentence. Build me an example step by step so I can see each piece doing its job.

Here's one word — *görüşemeyecekmişiz* — that means "apparently we won't be able to see each other." It's one word because Turkish adds each grammatical piece as its own suffix, in a fixed slot, and the pieces don't fuse into each other the way English irregulars do.

Watch it build, one morpheme at a time. The root is *gör*, "see":

root verbgör"see"reciprocalgörüş"see each other"negative abilitygörüşeme"not be able to see each other"future tensegörüşemeyecek"will not be able to see each other"evidential (hearsay)görüşemeyecekmiş"apparently will not be able to see each other"1st person pluralgörüşemeyecekmişiz"apparently we will not be able to see each other"

That's what "agglutinative" means in practice: each suffix does one job, the order is fixed, and the boundaries stay clean. Once you know the slots — reciprocal, ability, tense, evidentiality, person — you can read a word back off like a formula, and you can build new ones by filling the slots differently.

### Interacting with the concept in chat[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Some things you need to hear, or change, or click. Claude builds the interactive version so you're doing, not just reading.

Simulation: adjustable red, green, and blue sliders blend circles as light versus paint in two panels, showing why screens mix colors additively while paint mixes subtractively, trending toward white or dark.

Wait — red + green light makes yellow on a screen, but red + green paint makes brown. Why does mixing colors work completely differently depending on whether it's light or paint?

Short answer: **light adds, paint subtracts.** A screen stacks light on light — more mixing means more energy hitting your eye, trending toward white. Paint is a *filter* — each pigment steals wavelengths, and stacking filters means *less* light surviving to reach your eye.

Light (screen)Paint (pigment)Starts black — each color addsStarts white — each color absorbsOverlap → whiteMore light = brighterOverlap → near-blackMore filters = dimmer

Why brown, not black? →Why printers use CMYK →

The key is **what you're starting from.** A screen starts at black — every subpixel adds photons until you've got white. Paper starts at white — every pigment steals wavelengths until you're left with muddy brown, because real pigments aren't perfect filters.

### Visualizing how things connect[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Some concepts are spatial — things connect, one number feeds into another. Text forces you to hold it all in your head. Claude draws the connections so you can trace them.

Diagram: annotated arrows link an income statement to the operating-activities section of a cash flow statement, showing how accrual net income reconciles to actual cash. Clickable adjustment lines offer follow-up questions, teaching why each item is added or subtracted rather than memorized.

I keep memorizing that depreciation gets added back on the cash flow statement, but I don't get why. Show me what's actually happening between net income and the operating section — I want to see the connection, not just the rule.

The cash flow statement's operating section is a *reconciliation* — a bridge between two numbers. That makes it inherently spatial: there's a starting point (net income), an endpoint (cash), and every line in between is a correction with a specific source. Text explanations force you to hold the income statement, the balance sheet, and the cash flow statement in your head simultaneously. A marked-up visual lets you *see* the arrows between them.

Income statement (accrual)Revenue$50,000COGS(30,000)Depreciation(3,000)Other expenses(5,000)Net income$12,000Cash from operating activitiesNet income$12,000Adjustments to reconcile to cash:+ Depreciation+3,000− Increase in A/R−4,000− Increase in inventory−2,000+ Increase in A/P+1,500Net cash from operations$10,500step 1: start withaccrual profitthis $3k reducedprofit on paperbut NO cash moved.ADD BACK to undothe subtraction.A/R ↑ $4k means:$4k of that $50krevenue is still anIOU, not cash.Net income overstatescash. SUBTRACT.A/P ↑ $1.5k: expensebooked, bill not paid.Cash still here. ADD.(mirror of A/R)accrual $12k →actual cash $10.5kThe only rule you needNon-cash expense (depreciation, amortization, stock comp) → always ADD BACKOperating ASSET (A/R, inventory, prepaid) goes UP → SUBTRACT (cash tied up)Operating LIABILITY (A/P, accrued wages) goes UP → ADD (cash still in pocket)

Every adjustment line answers the same question: *did accrual accounting get ahead of (or behind) the actual cash?* Stop memorizing signs — ask "did this help or hurt my bank balance compared to what the income statement claims?" and the sign follows automatically.

Diagram: contrasts two logical readings of a quantified sentence side by side, showing students linked to books differently depending on which quantifier scopes first, to teach how word order hides scope ambiguity.

I know "every student read a book" has two readings but when I write both out in English they look identical. Visualize where the two meanings actually diverge, because it's clearly not in the words.

You've hit on exactly why linguists reach for logic notation — English word order flattens something that's actually *nested*. The divergence lives in which quantifier wraps around which.

"Every" and "a" are both quantifiers, and quantifiers *nest*. The sentence gives you the pieces but doesn't tell you which one wraps the other. That's the fork:

∀x ∃y [read(x, y)]"every" scopes over "a"s₁b₁s₂b₂s₃b₃Each student picks their own book.Could be 3 different books.Weaker — true in more worlds∃y ∀x [read(x, y)]"a" scopes over "every"s₁s₂s₃bOne specific book existsthat all of them read.Stronger — entails the left reading

The real divergence is in **which quantifier gets to pick first**. ∀∃ hands each student the existential separately — nothing forces them to agree. ∃∀ picks the book *once*, up front, and that single choice has to work for everyone. English defaults to the weak one and lets context drag the strong one out when it's needed.

### Practicing what you just learned[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Stay hands-on while you study — the quiz appears right where you're learning, so you're trying things while the idea is fresh.

Quiz: a timed multiple-choice question on a distance-versus-time graph asks which interval was fastest, then reveals reasoning for each option and lets the learner toggle between viewing heights and slopes, teaching that rate is read from slope, not height.

I keep getting distance-vs-speed graph questions wrong on tests. Give me one practice question that targets that confusion — something I'll want to answer fast and then find out where my instinct was off.

One minute on the clock — answer the way you would on a test, then we'll unpack what it was doing.

Practice · Q10:59

010203040500481216time (min)km

The graph shows the **total distance** a cyclist has traveled over 50 minutes. During which 10-minute interval was the cyclist traveling **fastest**?

A

0–10 minutes

Steepest segment = biggest rise per 10 min. Speed is slope, not height.

B

10–20 minutes

Less steep than 0–10. Still climbing, just slower.

C

30–40 minutes

Nearly flat — distance barely changes. Speed is almost zero. Slowest interval.

D

40–50 minutes

Graph is highest here — but that means most total distance, not fastest. You read value instead of slope.

Check answerPick one first

## Things to try out while studying with Claude[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

### 1. See the mechanism behind an explanation[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

When a concept has moving parts — a cycle, a cascade, a sequence that fires in order — a static diagram shows you one frame of it. Ask Claude, and you can turn the explanation into something more alive and interactive.

- *"Show me how mechanism works, step by step — I want to watch it move, not just read the steps"*
- *"Walk me through one pass of this process. I want to see what happens at each stage"*
- *"A concept from class has moving parts I can't picture. Draw where each piece goes"*

**See it in action:** [Visualize the mechanism behind an explanation mid-chat →(opens in new tab)](https://academy.claude.com/use-cases/visualize-the-mechanism-behind-an-explanation-mid-chat)

### 2. See the thing you can't picture[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Some passages describe a structure, a sequence, a shape and assume you can picture it. When you can't, paste the text. Claude draws the thing the words refer to. The explanation stays the same; what you get is the picture that was missing.

- *"Here's a passage I can't picture. Draw what it's describing so I can see it."*
- *"I keep rereading this and it's not landing. Show me what this concept actually looks like."*
- *"The textbook explains this in words. I need the diagram it didn't include."*

**See it in action:** [Plan your course from its syllabus→(opens in new tab)](https://academy.claude.com/use-cases/plan-your-syllabus-see-which-weeks-are-locked)

### 3. Apply a concept as you learn it[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Sometimes the way to learn a thing is to practice it — try it, get it wrong, see why. Ask Claude for something interactive and you get a tool to practice on with the explanation right there as you go: a simulation where you change the inputs, a quiz that shows you where you're off, a problem that responds while you work it.

- *"I get this concept on paper. Give me something interactive so I can try it and see what changes."*
- *"Explain this topic, then let me put it in my own words. Show me where I've got it wrong."*
- *"Quiz me on this concept — I want to find the gaps before the exam does."*

**See it in action:** [Apply a formula as you learn it →(opens in new tab)](https://academy.claude.com/use-cases/apply-a-formula-as-you-learn-it-in-chat-with-claude)

### 4. Work through your own material[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Bring what you have — lab data, lecture notes, a difficult problem. As you chat with Claude, a visual appears built around the topic: a chart to dig into together, a map of your notes, a quiz, a correction.

- *"Here's my [data / notes / draft]. Help me see what's in it before I write anything up."*
- *"These are my notes so far. Map how the ideas connect so I can see what's still missing."*
- *"I know something's wrong in here: [upload]. Walk me through where I went off."*

**See it in action:** [Chart your data before you commit →(opens in new tab)](https://academy.claude.com/use-cases/chart-your-data-before-you-commit) · [Map your lit review mid-conversation →(opens in new tab)](https://academy.claude.com/use-cases/map-your-lit-review-mid-conversation)

## What you can do with what Claude draws[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

**Make it interactive —** If what you got is static and you want it to move, say so — "let me adjust this" or "make it interactive" is enough.

**Go deeper —** Buttons at the bottom of a visual send a follow-up. Click one and a new visual appears below. The first one stays, so you scroll between them. What you see in the first visual can shape the follow up questions for what you learn next.

**Adjust** **—** The first version is a starting point. Say what's missing, or what's too simple, or what's off and Claude redraws. Add a layer, make the practice harder, fix the formatting if it came back cramped. The visual can evolve with the conversation.

**Evaluate** **—** Look at what Claude drew with some skepticism. It's built for your question, not pulled from a verified source, so it can be wrong in ways a textbook figure usually isn't. Checking it is good for you: spotting an error means you understand well enough to notice one. Not being sure tells you where your grasp is still shaky. Both leave you better off than taking the picture at face value.

**Save it.** To keep your visual, hover over what Claude drew and a few options appear in the corner.

- `Copy as image` — snapshot for notes or slides. The move most of the time.
- `Download as SVG` or `Download as HTML` for the source code.

To reopen the interactive version later, or to share it, ask Claude to turn it into an artifact. The whiteboard becomes a document.

**Take it further.** Ask Claude to help you write up what clicked from the visual in a doc for your notes. Explain it to someone else to test whether it stuck. Or ask Claude to map what you now understand and what's still fuzzy; articulating one gap often surfaces the next. Either way, check the content against a real source before treating it as authoritative.

## A few practical things[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

- If you expected a visual and didn't get one, any version of "show me" or "visualize this" brings one in.
- If the visual renders oddly — overlapping elements, cut-off labels — ask Claude to fix the formatting.
- Works on [claude.ai(opens in new tab)](https://claude.ai/) web and the desktop apps. Not on mobile yet.

## Go deeper — the full set of walkthroughs[](https://academy.claude.com/tutorials/imagine-with-claude-student-guide)

Each of these is a complete use case with a tested prompt, a chat-window view of what Claude builds, follow-ups, and tips.

**For students:**

- [Visualize the mechanism behind an explanation mid-chat(opens in new tab)](https://academy.claude.com/use-cases/visualize-the-mechanism-behind-an-explanation-mid-chat)
- [Apply a formula as you learn it, in chat with Claude(opens in new tab)](https://academy.claude.com/use-cases/apply-a-formula-as-you-learn-it-in-chat-with-claude)

**For your own work and research:**

- [Chart your data in conversation with Claude before you commit to a reading(opens in new tab)](https://academy.claude.com/use-cases/chart-your-data-before-you-commit)
- [Map your lit review mid-conversation to surface the underlying debate(opens in new tab)](https://academy.claude.com/use-cases/map-your-lit-review-mid-conversation)
- [Work through grant options in chat with Claude(opens in new tab)](https://academy.claude.com/use-cases/work-through-grant-options-in-chat-with-claude)

**For teaching and planning:**

- [Bring your whiteboard lesson to life in conversation with Claude(opens in new tab)](https://academy.claude.com/use-cases/bring-your-whiteboard-lesson-to-life)
- [Plan your syllabus in chat with Claude — see which weeks are locked(opens in new tab)](https://academy.claude.com/use-cases/plan-your-syllabus-see-which-weeks-are-locked)

Next time something isn't clicking, ask Claude to imagine it with you. Claude draws it, and the conversation continues from there.

Was this helpful?

## Up next

- [Claude 101

  ·Course·13 lessons·1 quiz·2.5 hr

  ·Course](https://academy.claude.com/courses/claude-101)[Start Claude 101](https://academy.claude.com/courses/claude-101)
