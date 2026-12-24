Lesson 3 of 67 · Building with the Claude APIMaking a request



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Making a request

Lesson 315 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fmaking-a-request)



This course uses Claude Haiku 4.5 and the `anthropic` package below version 1. Copy the install command and model from the code blocks on this page. Claude Sonnet 4 is retired, so requests to it fail. Installing `anthropic` without `<1` gets a newer version, which breaks the code in "Temperature" and many later lessons.

Embedded media: https://www.youtube-nocookie.com/embed/BOQejBZ6NnQ?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=BOQejBZ6NnQ)

Making your first request to the Anthropic API is straightforward once you understand the basic setup and structure. This guide walks through the essential steps to get Claude responding to your prompts using Python.

## Setting Up Your Environment[](https://academy.claude.com/courses/building-with-the-claude-api/making-a-request)

Before making any API calls, you need to install the required packages and configure your API key securely.

First, install the necessary dependencies in your Jupyter notebook:

bash

```
%pip install "anthropic<1" python-dotenv
```

Next, create a `.env` file in the same directory as your notebook to store your API key securely:

bash

```
ANTHROPIC_API_KEY="your-api-key-here"
```

This approach keeps your API key out of your code and prevents accidentally committing it to version control. Always add `.env` to your `.gitignore` file.

Load the environment variables and create your API client:

python

```
from dotenv import load_dotenv
load_dotenv()

from anthropic import Anthropic

client = Anthropic()
model = "claude-haiku-4-5"
```

Keep this model and package version for the whole course. Newer ones reject settings that later lessons teach, such as `temperature` and prefilled assistant messages.

## The Create Function[](https://academy.claude.com/courses/building-with-the-claude-api/making-a-request)

The core of making API requests is the `client.messages.create()` function. This function requires three key parameters:

![The client.messages.create call with callouts labeling its three parameters, model, max_tokens and messages, listed below.](https://academy.claude.com/assets/media/55f119c1083eb138edab083661b27282ea566c2ba8f0631589b49da134ab941e.png)

- **model** - The name of the Claude model you want to use
- **max\_tokens** - A safety limit on response length (not a target)
- **messages** - The conversation history you're sending to Claude

The `max_tokens` parameter acts as a safety mechanism. If you set it to 1000, Claude will stop generating after 1000 tokens even if it has more to say. Claude doesn't try to reach this limit - it just writes what it thinks is appropriate and stops if it hits the maximum.

## Understanding Messages[](https://academy.claude.com/courses/building-with-the-claude-api/making-a-request)

Messages represent the conversation between you and Claude, similar to a chat application. There are two types of messages:

![Chat window where the user message asks "What is quantum computing?" and the assistant message is the AI reply defining it.](https://academy.claude.com/assets/media/2c405eb7735d611b01e3a8883390c6d64f8d0cc48cd3c00f078278e34a8e46fc.png)

- **User messages** - Content you want to send to Claude (written by humans)
- **Assistant messages** - Responses that Claude has generated

Each message is a dictionary with a `role` (either "user" or "assistant") and `content` (the actual text).

## Making Your First Request[](https://academy.claude.com/courses/building-with-the-claude-api/making-a-request)

Here's a complete example of making a request to Claude:

python

```
message = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": "What is quantum computing? Answer in one sentence"
        }
    ]
)
```

When you run this code, Claude will process your request and return a response object containing the generated text along with metadata about the request.

## Extracting the Response[](https://academy.claude.com/courses/building-with-the-claude-api/making-a-request)

The response object contains a lot of information, but you usually just want the generated text. Access it using:

python

```
message.content[0].text
```

This gives you clean, readable output like: "Quantum computing is a type of computation that leverages quantum mechanics principles like superposition and entanglement to process information using quantum bits (qubits), potentially solving certain complex problems exponentially faster than classical computers."

With these basics in place, you can start experimenting with different prompts and building more complex interactions with Claude.

Was this helpful?
