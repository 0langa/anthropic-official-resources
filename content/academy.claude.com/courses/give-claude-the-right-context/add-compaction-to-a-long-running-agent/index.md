Lesson 10 of 11 · Give Claude the right contextUse server-side compaction to keep your AI agent working on long tasks

# Use server-side compaction to keep your AI agent working on long tasks

Lesson 1010 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fadd-compaction-to-a-long-running-agent)

Writing a research report can take your AI agent hundreds of tool calls. Each tool call and its result add to the agent's conversation, which has to fit in Claude's context window. So the agent needs a way to make its conversation shorter as it goes.

**Server-side compaction replaces the older messages with a summary that Claude writes.** The summary is much shorter than those messages, so the agent can keep working.

With server-side compaction, you check the size of the conversation after each response. When the conversation gets close to the context window, you ask Claude for a summary and put the summary in place of the old messages.



Server-side compaction is in beta, and [not every model supports it(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand).

## Check whether the conversation is getting too big[](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent)

After each response, add up `input_tokens` and `output_tokens` from the response's `usage` field. The next request repeats the last request and adds Claude's reply, so that total is roughly how big the next request will be.

When the total passes a limit you choose, ask for a summary. Set the limit well below the context window, because Claude has to read the whole conversation to summarize it.



If you use prompt caching, `input_tokens` leaves out the cached tokens. So also add `cache_read_input_tokens` and `cache_creation_input_tokens` to the total.

If you use context editing, `input_tokens` leaves out the tool results that the API cleared. But Claude still has to read those results to write the summary. So also add `cleared_input_tokens` to the total. You can find `cleared_input_tokens` in the response, under `context_management.applied_edits`.

Simulation: set a token limit for when to ask for a summary, then send tool results and watch an AI agent's requests grow. See why your limit needs to be well below the context window.

Your AI agent has already sent five requests. The last solid column is the total from the last response: input\_tokens plus output\_tokens. The dotted column is the next request.

Next request

Context window 1,000,000

Your limit

Each column is one request. In this example, each reply from Claude adds 1,000 tokens.Request for the summary

The total so far is 628,000 tokens, under your limit.

Your limit850,000

Next tool result150,000

Send the tool resultStart over

Quick check

Your AI agent writes a long research report and uses server-side compaction. You plan to ask for a summary only once the API returns an error saying the conversation is too big. What goes wrong?

The request for the summary is also too big  Claude summarizes only the messages that fit  Nothing goes wrong

## Get Claude to summarize the conversation[](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent)

To ask for a summary, send one extra request with the `compaction` setting. Give it the whole conversation and the same system prompt and tools as your other requests, so Claude knows what the agent is working on. Also add the beta header `compact-2026-09-04`, which turns on this beta feature.

python

```
summary = client.beta.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    betas=["compact-2026-09-04"],
    system=system,  # the same system prompt
    tools=tools,  # the same tools
    messages=history,  # the whole conversation
    compaction={"type": "summarize"},
)
```



Before you ask for the summary, check Claude's last response. If that response asked for a tool, add the tool's result to the conversation first. Otherwise, the API rejects the request for the summary.

The API answers this request with one `compaction` block instead of a normal reply. The block contains the summary in plain text.

A summary doesn't always come back. So check `stop_reason` before you use the block:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">If <code class="cds-inline-code">stop_reason</code> is</th><th class="border-b border-strong p-sm text-left font-medium">Do this</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">"compaction"</code></td><td class="border-b p-sm">Use the block.</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">"max_tokens"</code></td><td class="border-b p-sm">The summary was cut off. Send the summary request again with a larger <code class="cds-inline-code">max_tokens</code>.</td></tr><tr><td class="border-b p-sm">Anything else</td><td class="border-b p-sm">Leave the conversation as it is, and ask again after the next response.</td></tr></tbody></table>

If the same reason comes back again, [the docs list what to do for each one(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand).

## Continue the conversation from the summary[](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent)

Once the summary comes back, replace everything in `history` with two messages: an assistant message that contains the compaction block, then the next message for Claude.

python

```
history = [
    {"role": "assistant", "content": summary.content},  # the block, as it came
    {"role": "user", "content": "Keep going with the task."},
]
```

![Before the swap, history holds a list of user and assistant messages. After the swap, history holds an assistant message with the compaction block, which holds the summary, then the next user message.](https://academy.claude.com/assets/media/8f0343ff1da68cf162de913fa4459a7fc83d7f4858fcd8475fae07942a8a51e1.png)

Send the compaction block back exactly as it came. The block includes a signature, so the API rejects a block you changed. Send the beta header on every later request too, because each of those requests carries the block.

**Once the summary replaces the old messages, Claude knows only what the summary says about them.** If the summary leaves out a detail, Claude can't get it back. The summary is plain text, so images and documents in the old messages don't carry over. If a later request needs a PDF from before the summary, send that PDF again.

Quick check

Your AI agent is writing a research report. Early in the task, one of its requests included a PDF of survey results. After compaction, the agent needs Claude to read a chart in that PDF. What should the agent's next request do?

Include the PDF again  Nothing extra, because Claude can still read the PDF  Ask Claude to read the messages from before the summary

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent)

- Server-side compaction swaps your AI agent's older messages for a short summary, so the agent can keep working on a long task.
- Ask for the summary while there's still room in the context window, because Claude has to read the whole conversation to write it.
- Claude knows only what the summary says, so resend anything from the old messages that the agent still needs, such as a PDF.

Was this helpful?
