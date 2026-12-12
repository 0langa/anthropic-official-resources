Lesson 7 of 40 · AI Fluency for Scientists (beta)Give the AI the right context

# Give the AI the right context

Lesson 75 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fgive-the-right-context)

**Context** is everything Claude reads before it replies: your message, the rest of the chat, and any files you attach. Unless memory is on, a new chat starts with nothing from your earlier chats.

Giving AI the right context is a key AI fluency skill. In this exercise you will ask Claude the same question with different context, to see how that changes the output.

## See what context changes[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)

Simulation: toggle which files go with a question about failed lab samples and watch Claude's reply, charts, and next step change, showing that the right context matters more than the amount given.

Turn on a piece of context, and watch Claude’s answer change.

Lab notebookIncubator logProtocol

InboxCalendarClaude

claude.ai

Claude

New

Search

Projects

Artifacts

Scheduled

Recents

Failed organoid plates

Failed organoid plates

You: Nine of my 24 organoid plates failed this month (plates 3, 4, 10, 11, 12, 13, 16, 20, 21). Help me work out why.

Claude: 

Likely a shared batch or handling step, not random failure

The failures cluster in consecutive runs (3–4, 10–13, 20–21). That points to a shared reagent lot, passage, seeding day or incubator position.

What to do first

Compare matrix and media lots, cell passage, seeding date, operator and incubator shelf for failed versus successful plates.

Reply to Claude…

- ✕No:Finds the likely cause
- ✕No:Rules out the incubator

With no context, Claude can only guess from the plate numbers.

The plate data is made up. Each of the eight answers is a real reply, recorded December 8, 2026, with a word limit. The bars are drawn from the data.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)

Let’s start with a literature review, to see how other scientists are using AI. Giving Claude context about your work will allow it to be more helpful.

1. Open [claude.ai(opens in new tab)](https://claude.ai/) in two browser tabs. You’re going to ask the same question in each tab, but in the second one you’ll give more context. Then you’ll compare the two answers.

In the first tab, paste this prompt and send it:

Search for credible sources that show how people have used AI to transform how they work.

Give me a table: what they did, what evidence there is that it worked, and a link.

Copy prompt

In the second tab, fill in the blanks. Read the example below before you send it:

I'm a [your role] and my work focuses on [your research area]. Search for credible sources that show how people have used AI to transform how they work. I want peer-reviewed studies and reports from serious institutions, not blog posts or marketing.

Give me a table: what they did, what evidence there is that it worked, and a link.

Copy prompt

**How much context is the right amount?**

You might be wondering how much context you need to give the AI. In general, you want to give it the least amount of context it needs to perform the task well. This requires judgment, and you will improve this skill over time.

Here are three ways a scientist might fill in the blanks above.

Comparison: shows the same self-introduction prompt filled in with too little, a balanced amount, and too much context, each with an explanation, teaching how much detail helps Claude judge relevance without biasing its answer.

- Not enough

  “I'm a biologist and my work focuses on cancer.”

  “Cancer” could mean screening, drug discovery or bench research. Claude can’t tell which, so it may not surface the most helpful information.
- Just right

  “I'm a postdoc in an academic lab and my work focuses on why breast tumors stop responding to hormone therapy, using patient-derived organoids and live imaging.”

  This gives the question, the model system and the method. Claude can judge what is relevant, and it can still find something this person wouldn’t have searched for.
- Too much

  “I'm a third-year postdoc in an academic lab and my work focuses on why ER-positive breast tumors stop responding to tamoxifen, using 12 patient-derived organoid lines imaged every 6 hours on a spinning-disk confocal and segmented in CellProfiler, which is slow, so I think deep-learning segmentation is where AI would help most.”

  More information can bias Claude. It gives weight to every detail you include, so the results can get too narrow.

2. Send the second prompt. When both tabs have finished, put them side by side to compare the two answers.



What to look for when you compare

- **Relevance.** How many rows in each table are about work like yours?
- **Surprise.** Does the second table have a row you wouldn’t have searched for yourself?
- **Fit.** If few rows in the second table are about work like yours, add your question, your model system or your method. If every row is something you already expected, take detail out. Then run it again in a new chat.

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)

Claude reads all the **context** you provide before it replies. This includes the entire conversation and anything you attach to the chat. Give it enough to judge what is relevant to your work, and not so much that you bias the answer.

## Go deeper[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)

- [Working memory(opens in new tab)](https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory): Learn what is in Claude's context window, what happens when it fills up, and when it's time to start a new chat.

Was this helpful?
