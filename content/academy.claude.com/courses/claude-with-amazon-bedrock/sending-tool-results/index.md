Lesson 26 of 65 · Claude with Amazon BedrockSending tool results



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Sending tool results

Lesson 267 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fsending-tool-results)

Embedded media: https://www.youtube-nocookie.com/embed/\_0EaNMd9Za4?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=_0EaNMd9Za4)

Now we're at the final step of the tool use workflow. After running our tools and getting the results, we need to send everything back to Claude so it can provide a complete response to the user.

![Our server sends Claude "What time is it?", the assistant text and tool use part, then a user message with the tool result.](https://academy.claude.com/assets/media/d86caccabc4e4c6ddc0dcae8462f8d5640bd46fe2d94d587859559942db42b3d.png)

The process is straightforward: take all the tool result parts we generated, package them into a user message, and send the entire conversation history back to Claude along with the original tool schemas.

## Adding the Assistant Message[](https://academy.claude.com/courses/claude-with-amazon-bedrock/sending-tool-results)

First, we need to make sure our conversation history is complete. After Claude's initial response with the tool use request, we need to add that response to our message history using `add_assistant_message()`:

python

```
add_assistant_message(messages, parts)
```

![The assistant message, holding a text part and a toolUse part, highlighted in the history our server sends to Claude.](https://academy.claude.com/assets/media/324a7d4f8396892078a136b4c7f5c825e71bcf103f221e99931f8fd7d08ddae7.png)

This ensures we have the complete conversation flow: user question → assistant tool request → tool results → final assistant response.

## Running Tools and Creating Tool Results[](https://academy.claude.com/courses/claude-with-amazon-bedrock/sending-tool-results)

The `run_tools()` function processes all the tool use requests from Claude's response and creates properly formatted tool result parts. Each tool result includes:

- The tool use ID (matching the original request)
- The actual output from running the tool
- A status indicating success or error

![Notebook code calling run_tool in a try block and putting json.dumps of the output, or the error text, into each toolResult.](https://academy.claude.com/assets/media/c79e6ca88e194c897d6995e4879e758488f3260ff18b52e2351d7ae4861230a6.png)

The function handles both successful tool executions and errors gracefully, wrapping everything in the correct JSON structure that Claude expects.

## Adding Tool Results to the Conversation[](https://academy.claude.com/courses/claude-with-amazon-bedrock/sending-tool-results)

Once we have our tool results, we add them to the conversation using `add_user_message()`:

python

```
add_user_message(messages, run_tools(parts))
```

This creates a user message containing all the tool result parts. The conversation now has the complete back-and-forth needed for Claude to provide a final response.

![The printed messages list has three messages, ending in a user tool result "2025-04-03 12:54:00" with status "success".](https://academy.claude.com/assets/media/77b78dbac304525ac9ecebcb1fe7ee948aa41472fdac1cbbdc88157eff0f5b21.png)

## Final Call to Claude[](https://academy.claude.com/courses/claude-with-amazon-bedrock/sending-tool-results)

The last step is sending everything back to Claude. This requires two important elements:

- The complete message history (user → assistant → user)
- The original tool schemas

python

```
text, parts = chat(messages, tools=[get_current_datetime_schema])
```

Including the tool schemas is crucial. Without them, Claude would be confused about the tool references in the conversation history and wouldn't understand what `get_current_datetime` actually does.

![The messages list ends with the tool result "2025-04-03 12:54:00" and status "success", then the cell calls chat again.](https://academy.claude.com/assets/media/a4ccdcec50f5f5bf96096ad864fd6d031f4e95644825e10973d4896fd14df91f.png)

## Success[](https://academy.claude.com/courses/claude-with-amazon-bedrock/sending-tool-results)

When everything works correctly, Claude receives the tool results and can provide a complete, informed response. In our example, Claude successfully retrieved the current time and formatted it in a natural response: "The current date and time is 2025-04-03, 12:54:00."

This demonstrates that our tool integration is working properly. While Claude knows the current date, it doesn't have access to real-time information like the exact current time - which is exactly what our tool provided.

The complete tool use cycle is now working: Claude requests a tool, we execute it, return the results, and Claude incorporates that information into its final response to the user.

Was this helpful?
