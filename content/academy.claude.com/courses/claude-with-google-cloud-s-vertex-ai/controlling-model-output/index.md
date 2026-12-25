Lesson 8 of 66 · Claude on Google CloudControlling model output



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Controlling model output

Lesson 87 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fcontrolling-model-output)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.6 and later models return an error when a request ends with a prefilled assistant message. On those models, steer Claude with your prompt or a system prompt, and use [structured outputs(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) to get JSON.

Embedded media: https://www.youtube-nocookie.com/embed/pgOedJTCow4?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=pgOedJTCow4)

Beyond crafting better prompts, there are two powerful techniques for controlling Claude's output: prefilled assistant messages and stop sequences. These methods give you precise control over how Claude responds and when it stops generating text.

## Prefilled Assistant Messages[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/controlling-model-output)

Message prefilling lets you provide the beginning of Claude's response, which it will then continue from that starting point. This technique is incredibly useful for steering Claude in a specific direction.

![User message "Is tea or coffee better at breakfast?" goes to Claude, which returns an assistant message of "???".](https://academy.claude.com/assets/media/b47e17ea1c9fa46a70afa394bf22292a79c2515207ee897ed00128d3d7d15fe6.png)

Here's how it works: instead of just sending a user message, you add an assistant message at the end of your message list. Claude sees this assistant message and thinks "I've already started responding to this question, so I should continue from where I left off."

![Claude continues the prefilled text with "it has higher caffeine content which helps with alertness in the morning".](https://academy.claude.com/assets/media/8a4248de3e8305a4bca8937642f8c00488361560278ea032e73166022c29162b.png)

For example, if you ask "Is tea or coffee better at breakfast?" without prefilling, Claude typically gives a balanced response mentioning both options. But if you add an assistant message saying "Coffee is better because", Claude will continue from there and build a case for coffee.

The key thing to understand is that Claude continues from exactly where your prefilled text ends. If you write "Coffee is better because", Claude won't repeat that text - it will pick up right after "because" and complete the thought.

Here's the code structure:

python

```
messages = []
add_user_message(messages, "Is tea or coffee better at breakfast?")
add_assistant_message(messages, "Coffee is better because")
answer = chat(messages)
```

You can steer Claude in any direction using this technique:

- Favor coffee: "Coffee is better because"
- Favor tea: "Tea is better because"
- Take a contrarian stance: "Neither is very good because"

## Stop Sequences[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/controlling-model-output)

Stop sequences force Claude to end its response as soon as it generates a specific string of characters. This is perfect for controlling the length or endpoint of responses.

![Diagram of the user message "Count from 1 to 10" sent to Claude with stop sequences set to "5", and the reply "1, 2, 3, 4,".](https://academy.claude.com/assets/media/10b88f1b5ccafd4b163e3d1173472b868c2b1d1b7b0f809c9484807522fdf454.png)

The concept is straightforward: you provide a list of strings, and when Claude generates any of those strings, it immediately stops and returns whatever it has generated up to that point.

To use stop sequences, let your `chat` function take a list of them:

python

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
        "temperature": temperature
    }
    if system:
        params["system"] = system
    if stop_sequences:
        params["stop_sequences"] = stop_sequences

    message = client.messages.create(**params)
    return message.content[0].text
```

For example, ask Claude to "Count from 1 to 10" with a stop sequence of "5":

python

```
add_user_message(messages, "Count from 1 to 10")
answer = chat(messages, stop_sequences=["5"])
```

This returns: "1, 2, 3, 4, " - stopping right before the "5" is included in the output.

You can be more precise with your stop sequences. If you want to avoid the trailing comma and space, use `stop_sequences=[", 5"]` instead. This will give you a cleaner result: "1, 2, 3, 4".

Stop sequences are particularly useful for:

- Limiting list lengths
- Stopping at specific markers or delimiters
- Creating consistent output formats
- Preventing overly long responses

Both techniques give you fine-grained control over Claude's behavior, allowing you to create more predictable and targeted responses for your applications.

Was this helpful?
