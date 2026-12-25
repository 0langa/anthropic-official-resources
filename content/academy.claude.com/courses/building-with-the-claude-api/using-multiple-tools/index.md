Lesson 28 of 67 · Building with the Claude APIUsing multiple tools



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Using multiple tools

Lesson 287 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fusing-multiple-tools)

Embedded media: https://www.youtube-nocookie.com/embed/vTExj1kCI5g?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=vTExj1kCI5g)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `001_tools_009.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

Adding multiple tools to your Claude implementation becomes straightforward once you have the core tool-handling infrastructure in place. This tutorial shows how to integrate additional tools by following a simple pattern.

![The three tools we need: get the current date time, add duration to date time and set a reminder, described below.](https://academy.claude.com/assets/media/a717f46eec75a1fd38b52f641b998d3b0877e98425f802cf5a5e8b0926b2e604.png)

## The Tools We're Adding[](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)

We need three main capabilities for our reminder system:

- **Get current date time** - Claude needs to know the current date and time
- **Add duration to date time** - Claude isn't perfect with date time addition
- **Set a reminder** - Need a way to set a reminder

The good news is that most of the implementation work is already done. The `add_duration_to_datetime` function and `set_reminder` function are provided, along with their corresponding schemas.

## Adding Tools to the Conversation[](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)

First, update the `run_conversation` function to include the new tool schemas in the tools list:

python

```
response = chat(messages, tools=[
    get_current_datetime_schema,
    add_duration_to_datetime_schema,
    set_reminder_schema
])
```

This tells Claude about all three available tools it can use during the conversation.

## Updating the Tool Router[](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)

Next, modify the `run_tool` function to handle the new tool calls. Add elif cases for each new tool:

python

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "add_duration_to_datetime":
        return add_duration_to_datetime(**tool_input)
    elif tool_name == "set_reminder":
        return set_reminder(**tool_input)
```

The pattern is simple: check the tool name, call the corresponding function with the provided input, and return the result.

## Testing Multiple Tool Usage[](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)

To test the system, try a request that requires multiple tools: "Set a reminder for my doctors appointment. Its 177 days after Jan 1st, 2050."

This request forces Claude to:

1. Calculate the date (using `add_duration_to_datetime`)
2. Set the reminder (using `set_reminder`)

![Notebook output in which set_reminder prints "Setting the following reminder for 2050-06-27T00:00:00: Doctor's appointment".](https://academy.claude.com/assets/media/d1666c8c7d26379c7ef52c5df390315ad9f3d22d441faad4789dc191c9cc6305.png)

Claude handles this by first explaining what it needs to do, then making the appropriate tool calls in sequence. The conversation shows Claude calculating June 27, 2050 as the target date, then setting the reminder for that date.

## Understanding the Message Flow[](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)

When you examine the conversation history, you'll see the complete message structure:

- User message with the request
- Assistant message containing both text and tool use blocks
- Tool result messages
- Follow-up assistant messages

![Each assistant message pairs a TextBlock with a ToolUseBlock, and a tool result is "Monday, June 27, 2050 12:00:00 AM".](https://academy.claude.com/assets/media/8c76beac25f0c6a8dbe4d9a2aa9506676c93ce77e4fcc880f92c0c280f803abd.png)

This demonstrates how Claude can include multiple blocks in a single message - combining explanatory text with tool usage requests.

## The Simple Pattern for Adding Tools[](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)

Once you have the core tool infrastructure, adding new tools follows this pattern:

1. Create the tool function implementation
2. Define the tool schema
3. Add the schema to the tools list in `run_conversation`
4. Add a case for the tool in `run_tool`

This modular approach makes it easy to expand your AI assistant's capabilities without restructuring existing code. Each new tool integrates seamlessly with the existing conversation flow and tool-handling logic.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 001\_tools\_009.ipynb, the completed notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
