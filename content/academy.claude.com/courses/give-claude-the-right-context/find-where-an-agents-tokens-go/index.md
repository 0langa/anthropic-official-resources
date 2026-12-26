Lesson 9 of 11 · Give Claude the right contextUse tokens efficiently so your AI agent can finish long tasks

# Use tokens efficiently so your AI agent can finish long tasks

Lesson 910 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Ffind-where-an-agents-tokens-go)

Your AI agent sends Claude a new request each time Claude uses a tool. A long task such as finding out why more payments are failing in an online store takes many tool calls. Each request includes every earlier tool call and result, which makes each request bigger than the last. So to make sure that the agent can finish the long task, keep each request smaller than Claude's context window.

Three features can make your agent's requests smaller: tool search, context editing and programmatic tool calling. Which feature should you use first? Each feature cuts something different from what Claude reads: the tool definitions that tell Claude what each tool does, the tool results Claude no longer needs, or the tool results Claude never needed to read.

So start with the feature that matches where your agent's tokens go, then add the others if they fit too.

## Choose the feature that fits your agent[](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

Find the row that describes your agent:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">If your agent</th><th class="border-b border-strong p-sm text-left font-medium">Use</th><th class="border-b border-strong p-sm text-left font-medium">What the feature does</th></tr></thead><tbody><tr><td class="border-b p-sm">Has 10 or more tools, and most aren't needed in every request</td><td class="border-b p-sm"><a aria-describedby="_R_4on6ncphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool" rel="noopener" target="_blank">Tool search<span class="sr-only" hidden="" id="_R_4on6ncphjeq_">(opens in new tab)</span></a></td><td class="border-b p-sm">Keeps tool definitions out of what Claude reads until Claude looks one up</td></tr><tr><td class="border-b p-sm">Runs long tasks full of tool results it no longer needs</td><td class="border-b p-sm"><a aria-describedby="_R_d8n6ncphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://platform.claude.com/docs/en/build-with-claude/context-editing" rel="noopener" target="_blank">Context editing<span class="sr-only" hidden="" id="_R_d8n6ncphjeq_">(opens in new tab)</span></a> (in beta)</td><td class="border-b p-sm">Replaces the oldest tool results with placeholder text once a request passes a token count you choose</td></tr><tr><td class="border-b p-sm">Calls tools many times, and a simple rule could decide which results to keep</td><td class="border-b p-sm"><a aria-describedby="_R_5on6ncphjeq_" class="cds-reset cds-text-link cds-text-link-underline inline cursor-pointer text-primary break-words" data-cds="TextLink" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling" rel="noopener" target="_blank">Programmatic tool calling<span class="sr-only" hidden="" id="_R_5on6ncphjeq_">(opens in new tab)</span></a></td><td class="border-b p-sm">Has Claude write code that calls your tools, so only the code's final result reaches Claude</td></tr></tbody></table>

Here's how each feature helps an AI agent that finds out why more payments are failing in an online store. The store runs on 30 small programs called services, such as one for search and one for payments. The agent has 60 tools, such as tools for GitHub and Slack.

### Tool search[](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

Without tool search, every request carries the definitions of all 60 tools. Most requests need only 2 or 3 of those tools. With tool search, Claude looks up the GitHub tools only when it needs to open an issue about the bug. Only those tools' definitions are added to what Claude reads.

To turn on tool search, add one more tool to your `tools` list: the `tool_search_tool_bm25_20251119` tool that Anthropic provides. Claude uses this tool to look up your other tools. Then add `"defer_loading": True` to the definition of each tool Claude should look up:

python

```
tools = [
    {"type": "tool_search_tool_bm25_20251119", "name": "tool_search_tool_bm25"},
    {
        "name": "create_github_issue",
        "description": "Open an issue in a GitHub repository",
        "input_schema": {
            "type": "object",
            "properties": {"title": {"type": "string"}},
        },
        "defer_loading": True,
    },
]
```

Tool search trades a little speed for fewer tokens, because Claude has to look a tool up before it can use the tool. So don't add `defer_loading` to the tools Claude uses in almost every request. [The tool search docs(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) suggest keeping your 3 to 5 most-used tools loaded this way. Claude reads every tool without `defer_loading` in every request, so you don't need to set it to false.

### Context editing[](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

While investigating, the agent reads log files one at a time. Claude reads one log and decides whether the log explains the failed payments. Then Claude moves on to the next log. Each new request resends the full text of every log Claude has already read. So by the 20th log, each request carries the text of 19 logs that Claude no longer needs.

Context editing clears out old tool results, which in this case are the logs. You pick a token count, or use the default of 100,000. When a request grows past that count, the API replaces the oldest tool results with a short note saying each result was removed. The API leaves the most recent few results as they are.



The API clears results after your agent sends each request, so context editing changes only what Claude reads. Claude can still read which tools it called. Your agent's own list of messages still has every result in full.

### Programmatic tool calling[](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

The payments service might not be the only one failing. To check, Claude makes one tool call per service to find out how often each of the 30 services fails. Without programmatic tool calling, your agent adds each result to the next request like any other tool result. So all 30 results end up in every request after that. With programmatic tool calling, Claude writes a few lines of code that make the 30 calls. The code sorts the results and keeps the top 3. Claude reads only those 3 results.

Claude writes the code before any tool runs. So to decide whether programmatic tool calling fits, ask one question: could you write a rule for the results before seeing them? If yes, programmatic tool calling fits. "Keep the 3 services that fail most" is that kind of rule. If no, programmatic tool calling is a weaker fit because Claude has to read each result to decide what to do next. Reading the logs works this way, since each log tells Claude which log to search next.



Programmatic tool calling works on the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed), and Microsoft Foundry hosted on Anthropic. It isn't available on [Amazon Bedrock(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock), [Claude Models on Google Cloud (Google managed)(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed), or [Microsoft Foundry hosted on Azure(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry).

If your organization has a [zero data retention agreement(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) with Anthropic, that agreement doesn't cover programmatic tool calling, because Anthropic runs Claude's code and stores data from running the code, including the results.

Simulation: pick one of three AI agents, then turn on tool search, context editing (in beta), or programmatic tool calling. See which tokens each feature cuts, and why a feature cuts nothing for some agents.

Each of these AI agents sends Claude a new request each time Claude uses a tool. Pick an agent to see what its requests carry.

AI agent

Finds failing paymentsSearches logsReads a large table

Tokens in each request (example sizes)

1. Tool definitionsTool definitions: the most tokens.
2. Tool results Claude no longer needsTool results Claude no longer needs: many tokens.
3. Tool results Claude never needed to readTool results Claude never needed to read: many tokens.
4. Everything elseEverything else: few tokens.

Blue marks the feature you turned on last and what it cuts. A dashed outline marks the tokens it removed.

Turn on any feature for any agent and see what gets smaller.

Tool searchContext editing (in beta)Programmatic tool calling

Quick check

Your AI agent answers questions about a codebase. It has 70 tools, but Claude uses only 2 or 3 of them for each question. Which feature should you add first?

Tool search  Context editing  Programmatic tool calling

## Use more than one feature[](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

Tool search, context editing and programmatic tool calling work together because each one cuts something different. The payments agent could use all three features. Tool search would keep most of its 60 tool definitions out of what Claude reads. Context editing would clear the logs Claude no longer needs. Programmatic tool calling would pass Claude only the 3 services that fail most.

Quick check

Your AI agent answers 50 customer emails one after another in one long task. For each email, a tool returns 200 past support tickets. Only the 5 newest tickets help Claude answer that email. After Claude answers an email, Claude doesn't need that email's tickets again. Which features should the agent use?

Context editing and programmatic tool calling  Only context editing  Only programmatic tool calling  Tool search

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

- Every tool call adds to each later request, so a long task can outgrow Claude's context window.
- Tool search, context editing and programmatic tool calling each cut something different from what Claude reads.
- When your agent has many tools but uses only a few in each request, use tool search.
- When a long task fills each request with tool results Claude no longer needs, use context editing.
- When you could write a rule for the tool results before seeing them, use programmatic tool calling.
- You can use all three features together.

Was this helpful?
