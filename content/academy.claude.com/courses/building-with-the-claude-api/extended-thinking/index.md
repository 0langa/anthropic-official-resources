Lesson 39 of 67 · Building with the Claude APIExtended thinking



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Extended thinking

Lesson 3910 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fextended-thinking)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.7 and later models return an error for `budget_tokens`. On those models, use [adaptive thinking(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/extended-thinking/migration).

Extended thinking is not compatible with some other features, notably message prefilling, and it restricts how you can use temperature. See the [full list of restrictions(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration).

Embedded media: https://www.youtube-nocookie.com/embed/EBBk-6fnWvA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=EBBk-6fnWvA)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `001_thinking.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

In the notebook's last cell, type a prompt between the empty quotes. Then follow this lesson's Implementation section to turn on extended thinking.

Extended thinking is Claude's advanced reasoning feature that gives the model time to work through complex problems before generating a final response. Think of it as Claude's "scratch paper" - you can see the reasoning process that leads to the answer, which helps with transparency and often results in better quality responses.

## How Extended Thinking Works[](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)

When extended thinking is enabled, Claude's response changes from a simple text block to a structured response containing two parts:

![Our server sends "Write a short guide on recursion" and Claude's assistant message has a thinking block then a text block.](https://academy.claude.com/assets/media/60d09f38b5026991011add92839f1a4c9b0d63f9f915469028e6113a6bc9e50c.jpg)

With thinking enabled, you get both the reasoning process and the final answer:

![Assistant message JSON: a thinking block with a highlighted signature token, then a text block "A Guide to Recursion".](https://academy.claude.com/assets/media/a9c2236d86a958a619a6f9a637c7d3a09dad17867bac860f15be695d74286f07.jpg)

The key benefits include:

- Better reasoning capabilities for complex tasks
- Increased accuracy on difficult problems
- Transparency into Claude's thought process

However, there are important trade-offs:

- Higher costs (you pay for thinking tokens)
- Increased latency (thinking takes time)
- More complex response handling in your code

## When to Use Extended Thinking[](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)

The decision is straightforward: use your prompt evaluations. Run your prompts without thinking first, and if the accuracy isn't meeting your requirements after you've already optimized your prompt, then consider enabling extended thinking. It's a tool for when standard prompting isn't quite getting you there.

## Response Structure and Security[](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)

Extended thinking responses include a special signature system for security:

![Assistant message JSON: a thinking block with a highlighted signature token, then a text block "A Guide to Recursion".](https://academy.claude.com/assets/media/a9c2236d86a958a619a6f9a637c7d3a09dad17867bac860f15be695d74286f07.jpg)

The signature is a cryptographic token that ensures you haven't modified the thinking text. This prevents developers from tampering with Claude's reasoning process, which could potentially lead the model in unsafe directions.

## Redacted Thinking[](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)

Sometimes you'll receive a redacted thinking block instead of readable reasoning text.

This happens when Claude's thinking process gets flagged by internal safety systems. The redacted content contains the actual thinking in encrypted form, allowing you to pass the complete message back to Claude in future conversations without losing context.

## Implementation[](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)

To enable extended thinking in your code, you need to add two parameters to your chat function:

python

```
def chat(
    messages,
    system=None,
    temperature=1.0,
    stop_sequences=[],
    tools=None,
    thinking=False,
    thinking_budget=1024
):
```

The thinking budget — `budget_tokens` in the request — sets the maximum tokens Claude can use for reasoning. The minimum `budget_tokens` value is 1024, and your `max_tokens` parameter must be greater than `budget_tokens`.

Add the `thinking` parameter to your API request — an object with `type` set to `"enabled"` and a `budget_tokens` value — and raise `max_tokens` so it's greater than `budget_tokens`:

python

```
if thinking:
    params["max_tokens"] = thinking_budget + 1000
    params["thinking"] = {
        "type": "enabled",
        "budget_tokens": thinking_budget
    }
```

Then call your chat function with thinking enabled:

python

```
chat(messages, thinking=True)
```

## Testing Redacted Responses[](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)

For testing purposes, you can force Claude to return a redacted thinking block by sending a special trigger string. This helps ensure your application handles redacted responses gracefully without crashing.

Extended thinking is a powerful feature when you need Claude to tackle complex reasoning tasks, but use it judiciously given the cost and latency implications. Start with standard prompting, optimize thoroughly, then add thinking when you need that extra reasoning capability.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 001\_thinking.ipynb, the notebook for this lesson, and a completed version.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
