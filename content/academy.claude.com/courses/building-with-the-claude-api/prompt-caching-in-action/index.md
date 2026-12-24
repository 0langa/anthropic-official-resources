Lesson 45 of 67 · Building with the Claude APIPrompt caching in action



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Prompt caching in action

Lesson 457 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fprompt-caching-in-action)

Embedded media: https://www.youtube-nocookie.com/embed/TXePgw\_s9Qw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=TXePgw_s9Qw)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `003_caching.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

To test caching, fill in the two TODOs in the notebook's `chat` function with this lesson's code. Then run `chat(messages, tools=tools, system=code_prompt)`. You need the system prompt because the tools alone are under the 4,096-token minimum for caching on Claude Haiku 4.5.

Prompt caching is a powerful optimization feature that makes your API requests both faster and cheaper when you're repeatedly sending the same content to Claude. Let's explore how to implement it effectively in your applications.

## How Prompt Caching Works[](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)

When you enable prompt caching, the first request writes content to a cache with a 5-minute default lifetime, and each time the cached content is used, that window refreshes at no extra cost. If you need a longer window, you can opt into a 1-hour cache duration for an additional cost. Follow-up requests read from this cache instead of processing the same content again. This is particularly valuable when you're sending:

- Large system prompts (like a 6K token coding assistant prompt)
- Complex tool schemas (like detailed definitions for several tools)
- Repeated message content

The key insight is that caching only helps if you're repeatedly sending identical content - but in many applications, this happens extremely frequently.

## Setting Up Tool Schema Caching[](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)

To cache your tool schemas, you need to add a cache control field to the last tool in your list. Here's the proper way to do it without modifying your original tool definitions:

python

```
if tools:
    tools_clone = tools.copy()
    last_tool = tools_clone[-1].copy()
    last_tool["cache_control"] = {"type": "ephemeral"}
    tools_clone[-1] = last_tool
    params["tools"] = tools_clone
```

This approach creates copies of both the tools list and the last tool schema before adding the cache control field. While you could directly modify `tools[-1]["cache_control"]`, the copying approach prevents issues if you later reorder your tools.

## System Prompt Caching[](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)

For system prompts, you need to structure them as a text block with cache control:

python

```
if system:
    params["system"] = [
        {
            "type": "text",
            "text": system,
            "cache_control": {"type": "ephemeral"}
        }
    ]
```

This converts your system prompt from a simple string into a structured format that supports caching.

## Understanding Cache Behavior[](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)

When you run requests with caching enabled, you'll see different usage patterns in the response:

- **First request:** `cache_creation_input_tokens` shows how many tokens were written - Claude writes to cache
- **Follow-up requests:** `cache_read_input_tokens` shows the same number of tokens read back - Claude reads from cache
- **Changed content:** New cache creation tokens appear

The cache is extremely sensitive - changing even a single character in your tools or system prompt invalidates the entire cache for that component.

## Cache Ordering and Breakpoints[](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)

You can set multiple cache breakpoints in a single request. The order matters:

1. Tools (if provided)
2. System prompt (if provided)
3. Messages

If you change your system prompt but keep the same tools, you'll see a partial cache read (for tools) and a cache write (for the new system prompt). You only get that partial read when the tools alone reach the minimum length, because a cache breakpoint whose content up to that point is under the minimum doesn't write anything. This granular caching means you only pay for processing the parts that actually changed.

## Practical Considerations[](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)

Prompt caching is most effective when you have:

- Consistent tool schemas across requests
- Stable system prompts
- Applications that make multiple requests with similar context

Remember that the default cache lasts 5 minutes (refreshed on each use), with a 1-hour option available at additional cost, so it's designed for applications with relatively frequent API usage rather than long-term storage.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 003\_caching.ipynb, the notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
