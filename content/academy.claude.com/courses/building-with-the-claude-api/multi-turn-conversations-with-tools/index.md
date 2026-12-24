Lesson 26 of 67 · Building with the Claude APIMulti-turn conversations with tools



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Multi-turn conversations with tools

Lesson 2610 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fmulti-turn-conversations-with-tools)

Embedded media: https://www.youtube-nocookie.com/embed/rnEPe8VKvgg?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=rnEPe8VKvgg)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `001_tools_007.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

When building applications with multiple tools, you need to handle scenarios where Claude might need to call several tools in sequence to answer a single user question. For example, if a user asks "What day is 103 days from today?", Claude needs to first get the current date, then add 103 days to it.

![Four messages between our server and Claude, with the full message history omitted for clarity, described below.](https://academy.claude.com/assets/media/b0e37c02f440c757e74cac66bc67b4bfffd1926e5b471b3840753714d7ee7c5c.png)

This creates a multi-turn conversation pattern where Claude makes multiple tool requests before providing a final answer. Your application needs to handle this automatically.

## The Multi-Turn Tool Pattern[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

Here's what happens behind the scenes when Claude needs multiple tools:

1. User asks: "What day is 103 days from today?"
2. Claude responds with a tool use block requesting `get_current_datetime`
3. Your server calls the function and returns the result
4. Claude realizes it needs more information and requests `add_duration_to_datetime`
5. Your server calls that function and returns the result
6. Claude now has enough information to provide the final answer

![Diagram of the steps above as five messages between your server and Claude, using ToolUse and ToolResult blocks.](https://academy.claude.com/assets/media/1af13eec2b4e2fa09cd63b9b1ab3c8efb4728b9c2581a26eb81fc924d9c2badd.png)

## Building a Conversation Loop[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

To handle this pattern, you need a conversation loop that continues until Claude stops requesting tools:

python

```
def run_conversation(messages):
    while True:
        response = chat(messages)

        add_assistant_message(messages, response)

        # Pseudo code
        if response isn't asking for a tool:
            break

        tool_result_blocks = run_tools(response)
        add_user_message(messages, tool_result_blocks)
        
    return messages
```

![The loop in the code above: if Claude isn't asking for a tool we have the final answer, otherwise run the tool and repeat.](https://academy.claude.com/assets/media/f34e1f4fc8abec6af3ca66152b6ac22212d7fbc4c5602ce84c69f75f86c959e4.png)

## Refactoring Helper Functions[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

Before implementing the conversation loop, you need to update your helper functions to handle multiple message blocks properly.

### Updating Message Handlers[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

Your `add_user_message` and `add_assistant_message` functions currently assume you're always working with plain text. Update them to handle full message objects:

python

```
from anthropic.types import Message

def add_user_message(messages, message):
    user_message = {
        "role": "user",
        "content": message.content if isinstance(message, Message) else message
    }
    messages.append(user_message)

def add_assistant_message(messages, message):
    assistant_message = {
        "role": "assistant",
        "content": message.content if isinstance(message, Message) else message
    }
    messages.append(assistant_message)
```

This allows you to pass in either a string, a list of blocks, or a complete message object.

### Updating the Chat Function[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

Modify your chat function to accept a list of tools and return the full message instead of just text:

python

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[], tools=None):
    params = {
        "model": model,
        "max_tokens": 1000,
        "messages": messages,
        "temperature": temperature,
        "stop_sequences": stop_sequences,
    }
    
    if tools:
        params["tools"] = tools
        
    if system:
        params["system"] = system
        
    message = client.messages.create(**params)
    return message
```

### Extracting Text from Messages[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

Since you're now returning full message objects, create a helper to extract text when needed:

python

```
def text_from_message(message):
    return "\n".join(
        [block.text for block in message.content if block.type == "text"]
    )
```

This function finds all text blocks in a message and joins them together, which is useful when you need to display the final response to users.

## Key Improvements[](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)

These refactoring steps prepare your code for robust tool handling:

- **Flexible message handling** - Your helper functions can now work with different message formats
- **Tool support in chat** - The chat function can receive and pass through tool schemas
- **Full message returns** - You get complete message objects instead of just text, preserving all blocks
- **Text extraction utility** - Easy way to get readable text from complex messages

With these foundations in place, you're ready to implement the conversation loop that handles multiple tool calls automatically, creating a seamless experience where Claude can use as many tools as needed to answer user questions.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 001\_tools\_007.ipynb, the completed notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
