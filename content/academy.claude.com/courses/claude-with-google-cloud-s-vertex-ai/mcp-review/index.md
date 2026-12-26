Lesson 59 of 66 · Claude on Google CloudMCP review



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# MCP review

Lesson 592 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fmcp-review)

Embedded media: https://www.youtube-nocookie.com/embed/X2YPBRDk2KE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=X2YPBRDk2KE)

Now that we've built our MCP server, let's review the three core primitives and understand when to use each one. The key insight is understanding who controls each primitive and what purpose they serve in your application.

![Tools, resources and prompts compared: Claude controls tools, our app controls resources, the user controls prompts.](https://academy.claude.com/assets/media/bc7ee5fac91b20fa74fcc27bb9255bc41c9fb9c50a15ae60e3bfccc7a1cfad3e.png)

## Tools: Model-Controlled[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)

Tools are controlled entirely by Claude. The AI model decides when to call these functions, and the results are used directly by Claude to accomplish tasks.

Use tools when you want to give Claude additional capabilities. For example, if you ask Claude to calculate the square root of 3 using JavaScript, Claude will automatically decide to use a JavaScript execution tool to provide an accurate answer.

## Resources: App-Controlled[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)

Resources are controlled by your application code. Your app decides when to fetch resource data and how to use it, typically for UI purposes or to add context to conversations.

Use resources when you need to get data into your app. Common examples include:

- Populating autocomplete options in your UI
- Adding context to messages before sending them to Claude
- Displaying lists of available documents or files

In our project, we used resources to fetch autocomplete suggestions and to augment prompts with additional context.

## Prompts: User-Controlled[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)

Prompts are triggered by user actions. Users decide when to run these predefined workflows through UI interactions like button clicks, menu selections, or slash commands.

Use prompts for workflows that users should be able to trigger on demand. These are perfect for:

- Predefined conversation starters
- Common task templates
- Specialized workflows optimized for specific use cases

## Real-World Examples[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)

You can see all three primitives in action on Claude's official interface. The conversation starter buttons below the chat input are examples of prompts - user-controlled workflows that begin predefined interactions.

![Claude chat input with "Career chat" and "Connect apps" starter buttons and an open menu including "Add from Google Drive".](https://academy.claude.com/assets/media/f4ab47cd26e0b181d30b237a6234281478a91b2fa1748c0e653965bcdd80db79.png)

The "Add from Google Drive" option demonstrates resources in action. When you click this button, the application fetches a list of your documents and displays them in the UI. This is app-controlled behavior that serves the interface.

When you ask Claude to perform calculations or execute code, you're seeing tools at work. Claude automatically decides to use available tools like JavaScript execution to provide accurate results.

![The three MCP server primitives compared: Claude controls tools, our app controls resources and the user controls prompts.](https://academy.claude.com/assets/media/776ea69dbffaa14beef39f1eb2d94c67da5c13766343ae92bbe1d4ab636103fe.png)

## Choosing the Right Primitive[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)

Here's a quick decision guide:

- **Need to extend Claude's capabilities?** Use tools
- **Need data for your app's UI or context?** Use resources
- **Want to offer predefined workflows to users?** Use prompts

Remember, these are high-level guidelines to help you choose the right approach for your specific needs. Each primitive serves a different part of your application ecosystem - tools serve the model, resources serve your app, and prompts serve your users.

Was this helpful?
