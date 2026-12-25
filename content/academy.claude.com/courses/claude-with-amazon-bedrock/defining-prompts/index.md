Lesson 56 of 65 · Claude with Amazon BedrockDefining prompts



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Defining prompts

Lesson 569 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fdefining-prompts)

Embedded media: https://www.youtube-nocookie.com/embed/uz4cSgRHgQ4?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=uz4cSgRHgQ4)

MCP servers can define prompts - pre-written, high-quality instructions that clients can use instead of writing their own prompts from scratch. Think of prompts as carefully crafted templates that give better results than what users might write on their own.

## Why Use Prompts?[](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-prompts)

Let's say you want Claude to reformat a document into markdown. You could just ask "Convert report.pdf to markdown" and it would work fine. But you'd probably get much better results with a thoroughly tested, detailed prompt that covers edge cases and gives specific formatting instructions.

![Side by side: the user's one line prompt versus a long server prompt casting Claude as a document conversion specialist.](https://academy.claude.com/assets/media/8a6e3914051996382d3542374f31a95d2dfb6ebf1787d5dba043a6e296a964ea.png)

The idea is simple: as MCP server developers, we can spend time crafting and testing really good prompts, then make them available to anyone using our server. Users get better results without having to become prompt engineering experts themselves.

## Defining a Prompt[](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-prompts)

Prompts use a similar decorator pattern to tools and resources. Here's the basic structure:

python

```
@mcp.prompt(
    name="format",
    description="Rewrites the contents of the document in Markdown format."
)
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    # Return a list of messages
```

The function returns a list of messages that can be sent directly to Claude. This lets you build complex prompts with multiple user and assistant messages if needed.

## Building the Format Prompt[](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-prompts)

For our document server, we'll create a prompt that reformats documents into markdown. The prompt needs to:

- Take a document ID as input
- Use the read\_doc\_contents tool to get the document
- Reformat it with proper markdown syntax
- Save the changes back to the document

Here's how the implementation looks:

python

```
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    prompt = f"""
Your goal is to reformat a document to be written with markdown syntax.

The id of the document you need to reformat is:

{doc_id}


Add in headers, bullet points, tables, etc as necessary. Feel free to add in structure.
Use the 'edit_document' tool to edit the document. After the document has been edited, respond with the final version of the doc. Don't explain your changes.
"""
    
    return [
        base.UserMessage(prompt)
    ]
```

## Testing the Prompt[](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-prompts)

Once you've defined your prompt, you can test it using the MCP Inspector. Navigate to the Prompts tab, select your prompt, and provide the required parameters.

![MCP Inspector Prompts tab: the "format" prompt with doc_id set to outlook.pdf, and the generated user message.](https://academy.claude.com/assets/media/7d2a3d6ba11961b48edb0000edda0417189a610aa968941dc0e9ccdc0d12ab7e.png)

The inspector will show you the generated messages that would be sent to Claude. You can verify that parameter interpolation works correctly and that your prompt contains all the necessary instructions.

## Key Benefits[](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-prompts)

- **Quality Control** - Server authors can test and refine prompts before users see them
- **Consistency** - Everyone gets the same high-quality prompt instead of improvising
- **Specialization** - Prompts can be tailored to your server's specific domain and capabilities
- **Reusability** - Multiple client applications can use the same well-crafted prompts

Remember to import the base module for message types:

python

```
from mcp.server.fastmcp.prompts import base
```

Prompts are particularly valuable when your MCP server has a specific focus area - like document management, data analysis, or code generation. You can provide users with battle-tested prompts that leverage your server's tools effectively.

Was this helpful?
