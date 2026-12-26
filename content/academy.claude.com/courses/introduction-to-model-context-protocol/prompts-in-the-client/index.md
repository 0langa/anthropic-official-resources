Lesson 9 of 10 · Introduction to Model Context ProtocolPrompts in the client



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Prompts in the client

Lesson 97 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fintroduction-to-model-context-protocol%2Fprompts-in-the-client)

Embedded media: https://www.youtube-nocookie.com/embed/xGGOoDNMVwo?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=xGGOoDNMVwo)

The final step in building our MCP client is implementing prompt functionality. This allows us to list all available prompts from the server and retrieve specific prompts with variables filled in.

## Implementing List Prompts[](https://academy.claude.com/courses/introduction-to-model-context-protocol/prompts-in-the-client)

The `list_prompts` method is straightforward. It calls the session's list prompts function and returns the prompts:

python

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

## Getting Individual Prompts[](https://academy.claude.com/courses/introduction-to-model-context-protocol/prompts-in-the-client)

The `get_prompt` method is more interesting because it handles variable interpolation. When you request a prompt, you provide arguments that get passed to the prompt function as keyword arguments:

python

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

For example, if your server has a `format_document` prompt that expects a `doc_id` parameter, the arguments dictionary would contain `{"doc_id": "plan.md"}`. This value gets interpolated into the prompt template.

## Testing Prompts in Action[](https://academy.claude.com/courses/introduction-to-model-context-protocol/prompts-in-the-client)

Once implemented, you can test prompts through the CLI. When you type a slash (`/`), available prompts appear as commands. Highlight a prompt like "format" with the arrow keys, then press the space bar, not Enter, to list the documents. Enter crashes the app until you pick one, so highlight a document first and then press Enter.

![The CLI after typing "/format plan.md", showing a dropdown of available documents — deposition.md, report.pdf, financials.docx, outlook.pdf, plan.md, and spec.txt — with plan.md highlighted](https://academy.claude.com/assets/media/d4db71aadca319d6c81483b5010f88bd1ad0508b6985ef6e59829c1e77af7ec0.png)

After selecting a document, the system sends the complete prompt to Claude. The AI receives both the formatting instructions and the document ID, then uses available tools to fetch and process the content.

## How Prompts Work[](https://academy.claude.com/courses/introduction-to-model-context-protocol/prompts-in-the-client)

![Slide explaining prompts: they define a set of user and assistant messages clients can use and should be high quality, well-tested, and relevant to the MCP's purpose — alongside an MCP server code snippet defining a "format" prompt with the @mcp.prompt decorator](https://academy.claude.com/assets/media/746dff951e80556b72b3de46baca7a2ebc4171e5921b610ccc0bea3343f653c3.png)

Prompts define a set of user and assistant messages that clients can use. They should be high-quality, well-tested, and relevant to your MCP server's purpose. The workflow is:

- Write and evaluate a prompt relevant to your server's functionality
- Define the prompt in your MCP server using the `@mcp.prompt` decorator
- Clients can request the prompt at any time
- Arguments provided by the client become keyword arguments in your prompt function
- The function returns formatted messages ready for the AI model

This system creates reusable, parameterized prompts that maintain consistency while allowing customization through variables. It's particularly useful for complex workflows where you want to ensure the AI receives properly structured instructions every time.

Was this helpful?
