Lesson 6 of 65 · Claude with Amazon BedrockTemperature



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Temperature

Lesson 65 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Ftemperature)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.7 and later models return an error for any temperature other than the default of 1.0. On those models, guide the output with [your prompt(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices).

Embedded media: https://www.youtube-nocookie.com/embed/Zk0MMYSayOo?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Zk0MMYSayOo)

Temperature is a powerful parameter that controls how creative or deterministic Claude's responses will be. Understanding how to use it effectively can dramatically improve your AI applications.

## How Claude Generates Text[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

Before diving into temperature, it's helpful to understand Claude's text generation process. When you send Claude a prompt like "What do you think?", it goes through three phases:

- **Tokenization:** Breaking your input into smaller chunks
- **Prediction:** Calculating probabilities for possible next tokens
- **Sampling:** Selecting a token based on those probabilities

![Diagram of next token probabilities: "about" 0.3, "would" 0.2, "of", "is" and "when" 0.1 each, "makes" and "we" 0.05 each.](https://academy.claude.com/assets/media/b83b845133d34175d2fa01b5bb5329ef596bb96b65c82bd5415a8bdf29f71d22.png)

In the diagram above, you can see how Claude might assign different probabilities to potential next tokens. The word "about" has a 30% chance, "would" has 20%, and so on. This process repeats for each token until the response is complete.

![The token list turned into a bar chart: "about" 30%, "would" 20%, "of", "is" and "when" 10% each, "makes" and "we" 5%.](https://academy.claude.com/assets/media/fd8b6aa732eb08b6b96b37f58cdfa4f457ad26b60606200f75490e64edee5bb5.png)

## What Temperature Does[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

Temperature is a decimal value between 0 and 1 that directly influences these token selection probabilities. Think of it as a creativity dial:

- **Low temperature (near 0):** Makes the highest probability token much more likely to be selected
- **High temperature (near 1):** Distributes probability more evenly across all possible tokens

![At low temperature "about" is 100% and the rest 0%; at high temperature the seven tokens get 23, 18, 15, 12, 12, 11 and 9%.](https://academy.claude.com/assets/media/006332a5c3d92fa135d7a4910b5d622c9fc9793ab61f751103494a6f474e6b7d.png)

At temperature 0, Claude becomes deterministic - it will always pick the most probable token. At temperature 1, lower-probability tokens have a much better chance of being selected, leading to more creative and varied outputs.

## Temperature Ranges and Use Cases[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

Different tasks call for different temperature settings:

![The three temperature ranges and their use cases, listed below, over an arrow from less creative to more creative.](https://academy.claude.com/assets/media/939a7ade13434b2fa7c8d519d428465b1803736f5ef6432020a4a241aa14360d.png)

### Low Temperature (0.0 - 0.3)[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

- Factual responses
- Coding assistance
- Data extraction
- Content moderation

### Medium Temperature (0.4 - 0.7)[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

- Summarization
- Educational content
- Problem-solving
- Creative writing with constraints

### High Temperature (0.8 - 1.0)[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

- Brainstorming
- Creative writing
- Marketing content
- Joke generation

## Setting Temperature in Code[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

By default, Claude's temperature is set to 1.0, which means maximum creativity. You can override this by adding temperature to your inference configuration:

python

```
def chat(messages, system=None, temperature=1.0):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {"temperature": temperature}
    }
    
    if system:
        params["system"] = [{"text": system}]
    
    response = client.converse(**params)
    return response["output"]["message"]["content"][0]["text"]
```

## Temperature in Practice[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

Here's a practical example using movie idea generation. With temperature set to the default (1.0), you might get creative responses like:

*"A reclusive origami master discovers her intricate paper creations come to life at night, leading her on a magical journey to save their miniature world from a mysterious shadow creature threatening to unfold their existence."*

But when you set temperature to 0.0 for the same prompt, you'll consistently get more predictable responses:

*"A time-traveling archaeologist must prevent ancient artifacts from being stolen by a tech billionaire who's using them to build a doomsday device that harnesses their forgotten power."*

Running the low-temperature version multiple times will produce very similar responses, often with repeated themes like "time-traveling historian" or "time-traveling archaeologist."

## Key Takeaways[](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)

Temperature gives you direct control over Claude's creativity level. Use lower temperatures when you need consistent, factual responses, and higher temperatures when you want creative, varied outputs. The default temperature of 1.0 maximizes creativity, so consider lowering it for tasks requiring precision and consistency.

Was this helpful?
