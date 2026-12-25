Lesson 55 of 65 · Claude with Amazon BedrockAccessing resources



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Accessing resources

Lesson 559 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Faccessing-resources)

Embedded media: https://www.youtube-nocookie.com/embed/Xm3ipTtm6KI?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Xm3ipTtm6KI)

Resources in MCP allow your server to expose data that can be directly included in prompts, rather than requiring tool calls to access information. This creates a more efficient way to provide context to AI models like Claude.

![To fill the autocomplete, the MCP client reads docs://documents from the MCP server and returns doc names to our code.](https://academy.claude.com/assets/media/f2baa6225bba4675d0624954dbe38fc669f17916147b137fb01c305f825c0e83.png)

## Understanding the Resource Flow[](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-resources)

When a user types something like "What's in the @..." in your application, the system needs to fetch a list of available resources for autocomplete. The MCP client sends a ReadResourceRequest to the server, which responds with a list of document names that can be referenced.

## Implementing Resource Reading[](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-resources)

The core functionality happens in the `read_resource` method of your MCP client. This method takes a URI parameter that identifies which resource to fetch from the server.

First, add the necessary imports to handle JSON parsing and URL validation:

python

```
import json
from pydantic import AnyUrl
```

The main implementation makes a request to the MCP server and processes the response:

python

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]
```

## Handling Different Content Types[](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-resources)

Resources can return different types of content, so you need to check the MIME type to handle the response appropriately:

python

```
if isinstance(resource, types.TextResourceContents):
    if resource.mimeType == "application/json":
        return json.loads(resource.text)
    
return resource.text
```

This approach ensures that JSON resources are properly parsed, while plain text resources are returned as-is.

## Testing the Implementation[](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-resources)

Once implemented, you can test the resource functionality by running your CLI application. When you type "@" followed by a resource name, the system will:

- Show available resources in an autocomplete list
- Allow you to select a resource using arrow keys and space
- Include the resource content directly in the prompt sent to Claude

This means Claude receives the document content immediately without needing to make additional tool calls, making the interaction much more efficient.

## Key Benefits[](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-resources)

Resources provide several advantages over tools for accessing static information:

- Content is included directly in prompts, reducing latency
- No additional API calls needed during conversation
- Better user experience with autocomplete functionality
- Cleaner separation between static data and dynamic operations

Resources work best for relatively static information that you want to make easily accessible to AI models, such as documentation, reports, or reference materials.

Was this helpful?
