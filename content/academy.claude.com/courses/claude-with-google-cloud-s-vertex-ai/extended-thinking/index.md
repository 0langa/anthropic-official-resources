Lesson 43 of 66 · Claude on Google CloudExtended thinking



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Extended thinking

Lesson 4310 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fextended-thinking)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.7 and later models return an error for `budget_tokens`. On those models, use [adaptive thinking(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/extended-thinking/migration).

Embedded media: https://www.youtube-nocookie.com/embed/EBBk-6fnWvA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=EBBk-6fnWvA)

The notebooks for this course aren't available here.

Extended thinking is Claude's advanced reasoning feature that gives the model time to think through complex problems before generating a response. When enabled, Claude produces a visible thinking process that users can examine to understand how the model approached their query.

![Claude chat about closing JSON delimiters, with callouts labeling "User Query", "Thinking / Reasoning" and "Response".](https://academy.claude.com/assets/media/bcdce97e3d0ddfdf0d34acce1d47fbb6508b9b207cdfcb0a8fc215b1d301cef1.png)

This feature significantly improves Claude's ability to handle complex tasks with greater accuracy, but it comes with important trade-offs. You'll be charged for all tokens generated during the thinking phase, and the additional processing time increases response latency. The key is knowing when the improved intelligence justifies the extra cost and wait time.

## When to Use Extended Thinking[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)

The decision to enable extended thinking should be driven by your prompt evaluations. Here's the recommended approach:

- Write and test your prompt without extended thinking first
- Run evaluations to measure accuracy
- If results aren't meeting your standards after prompt optimization efforts
- Then consider enabling extended thinking as a solution

## How Extended Thinking Changes Responses[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)

Without extended thinking, Claude's response flow is straightforward - you send a user message with a text block and receive an assistant message with a text block in return.

![Claude's reply to "Write a short guide on recursion" begins "Recursion is a powerful programming technique".](https://academy.claude.com/assets/media/699b356c4c4251173b50811123addb4bd75c50f4b474bcf4fa98e6cad46eb538.png)

With extended thinking enabled, the response structure changes significantly. You'll receive an assistant message containing two distinct blocks:

![With thinking, our server sends "Write a short guide on recursion" and Claude returns a thinking block then a text block.](https://academy.claude.com/assets/media/2cee7e788b2e5202fa9336a10501d99309ea1238cce932dfbc1199d17e0cc5ed.png)

- A `thinking` block containing Claude's reasoning process
- A `text` block with the final response

## The Signature System[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)

Each thinking block includes a cryptographic signature that serves an important security purpose. This signature ensures that the thinking text hasn't been modified when you include the message in future conversation turns.

![Assistant message JSON with the highlighted "signature" key in the thinking block, its value a long truncated token.](https://academy.claude.com/assets/media/87a48c18f07e4e44360d5545e511f0cbb52847e0372491f3448666efd8e19108.png)

Claude relies heavily on the thinking content for response generation, so preventing tampering is crucial for maintaining safe and consistent behavior. If you modify the thinking text, the signature validation will fail.

## Redacted Thinking[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)

Sometimes Claude's thinking process gets flagged by internal safety systems. When this happens, you'll receive a redacted thinking block instead of the raw thinking text.

![Assistant message: a highlighted "redacted_thinking" block with encrypted "data", then a "text" block "A Guide to Recursion".](https://academy.claude.com/assets/media/13c20f67d2bd062e106e341bee51a8281674beb8c03beec0da189835345e8105.png)

The redacted content contains the actual thinking text in encrypted form. While you can't read it, you can still include this block in future conversation turns so Claude doesn't lose context from its previous reasoning.

## Implementation[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)

To enable extended thinking in your code, you'll need to modify your chat function with two new parameters:

python

```
def chat(
    messages,
    system=None,
    temperature=1.0,
    stop_sequences=[],
    tools=None,
    tool_choice=None,
    thinking=False,
    thinking_budget=1024
):
```

The thinking budget represents the maximum tokens Claude can use for reasoning. The minimum allowed value is 1024 tokens. Importantly, your `max_tokens` parameter must exceed your thinking budget - if you set a thinking budget of 1024, `max_tokens` must be at least 1025.

In practice, you'll want a much larger buffer. For example, with a thinking budget of 1024 and `max_tokens` of 4000, Claude can use up to 1024 tokens for thinking and up to 2976 tokens for the actual response.

Add the thinking configuration to your API parameters when the feature is enabled:

python

```
if thinking:
    params["max_tokens"] = thinking_budget + 3000
    params["thinking"] = {
        "type": "enabled",
        "budget_tokens": thinking_budget
    }
```

## Testing Redacted Responses[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)

During development, you may want to test how your application handles redacted thinking blocks. To do that, add a sample redacted block to a real response, then check that your code still runs:

python

```
from anthropic.types import RedactedThinkingBlock

messages = []
add_user_message(messages, "Write a one paragraph guide to recursion")

response = chat(messages, thinking=True)
response.content.insert(0, RedactedThinkingBlock(type="redacted_thinking", data="test"))
print(text_from_message(response))
```

The block's `data` is made up, so don't send this response back to Claude.

Was this helpful?
