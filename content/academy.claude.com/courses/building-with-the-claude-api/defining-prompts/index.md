Lesson 55 of 67 · Building with the Claude APIDefining prompts



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Defining prompts

Lesson 557 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fdefining-prompts)

Embedded media: https://www.youtube-nocookie.com/embed/V-pwpqhw0QU?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=V-pwpqhw0QU)

Prompts in MCP servers let you define pre-built, high-quality instructions that clients can use instead of writing their own prompts from scratch. Think of them as carefully crafted templates that give better results than what users might come up with on their own.

## Why Use Prompts?[](https://academy.claude.com/courses/building-with-the-claude-api/defining-prompts)

Let's say you want Claude to reformat a document into markdown. A user could just type "convert report.pdf to markdown" and it would work fine. But they'd probably get much better results with a thoroughly tested prompt that includes specific instructions about formatting, structure, and output requirements.

![The user's one-line prompt beside a tested prompt that sets a document conversion role, formatting rules and analysis tags.](https://academy.claude.com/assets/media/5f7d69d480faff14b7e21847262c84233efa36327c3e0d6d6d2dcab70bf7bc2e.jpg)

The key insight is that while users can accomplish these tasks on their own, they'll get more consistent and higher-quality results when using prompts that have been carefully developed and tested by the MCP server authors.

## How Prompts Work[](https://academy.claude.com/courses/building-with-the-claude-api/defining-prompts)

Prompts define a set of user and assistant messages that clients can use directly. When a client requests a prompt, your server returns a list of messages that can be sent straight to Claude.

![An MCP server containing a prompt named "format", whose format_document function returns a list of messages, shown below.](https://academy.claude.com/assets/media/84a38d591693bf225b995367ff7fccf144660f56aa6b3b483a81ff337d457490.jpg)

The basic structure looks like this:

- Define prompts using the `@mcp.prompt()` decorator
- Add a name and description for each prompt
- Return a list of messages that form the complete prompt
- These prompts should be high quality, well-tested, and relevant to your MCP server's purpose

## Building a Format Command[](https://academy.claude.com/courses/building-with-the-claude-api/defining-prompts)

Here's how to implement a document formatting prompt. First, you'll need to import the base message types:

python

```
from mcp.server.fastmcp.prompts import base
```

Then define your prompt function:

python

```
@mcp.prompt(
    name="format",
    description="Rewrites the contents of the document in Markdown format."
)
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    prompt = f"""
Your goal is to reformat a document to be written with markdown syntax.

The id of the document you need to reformat is:

{doc_id}


Add in headers, bullet points, tables, etc as necessary. Feel free to add in extra formatting.
Use the 'edit_document' tool to edit the document. After the document has been edited, respond with the final version of the doc. Don't explain your changes.
"""
    
    return [
        base.UserMessage(prompt)
    ]
```

## Testing Your Prompts[](https://academy.claude.com/courses/building-with-the-claude-api/defining-prompts)

You can test prompts using the MCP Inspector. Navigate to the Prompts section, select your prompt, and provide any required parameters. The inspector will show you the generated messages that would be sent to Claude.

![MCP Inspector showing the "format" prompt with doc_id outlook.pdf and the Get Prompt result, one message with role "user".](https://academy.claude.com/assets/media/f46550b4a90f9d9de05b62081605e8a294a2b479f0bacbebd3db58df099230f2.jpg)

This lets you verify that your prompt interpolates variables correctly and produces the expected message structure before using it in a real application.

## Best Practices[](https://academy.claude.com/courses/building-with-the-claude-api/defining-prompts)

When creating prompts for your MCP server:

- Focus on tasks that are central to your server's purpose
- Write detailed, specific instructions rather than vague requests
- Test your prompts thoroughly with different inputs
- Include clear descriptions so users understand what each prompt does
- Consider how the prompt will work with your server's tools and resources

Remember that prompts are meant to provide value that users couldn't easily get on their own - they should represent your expertise in the domain your MCP server covers.

Was this helpful?
