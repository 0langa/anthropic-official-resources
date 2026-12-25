Lesson 8 of 65 · Claude with Amazon BedrockControlling model output



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Controlling model output

Lesson 810 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fcontrolling-model-output)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.6 and later models return an error when a request ends with a prefilled assistant message. On those models, steer Claude with your prompt or a system prompt, and use [structured outputs(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) to get JSON.

Embedded media: https://www.youtube-nocookie.com/embed/uLRkF7ttcTY?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=uLRkF7ttcTY)

Beyond crafting better prompts, there are two powerful techniques for controlling Claude's output: prefilled assistant messages and stop sequences. These methods give you precise control over how Claude responds and when it stops generating text.

## Prefilled Assistant Messages[](https://academy.claude.com/courses/claude-with-amazon-bedrock/controlling-model-output)

Message prefilling lets you provide the beginning of Claude's response, which strongly influences the direction of its answer. Instead of letting Claude decide how to start its response, you give it a specific opening that steers the conversation.

![User message "Is tea or coffee better at breakfast?" goes to Claude, which returns an assistant message of "???".](https://academy.claude.com/assets/media/d4b65a9763ef5ff6e4b30feda58698076d3752bcc687b4d19bd1a81f514c830b.png)

Here's how it works: you build your normal list of messages with the user's question, but then add an assistant message at the end containing the start of the response you want. When Claude processes this, it sees the assistant message and thinks "I've already started responding to this question, so I should continue from where I left off."

![Claude continues the prefilled text with "it has higher caffeine content which helps with alertness in the morning".](https://academy.claude.com/assets/media/795076b1349f2da45f73e262ea5848c68d5e9911c9429d5580938a5e40eb0c2b.png)

For example, if you ask "Is tea or coffee better at breakfast?" and prefill with "Coffee is better because", Claude will continue from that point and build a response supporting coffee. The key insight is that Claude will pick up exactly where your prefilled text ends - it won't repeat what you've written.

Let's see this in practice:

python

```
messages = []
add_user_message(messages, "Is coffee or tea better for breakfast?")
add_assistant_message(messages, "Coffee is better because")

chat(messages)
```

This returns something like "it has more caffeine." Notice that Claude continues directly from your prefilled text, so you'll need to combine both parts to get the complete response: "Coffee is better because it has more caffeine."

You can steer Claude in any direction by changing your prefilled text:

- `"Tea is better because"` - pushes toward tea
- `"They are the same because"` - creates a neutral response

## Stop Sequences[](https://academy.claude.com/courses/claude-with-amazon-bedrock/controlling-model-output)

Stop sequences force Claude to end its response immediately when it generates specific text. This is useful when you want to truncate output at a particular point or prevent Claude from continuing past a certain marker.

![Diagram of the user message "Count from 1 to 10" sent to Claude with stop sequences set to "5", and the reply "1, 2, 3, 4,".](https://academy.claude.com/assets/media/c0e455bf7313803a54e64c88b33f018d6c005f987c99ac97f6c197929aada99e.png)

The concept is straightforward: you provide a list of strings, and as soon as Claude generates any of those strings, it stops and returns whatever it has generated so far. The stop sequence itself is not included in the response.

To use stop sequences, you need to modify your chat function to accept them as a parameter:

python

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {
            "temperature": temperature,
            "stopSequences": stop_sequences
        },
    }

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)
    return response["output"]["message"]["content"][0]["text"]
```

Here's a practical example:

python

```
messages = []
add_user_message(messages, "Count from 1 to 10")

chat(messages, stop_sequences=["5"])
```

This returns "1, 2, 3, 4," and stops before including the "5". You can specify multiple stop sequences, and Claude will stop at whichever one it encounters first:

python

```
chat(messages, stop_sequences=["5", "3, 4"])
```

Stop sequences are particularly useful for:

- Controlling the length of responses
- Stopping at natural breakpoints in structured output
- Preventing Claude from continuing past specific markers or delimiters

Both techniques give you fine-grained control over Claude's behavior, allowing you to shape responses in ways that simple prompting alone cannot achieve.

Was this helpful?
