Lesson 28 of 40 · AI Fluency for Scientists (beta)Give Claude an outcome, not instructions

# Give Claude an outcome, not instructions

Lesson 283 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-fluency-for-scientists%2Fgive-claude-an-outcome)

When you give Claude steps, it does the job the way you would. When you give it the outcome you want, it can choose a method that you might not have thought of.

Here is a real case. A university lab had to choose which genes to test in a screen for primary cilia, the antenna-like structures on cells. One focused screen can cost upwards of $20,000, so labs test only a limited list of genes. The usual method is to go through the literature and add candidates to a spreadsheet one at a time. The lab tried giving Claude the target instead, and asking what should be studied.

In this exercise you will give Claude the same problem both ways and compare the results.

## Try it in Claude[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-an-outcome)

1. **Start a new chat** and give Claude the steps. Before you send your first message, turn memory off for this chat only, if it’s on. [See how in the Help Center(opens in new tab)](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context). This is the usual method, written as instructions.

The steps:

Search for recent review papers on primary cilia formation in human cells. List the genes they mention. Rank the genes by how many papers mention them. Give me the top 15 in a table, with a one-line reason and a citation for each.

Copy prompt

2. **Start a second new chat**, so that Claude can’t see the first list. Before you send your first message, turn memory off for this chat only, if it’s on. [See how in the Help Center(opens in new tab)](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context). This time give it the outcome, and say what success looks like.

The outcome:

I'm planning a focused genetic screen to learn what controls primary cilia formation in human cells. The screen is expensive, so I can only test 15 genes. It will be a success if the genes turn out to matter and at least some of them are new to the field.

Choose the 15 genes however you think best. Give me a table with a one-line reason for each, and tell me how you went about it.

Copy prompt

3. Compare the two lists. How many genes are on both? What did Claude consider the second time that the steps left no room for? Which list would you spend $20,000 on?

Neither way is always better. Give steps when the method matters, such as a protocol that must be the same every time. Give the outcome when you can say what success looks like and you are open to a better method.

The lab’s own setup went further than a chat: Claude worked from a map of how molecules relate to each other. When Anthropic wrote it up, the lab was still testing whether Claude’s picks beat the spreadsheet. You can [read the story(opens in new tab)](https://www.anthropic.com/research/accelerating-scientific-research). The lab is featured through Anthropic’s AI for Science program, which gives researchers free API credits.

## Key takeaway[](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-an-outcome)

Steps get you your own method, done faster. An outcome, with a clear picture of success, leaves room for a better one.

Was this helpful?
