Lesson 27 of 67 · Building with the Claude APIImplementing multiple turns



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Implementing multiple turns

Lesson 2715 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fimplementing-multiple-turns)

Embedded media: https://www.youtube-nocookie.com/embed/58xHla-usHY?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=58xHla-usHY)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `001_tools_008.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

Building a conversation system with tools requires implementing a loop that keeps calling Claude until it stops requesting tool usage. When Claude no longer asks for tools, that signals it has a final response ready for the user.

## Detecting Tool Requests[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

The key to knowing whether Claude wants to use a tool lies in the `stop_reason` field of the response message. When Claude decides it needs to call a tool, this field gets set to `"tool_use"`. This gives us a clean way to check if we need to continue the conversation loop:

python

```
if response.stop_reason != "tool_use":
    break  # Claude is done, no more tools needed
```

## The Conversation Loop[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

The main conversation function follows a simple pattern:

python

```
def run_conversation(messages):
    while True:
        response = chat(messages, tools=[get_current_datetime_schema])
        add_assistant_message(messages, response)
        print(text_from_message(response))
        
        if response.stop_reason != "tool_use":
            break
            
        tool_results = run_tools(response)
        add_user_message(messages, tool_results)
    
    return messages
```

This loop continues until Claude provides a final answer without requesting any tools.

## Handling Multiple Tool Calls[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

Claude can request multiple tools in a single response. The message content contains a list of blocks, and we need to process each tool use block separately:

![message.content holds a TextBlock and ToolUseBlocks for "10 + 10" and "30 + 30", each run and returned as a ToolResultBlock.](https://academy.claude.com/assets/media/619afcdd851e4c8d20f60d0ba548caa95d90e39ee978922512df9ee2edc3942c.png)

The `run_tools` function handles this by filtering for tool use blocks and processing each one:

python

```
def run_tools(message):
    tool_requests = [
        block for block in message.content if block.type == "tool_use"
    ]
    tool_result_blocks = []
    
    for tool_request in tool_requests:
        # Process each tool request...
```

## Tool Result Blocks[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

Each tool use block must be answered with a corresponding tool result block. The connection between them is maintained through matching IDs:

![Notebook cell where run_tools calls get_current_datetime when the tool name matches, then builds a tool result block.](https://academy.claude.com/assets/media/20a806103af124ab925305059a2c5c803b4c6c95af29b2c5019418f5257267db.png)

The tool result block structure includes:

python

```
tool_result_block = {
    "type": "tool_result",
    "tool_use_id": tool_request.id,
    "content": json.dumps(tool_output),
    "is_error": False
}
```

## Error Handling[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

Robust tool execution requires handling potential errors. When a tool fails, we still need to provide a result block to Claude:

python

```
import json

def run_tools(message):
    tool_requests = [
        block for block in message.content if block.type == "tool_use"
    ]
    tool_result_blocks = []

    for tool_request in tool_requests:
        try:
            tool_output = run_tool(tool_request.name, tool_request.input)
            tool_result_block = {
                "type": "tool_result",
                "tool_use_id": tool_request.id,
                "content": json.dumps(tool_output),
                "is_error": False
            }
        except Exception as e:
            tool_result_block = {
                "type": "tool_result",
                "tool_use_id": tool_request.id,
                "content": f"Error: {e}",
                "is_error": True
            }

        tool_result_blocks.append(tool_result_block)

    return tool_result_blocks
```

## Scalable Tool Routing[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

To support multiple tools, create a routing function that maps tool names to their implementations:

python

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "another_tool":
        return another_tool(**tool_input)
    # Add more tools as needed
```

This approach makes it easy to add new tools without modifying the core conversation logic.

## Complete Workflow[](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)

The complete multi-turn conversation works like this:

- Send user message to Claude with available tools
- Claude responds with text and/or tool requests
- Execute all requested tools and create result blocks
- Send tool results back as a user message
- Repeat until Claude provides a final answer

This creates a seamless experience where Claude can use multiple tools across several turns to fully answer complex user requests. The conversation history maintains the complete context, allowing Claude to build upon previous tool results to provide comprehensive responses.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 001\_tools\_008.ipynb, the completed notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
