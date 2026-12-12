# How context affects Claude's performance and cost

Everything Claude knows about the world was either baked into the model during training, or is part of the current context. Learn where Claude's answers come from, where you might be using more tokens than expected, and how to be intentional about the tradeoff between cost and quality.

20 min

![](https://academy.claude.com/assets/v1/thumbnail.light-hbwc6qac.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-gxfjrbde.png)

Many people use AI chat as an alternative to search. To do this safely, it's important to understand where LLMs get their information. **When an LLM produces incorrect information, it's usually a side-effect of missing, incorrect, or low-quality context.**

If you don't know *why* that happens, it's easy to feel that the model is attempting to deceive you by making up information. But once you understand where a model's knowledge comes from, you can more clearly anticipate where it might make a mistake. You can also see where your tokens are going, and decide when more context is worth paying for.

## Where answers come from[](https://academy.claude.com/tutorials/parametric-memory-and-context)

*It's a warm-up - just take a guess.*

Quick check

When an AI chat model answers your question, where does the answer come from?

It looks it up on the web each time  It memorized it during training  It reads whatever is in the conversation  Some mix, depending on the question

All three happen. The lesson goes through them in that order: knowledge from training, whatever you put into the conversation, and what the model looks up on its own.

## Parametric memory[](https://academy.claude.com/tutorials/parametric-memory-and-context)

**Models sometimes just... know things. That built-in knowledge is called parametric memory, because it's baked into the model's weights, or *parameters*.**

Nobody set out to build an encyclopedia, but the facts that LLMs can recite from memory emerged as a side-effect of learning to predict text.

## Where parametric memory runs out[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Parametric memory is better at some things than others. Below are sentences a model is in the process of writing by predicting the most likely next word. Click to reveal the next couple of words in each sentence, and then decide for yourself whether or not the model produced correct information.

Exercise: across six domains, reveal Claude's hidden reply tokens one at a time and judge whether its completion is correct, teaching how parametric memory predicts likely answers from training.

Token predictionReset

historysciencecinemaprogrammingpolicycreative

Who was the first president of the United States?

ThefirstpresidentoftheUnitedStatesofAmericawasGeorgeWashingtonreveal

0 / 6 judged

## Adding context[](https://academy.claude.com/tutorials/parametric-memory-and-context)

**Take a look at a question Claude can't answer from training alone.**

In this widget, if we tweak our question by providing additional context, the task gets noticeably easier for the model.

Exercise: for three workplace examples, with no context, a pasted fact, and an attached document, the learner predicts whether Claude will answer correctly, then watches the reply stream in with feedback. It teaches how adding context changes what a model can answer.

Predict the replyReset

Without contextContrived contextAuthentic context

What's the guest wifi password at our Lakeside office?

Will the model get this right?

yesnonot sure

0 / 3 predicted



If you've ever attached something to a chat with Claude, you already have some intuition here. The approach of giving the model everything it could possibly need is called **context stuffing**. Context stuffing generally works, but it comes up against some constraints.

## The context window[](https://academy.claude.com/tutorials/parametric-memory-and-context)

**A language model's context has a maximum size. At the time of writing, current flagship Claude models can hold up to a million [tokens(opens in new tab)](https://academy.claude.com/tutorials/tokens-and-embeddings).**

That's about three copies of *Moby-Dick*. So how does anyone ever run out of room?

In the early days of AI chat, hitting the limit meant starting over. You may have reached this limit yourself at some point with a chat interface in 2024 or 2025. And yet when it happens, you *know* you've written way less than a novel or three - most of us just aren't that chatty. So where did your million tokens go? Let's explore.

## Filling the window[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Drive a normal chat interaction and watch your context window fill. To keep this example digestible, we'll imagine a model with a much smaller context window of only 1,000 tokens.

Simulation: the learner sends scripted chat turns about a gardening question into a small context window, watching a token bar fill with system prompt, messages, and tool results until the last reply can't fit, showing how overhead crowds out typed content.

A 1,000-token context windowReset

system prompt + preloaded context345 tokens

345/1,000 tokens

655 free

- system345

I want to grow tomatoes in my backyard. Any tips for a beginner?



Where did the tokens go?

The question you typed was 28 tokens. The system prompt that came before it was 345, and the search result Claude pulled in was 184. In a real product the numbers are bigger, but the proportions are similar, meaning most of what you pay for in a long conversation is context you didn't write.

## Compaction[](https://academy.claude.com/tutorials/parametric-memory-and-context)

**When the context window nears its limit, the app asks Claude to summarize the whole conversation so far, and then that summary replaces the context that was there before.**

Compaction allows you to continue your conversation instead of starting a new one. Here's how it works:

1. **First, the app notices.** Instead of sending a request that might overload the context window, the app withholds your next turn and initiates compaction.
2. **Next, Claude summarizes.** The conversation so far is passed to Claude with a prompt like "attached is a conversation between a human and a model. Please produce a summary of everything that has happened so far."
3. **Finally, the conversation continues from that summary.** The summary replaces the conversation history, and then your withheld query from step 1 is passed to Claude for a response.

## Try it: compaction[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Simulation: a full context window blocks Claude's reply until pressing Compact replaces the prior conversation with one short summary, freeing space so the reply completes. It shows how compaction extends a conversation past its limit, though summarizing can lose details.

The same window, fullReset

system prompt + preloaded context345 tokens

I want to grow tomatoes in my backyard. Any tips for a beginner?

28 tokens

Tomatoes are a great first crop. Start with transplants rather than seeds, give them 6–8 hours of direct sun, and water at the base. Where are you located?

55 tokens

When's the best time to plant tomato seeds in zone 7b?

18 tokens

tool call12 tokens

web\_search("best time plant tomato seeds zone 7b")

tool result184 tokens

[1] almanac.com: Zone 7b, start seeds indoors 6–8 weeks before last frost. [2] ncsu.edu/extension: Piedmont NC last frost ≈ Apr 10–15. [3] burpee.com: Zone 7 tomato calendar, indoor sow Feb 15.

For zone 7b, start seeds indoors mid-February to early March, about 6–8 weeks before your last frost (around April 15). Harden them off for a week, then transplant outdoors late April.

62 tokens

What about pests? And how often should I water?

22 tokens

For pests, watch for hornworms (handpick them) and aphids (spray with water). Water deeply 1–2 inches per week, in the morning, at the base. Mulch helps retain moisture and prevent disease splash. Stake or cage your plants early. Want me to put together a planting calendar for your zone?

134 tokens

Yes, a calendar would be great.

12 tokens

872/1,000 tokensfull

128 free

- system345
- you80
- Claude251
- tool call12
- tool result184

Compact

Claude's calendar reply needs about 140 tokens, but only 128 remain. The context window is full.



How well does compaction work?

Early compaction implementations were noticeably lossy - you could sometimes tell that guidance given before the summary hadn't survived it. Compaction prompts and models have both improved since, but it is still a summary, and can still occasionally result in lost details.

## Written memory[](https://academy.claude.com/tutorials/parametric-memory-and-context)

**Memory is how a hard-limited window can *feel* infinite: Claude writes a note in one conversation, and the notes are added back in at the start of the next.**

Think of memory as Claude writing things down, *Memento* style, and reading them back later: Claude wakes up fully refreshed after a nap and can look around at the memory files it previously wrote for itself. We'll call this **written memory**, so it doesn't get mixed up with parametric memory.

Compaction is how Claude can continue a single conversation beyond the context limit. **Written memory is how Claude keeps important details in context across multiple conversations.**

Read the sketch left to right. On Tuesday you state a preference and Claude visibly writes it down. Then, on Thursday, in a fresh conversation, Claude hasn't been told the preference again. But the memory note is quietly inserted into context before your first message. This process enables Claude to remember your preferences over time based on the direct feedback you share.

Diagram: A static side-by-side sketch shows a stated preference saved as a memory note in one conversation, then automatically loaded into a fresh conversation's context before the next message, so Claude applies it unprompted.

Written memory

Conversation 1 · Tuesday

Keep updates to my team short and bulleted, please.

Done. That sounds like a standing preference, so I'm writing it down.



saved to memorymemory file *"Prefers short, bulleted team updates."*

nap

Conversation 2 · Thursday

memory fileloaded with memory in context

"Prefers short, bulleted team updates."

Email this week's update to my team.

Sent - short and bulleted, the way you like it.

The memory makes it into future conversations, even in a brand new session without Tuesday's full context.

Different Claude products implement memory differently. Claude Code reads [CLAUDE.md files(opens in new tab)](https://code.claude.com/docs/en/memory) throughout a codebase, whereas [claude.ai keeps memory in its settings(opens in new tab)](https://support.claude.com/en/articles/11817273-using-claude-s-chat-search-and-memory-to-build-on-previous-context). But even if the location is different, the process is the same: Claude writes important information down, and then a later instance of Claude reads it back at the start of the next conversation.

## A week of memory[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Five days with the same assistant. Notice what it writes down, and compare that to what it looks up fresh.

Walkthrough: step through five weekdays of sessions with the same assistant, viewing each day's chat alongside its memory file, with new lines marked and unchanged days flagged. It teaches that written memory selectively keeps durable facts while leaving changeable details to be looked up fresh.

A week of memoryReset

Mon1 line

Tue2 lines

Wed2 lines

Thu3 lines

Fri3 lines

Mon · Session

I'm coordinating the November leadership summit - about 250 people, working back from a Nov 12 date. Help me get organized?

Happy to. I'll remember the summit is your main project right now, so you won't have to re-explain it tomorrow.

memory file · end of Mon

# Memory

- Coordinating the November leadership summit (~250 attendees, working back from Nov 12)+ new

1 / 5 days seen

Next day: Tue

1 session = 1 day here for simplicity. In practice, sessions and days aren't 1:1.



What's worth remembering?

Your project, your preferences, and your working relationships made the cut, but more ephemeral and granular details like the RSVP count and the catering quote did not. Claude can and should look those things up next time they come up, rather than writing them down and hoping they haven't changed.

## Prepended context[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Zooming out, a whole lot is added to the context before Claude sees your first token. The widget below shows what prepended context might be added to a conversation with Claude. The exact contents vary from product to product.

Explorer: steps through five blocks of context prepended before a learner's first message to Claude, each showing its author, purpose, and an excerpt, then totals their token count in a summary.

Before your first messageReset

~19k tok

### System Prompt

~9,000 tokens

written by Anthropic (the app's developers)

Instructions that define Claude's role, tone, and guardrails inside the app.

```
You are Claude. Your goal is to help the user accomplish work tasks. You have access to the user's connected tools, memory, and skills. When the user asks you to take an action, prefer using a tool over describing what you would do …
```

1 / 5

BackNext

An illustrative mock-up of what Claude sees before your first message arrives. Contents and token counts in this diagram are representative, but not byte-accurate to the current state of any specific Claude product.



Context is re-sent every turn.

Every message you send will re-submit the entire conversation so far, including the prepended context not visible in your chat window. That's why a short question late in a long conversation may cost more than the same question in a fresh one, and why starting a new chat can be the cheapest and fastest way to get an answer.



Bonus reading System prompts

Anthropic publishes the system prompts for its Claude apps and updates them as models change. Reading one is a great way to see how much of a product's behavior is written into the prompt rather than trained into the model.

**[Read the published system prompts →(opens in new tab)](https://platform.claude.com/docs/en/release-notes/system-prompts)**

## Agentic context[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Now that you know how important context is in augmenting Claude's capabilities, it's important to understand **agentic context**: when Claude decides to get more context before answering. You saw this happen in the earlier example about tomato plants, where Claude used a search tool rather than answering from parametric memory or the context it already had.

In the following widget, imagine you're Claude. The sidebar displays some info that was quietly inserted into context before the user's message. For each prompt, decide whether to answer from what you already know, or reach outside yourself for more context.

Exercise: role-play Claude, deciding for four user prompts whether to answer directly or call a tool listed in the session's loaded context, then check each choice against what Claude actually did. Teaches agentic context: Claude decides each turn whether to rely on its own knowledge or fetch more, limited to tools actually loaded.

You are the modelReset

1 of 4 · 0 / 0 right

Tools

- `web_search`Search the web and return result snippets.
- `calendar_list_events`List events on the user's calendar.
- `messages_read`Read recent messages from a team channel.

User prompt

What's on my calendar tomorrow?

What do you do?

Answer directlyCall a tool

Claude makes this same decision on every turn, and how readily it reaches for more context depends partly on the effort setting. At higher effort, Claude is more likely to search, read, and check before answering, which usually means a better answer and a bigger context window. At lower effort, Claude is more likely to answer directly. [Learn how to choose an effort level in Claude(opens in new tab)](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat) or [in Claude Code(opens in new tab)](https://academy.claude.com/tutorials/choosing-the-right-effort-level-in-claude-code).

## Tracing context[](https://academy.claude.com/tutorials/parametric-memory-and-context)

Take this example reply from Claude. Each highlighted section was influenced by some of the prepended context. Click a section and identify where you think it came from.

Exercise: tag six highlighted phrases in a sample reply with the prepended context source that likely shaped each one, then reveal grading and explanations. Teaches how hidden context shapes a reply in non-obvious ways.

Tracing contextReset

The six highlighted phrases in this reply came from a prepended source. Click each phrase and identify the most likely source.

Claude · replying to: “When's the venue walkthrough for the summit? And can you let the team know I'll be joining remotely?”

Short version: the venue walkthrough is **Thursday at 2:00 pm** (Pacific), and Dana has already accepted.

I can email the team to say you'll be joining remotely - I'd copy Dana, since she gets your Friday recaps, unless you'd rather choose the recipients yourself. Want me to go ahead?

Tip: click a dotted phrase to open the source picker. You can change your answer by clicking the phrase again.

0 of 6 tagged

Reveal answers

## What you can do now[](https://academy.claude.com/tutorials/parametric-memory-and-context)

- You can name the difference between what's **in the weights** (parametric memory) and what's **in the window** (context).
- You know the window has a ceiling, and that you're not the only author filling it.
- You know that every turn re-sends the whole window, and you can be intentional about when to start a new session.
- You understand that compaction is a summarization technique that can make the window feel infinite, but may drop details.
- You can explain how written memory survives between sessions.
- You can look at a Claude reply and make some guesses about how the prepended context may have shaped it.

*Next: [choose an effort level in Claude(opens in new tab)](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat) · [in Claude Code(opens in new tab)](https://academy.claude.com/tutorials/choosing-the-right-effort-level-in-claude-code)*

*Learn more: [How AI works(opens in new tab)](https://academy.claude.com/collections/how-ai-works) · [AI capabilities and limitations(opens in new tab)](https://academy.claude.com/courses/ai-capabilities-and-limitations)*

Was this helpful?

## Up next

- [![](https://academy.claude.com/assets/v1/thumbnail.light-o6cqv60g.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-dzby7rgv.png)

  Tokens: why some inputs cost more than others

  ·Tutorial·15 min

  ·Tutorial](https://academy.claude.com/tutorials/tokens-and-embeddings)[Start Tokens: why some inputs cost more than others](https://academy.claude.com/tutorials/tokens-and-embeddings)
