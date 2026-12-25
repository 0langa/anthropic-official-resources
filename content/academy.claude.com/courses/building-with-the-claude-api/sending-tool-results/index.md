Lesson 25 of 67 · Building with the Claude APISending tool results



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Sending tool results

Lesson 2510 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fsending-tool-results)

Embedded media: https://www.youtube-nocookie.com/embed/t1I\_k3vAeCw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=t1I_k3vAeCw)

After Claude requests a tool call, you need to execute the function and send the results back. This completes the tool use workflow by providing Claude with the information it requested.

## Running the Tool Function[](https://academy.claude.com/courses/building-with-the-claude-api/sending-tool-results)

When Claude responds with a tool use block, you extract the input parameters and call your function. Here's how to access the tool parameters:

python

```
tool_use = next(b for b in response.content if b.type == "tool_use")
tool_use.input
```

Find the block by its type, not its position. Claude doesn't always write text before the tool use block, so a fixed index such as `response.content[1]` can raise an `IndexError`.

`tool_use.input` is a dictionary of the arguments Claude wants to pass to your function. Since your function expects keyword arguments rather than a dictionary, you use Python's unpacking syntax:

python

```
get_current_datetime(**tool_use.input)
```

![Notebook cell running the unpacking call, which returns the time string "14:41:05".](https://academy.claude.com/assets/media/e2516a817e8c2faed5b8b550b6ee5b9ba916b72f3c56bfd3bdd116879ba030f8.png)

## Tool Result Block[](https://academy.claude.com/courses/building-with-the-claude-api/sending-tool-results)

After running the tool function, you need to send the results back to Claude using a tool result block. This block goes inside a user message and tells Claude what happened when you executed the tool.

![Example tool result JSON with type "tool_result", content "12:47:13", is_error False and a matching tool_use_id.](https://academy.claude.com/assets/media/9035ae652bfffca0219c19bc8053048d5e0e805cf4853dc2ee526edf54fe7a28.png)

The tool result block has several important properties:

- **tool\_use\_id** - Must match the id of the ToolUse block that this ToolResult corresponds to
- **content** - Output from running your tool, serialized as a string
- **is\_error** - True if an error occurred

## Handling Multiple Tool Calls[](https://academy.claude.com/courses/building-with-the-claude-api/sending-tool-results)

Claude can request multiple tool calls in a single response. For example, if a user asks "What's 10 + 10 and what's 30 + 30?", Claude might respond with two separate ToolUse blocks.

![Claude sends calculator tool use blocks ab3 for 10 + 10 and po9 for 30 + 30; results return as po9 output 60 then ab3 20.](https://academy.claude.com/assets/media/eec25fde47ed8fa3a64af5f7f3bdf08cd21bf6aa949e1f2d21a3d0bbd549cddd.png)

Each tool call gets a unique ID, and you must match these IDs when sending back results. This ensures Claude knows which result corresponds to which request, even if the results arrive in a different order.

![Claude returns tool uses ab3 for 10 + 10 and po9 for 30 + 30; our server replies po9 output 60, then ab3 output 20.](https://academy.claude.com/assets/media/72993e2545b7638dc6d900cd6c75834fabc7535ec4019a99ba40c37ab196b61e.png)

## Building the Follow-up Request[](https://academy.claude.com/courses/building-with-the-claude-api/sending-tool-results)

Your follow-up request to Claude must include the complete conversation history plus the new tool result. Here's the structure:

python

```
messages.append({
    "role": "user",
    "content": [{
        "type": "tool_result",
        "tool_use_id": tool_use.id,
        "content": "15:04:22",
        "is_error": False
    }]
})
```

The complete message history now contains:

- Original user message
- Assistant message with tool use block
- User message with tool result block

## Making the Final Request[](https://academy.claude.com/courses/building-with-the-claude-api/sending-tool-results)

When sending the follow-up request, you must still include the tool schema even though you're not expecting Claude to make another tool call. Claude needs the schema to understand the tool references in your conversation history.

python

```
client.messages.create(
    model=model,
    max_tokens=1000,
    messages=messages,
    tools=[get_current_datetime_schema]
)
```

![Our server sends Claude the tool schema, the question "Whats the current time?", the tool use and tool result blocks.](https://academy.claude.com/assets/media/38aff0f2b767f4e5800935acc9f9bc07ecda5b5b0865247b27554671184ec071.png)

Claude will then respond with a final message that incorporates the tool results into a natural response for the user. The tool use workflow is now complete - you've successfully enabled Claude to access real-time information through your custom function.

Was this helpful?
