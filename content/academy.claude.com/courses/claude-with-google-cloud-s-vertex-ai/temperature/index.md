Lesson 6 of 66 · Claude on Google CloudTemperature



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Temperature

Lesson 67 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Ftemperature)



This lesson works with Claude Haiku 4.5 and with the `anthropic` package below version 1, both set up in "Making a request". Claude 4.7 and later models return an error for any temperature other than the default of 1.0, and later versions of the package have no `temperature` argument. On those models, guide the output with [your prompt(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices). The [effort parameter(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/effort) is a different control, for how much work Claude puts into a response.

Embedded media: https://www.youtube-nocookie.com/embed/Q2uawX-dnoE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Q2uawX-dnoE)

Temperature is a powerful parameter that controls how predictable or creative Claude's responses will be. Understanding how to use it effectively can dramatically improve your AI applications.

## How Claude Generates Text[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

Before diving into temperature, it's helpful to understand Claude's text generation process. When you send Claude a prompt like "What do you think?", it goes through three main steps:

- **Tokenization** - Breaking your input into smaller chunks
- **Prediction** - Calculating probabilities for possible next words
- **Sampling** - Choosing a token based on those probabilities

![Diagram of next token probabilities: "about" 0.3, "would" 0.2, "of", "is" and "when" 0.1 each, "makes" and "we" 0.05 each.](https://academy.claude.com/assets/media/d88e34ddc8dede2219a3b48dd70c0246d1d57f9421edbf5508b3ec17ca5596be.png)

In this example, Claude might assign a 30% probability to "about", 20% to "would", 10% to "of", and so on. The model then selects one token and repeats this process to build complete responses.

![The token list turned into a bar chart: "about" 30%, "would" 20%, "of", "is" and "when" 10% each, "makes" and "we" 5%.](https://academy.claude.com/assets/media/066db96fb6fbe8c816070295886b62a7f4bfbcec4823836371de30b427e32f8d.png)

## What Temperature Does[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

Temperature is a decimal value between 0 and 1 that directly influences these selection probabilities. It's like adjusting the "creativity dial" on Claude's responses.

![At low temperature "about" is 100% and the rest 0%; at high temperature the seven tokens get 23, 18, 15, 12, 12, 11 and 9%.](https://academy.claude.com/assets/media/1345e847362297d980051e8fa1a09f75074f81aa372169ed04e5e6bbd1aa2c07.png)

At low temperatures (near 0), Claude becomes very deterministic - it almost always picks the highest probability token. At high temperatures (near 1), Claude distributes probability more evenly across options, leading to more varied and creative outputs.

## Temperature Ranges and Use Cases[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

Different tasks call for different temperature settings:

![Low, medium and high temperature ranges and their uses, listed below, with an arrow from "Less creative" to "More creative".](https://academy.claude.com/assets/media/a7a05b01e4202fe72e12d28d91354ffae30d7343e648ef450cb8015e0418a8c9.png)

### Low Temperature (0.0 - 0.3)[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

- Factual responses
- Coding assistance
- Data extraction
- Content moderation

### Medium Temperature (0.4 - 0.7)[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

- Summarization
- Educational content
- Problem-solving
- Creative writing with constraints

### High Temperature (0.8 - 1.0)[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

- Brainstorming
- Creative writing
- Marketing content
- Joke generation

## Implementing Temperature in Code[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

Adding temperature support to your chat function is straightforward. Here's how to modify your existing function:

python

```
def chat(messages, system=None, temperature=1.0):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
        "temperature": temperature
    }
    
    if system:
        params["system"] = system
    
    message = client.messages.create(**params)
    return message.content[0].text
```

The key changes are adding `temperature=1.0` as a parameter and including `"temperature": temperature` in the params dictionary.

## Testing Temperature Effects[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

To see temperature in action, try generating movie ideas with different settings:

python

```
# Low temperature - more predictable
answer = chat(messages, temperature=0.0)

# High temperature - more creative  
answer = chat(messages, temperature=1.0)
```

With temperature=0.0, you might consistently get responses like "A time-traveling archaeologist must prevent ancient artifacts from being stolen." With temperature=1.0, you'll see much more variety in the creative concepts generated.

## Key Takeaways[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)

Remember that temperature doesn't guarantee different outputs - it just changes the probability of getting them. Even at high temperatures, Claude might occasionally produce similar responses. The key is matching your temperature setting to your task:

- Use low temperatures when you need consistent, factual responses
- Use high temperatures when you want creativity and variety
- Experiment with different values to find what works best for your specific use case

Temperature is one of the most practical parameters for fine-tuning Claude's behavior, making it an essential tool in your AI development toolkit.

Was this helpful?
