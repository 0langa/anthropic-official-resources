Lesson 4 of 66 · Claude on Google CloudMulti-turn conversations



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Multi-turn conversations

Lesson 47 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fmulti-turn-conversations)

Embedded media: https://www.youtube-nocookie.com/embed/1Aq4Q0HBoDQ?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=1Aq4Q0HBoDQ)

When working with the Anthropic API and Claude, there's a crucial concept you need to understand: **Claude doesn't store any of your conversation history**. Each request you make is completely independent, with no memory of previous exchanges.

![Chat window: a user asks "What's quantum computing? Answer in one sentence." then "Write another sentence", each answered.](https://academy.claude.com/assets/media/9c1dc4368828d62049ad0a2e94dbea0391952f9d4da7558e6c7679b8ad588dd0.png)

This means if you want to have a multi-turn conversation where Claude remembers context from earlier messages, you need to handle the conversation state yourself.

## The Problem with Stateless Conversations[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)

Let's say you ask Claude "What is quantum computing?" and get a good response. Then you follow up with "Write another sentence" - Claude has no idea what you're referring to. It will write a sentence about something completely random because it has no memory of the quantum computing discussion.

![The Anthropic API and Claude do not store any messages, so to have a "conversation" you need the two things listed below.](https://academy.claude.com/assets/media/299a47c5bc9dcb0ccb20b610b6721258dfc93a496c339edba7059d05902c1724.png)

## How Multi-Turn Conversations Work[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)

To maintain conversation context, you need to do two things:

- Manually maintain a list of all messages in your code
- Send the complete message history with every request

![A user message goes to Claude, whose assistant reply starting "Quantum computing is a method" joins the message list.](https://academy.claude.com/assets/media/f3234489c46416119591e65b8035ca594afc90e22a07bea9b95ae8f799472485.png)

Here's the flow that actually works:

1. Send your initial user message to Claude
2. Take Claude's response and add it to your message list as an assistant message
3. Add your follow-up question as another user message
4. Send the entire conversation history to Claude

![Messages in request: the user question, Claude's assistant reply and the follow-up user message all go to Claude at once.](https://academy.claude.com/assets/media/54d53af2c82f05b8dbdc5ba81ac55ee66452d42e40c45fa70fbfa076d20f1b5b.png)

## Building Helper Functions[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)

To make conversation management easier, you can create three helper functions:

python

```
def add_user_message(messages, text):
    user_message = {"role": "user", "content": text}
    messages.append(user_message)

def add_assistant_message(messages, text):
    assistant_message = {"role": "assistant", "content": text}
    messages.append(assistant_message)

def chat(messages):
    message = client.messages.create(
        model=model,
        max_tokens=1000,
        messages=messages,
    )
    return message.content[0].text
```

## Putting It All Together[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)

Here's how you use these functions to maintain a conversation:

python

```
# Start with an empty message list
messages = []

# Add the initial user question
add_user_message(messages, "Define quantum computing in one sentence")

# Get Claude's response
answer = chat(messages)

# Add Claude's response to the conversation history
add_assistant_message(messages, answer)

# Add a follow-up question
add_user_message(messages, "Write another sentence")

# Get the follow-up response with full context
final_answer = chat(messages)
```

Now Claude will understand that "Write another sentence" refers to expanding on the quantum computing definition, because you've provided the complete conversation context.

## Key Takeaways[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)

Remember that every API call to Claude is independent. If you want conversational context, you must:

- Store all messages locally in your application
- Send the complete message history with each request
- Properly format messages with "user" and "assistant" roles

These helper functions will be essential throughout your work with Claude, making it much easier to build applications that feel like natural conversations rather than isolated question-and-answer exchanges.

Was this helpful?
