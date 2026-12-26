Lesson 5 of 66 · Claude on Google CloudSystem prompts



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# System prompts

Lesson 59 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fsystem-prompts)

Embedded media: https://www.youtube-nocookie.com/embed/S0Yccpc-Qv8?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=S0Yccpc-Qv8)

System prompts are a powerful way to customize how Claude responds to user input. Instead of getting generic answers, you can shape Claude's tone, style, and approach to match your specific use case.

![Math Tutor Specialist requirements, listed below, beside a chat window where the AI reply shows three dots.](https://academy.claude.com/assets/media/0118ce8922f623441ea2d64984febb0aa8224932b3f8dafabc41999b06c5e189.png)

## Why System Prompts Matter[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/system-prompts)

Consider building a math tutor chatbot. When a student asks "How do I solve 5x + 2 = 3 for x?", you want Claude to act like a real tutor, not just spit out the answer. A good math tutor should:

- Initially give hints rather than complete solutions
- Patiently walk students through problems step by step
- Show solutions for similar problems as examples

You definitely don't want Claude to:

- Immediately give direct answers
- Tell students to just use a calculator

## How System Prompts Work[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/system-prompts)

![Three benefits of system prompts, which customize Claude's tone and style of response, with the math tutor code shown below.](https://academy.claude.com/assets/media/ad3b9ae04c6d043380c590fe8251279fc6664c44f784fade1efdb2a4b728969f.png)

System prompts provide Claude with guidance on how to respond. You define them as plain strings and pass them into the create function call. The key benefits are:

- System prompts provide Claude guidance on how to respond
- Claude will try to respond in the same way someone in the specified role would respond
- Helps keep Claude on task

Here's the basic structure:

python

```
messages = []
add_user_message(messages, "How do I solve 5x + 2 = 3 for x?")

system_prompt = """
You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
"""

client.messages.create(
    model=model,
    messages=messages,
    max_tokens=1000,
    system=system_prompt
)
```

## Seeing the Difference[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/system-prompts)

Without a system prompt, Claude gives a complete step-by-step solution immediately. This might be helpful, but it doesn't encourage the student to think through the problem themselves.

With the math tutor system prompt, Claude's response changes dramatically. Instead of providing the full solution, Claude asks guiding questions like "What do you think would be a good first step to isolate x? Consider what operation we might need to perform on both sides to start moving terms around."

## Building a Flexible Chat Function[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/system-prompts)

Rather than hard-coding system prompts, you can make your chat function more reusable by accepting system prompts as parameters:

python

```
def chat(messages, system=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
    }
    
    if system:
        params["system"] = system
    
    message = client.messages.create(**params)
    return message.content[0].text
```

This approach handles an important detail: Claude's API doesn't accept `system=None`, so you need to conditionally include the system parameter only when it's provided.

Now you can call your chat function with or without a system prompt:

python

```
messages = []
add_user_message(messages, "How do I solve 5x + 2 = 3 for x?")

# Without system prompt
answer = chat(messages)
print(answer)

# With system prompt
system = """
You are a patient math tutor.
Do not directly answer a student's questions.
Guide them to a solution step by step.
"""
answer = chat(messages, system=system)
print(answer)
```

System prompts are essential for creating AI applications that behave consistently and appropriately for their intended purpose. They transform generic AI responses into specialized, role-appropriate interactions.

Was this helpful?
