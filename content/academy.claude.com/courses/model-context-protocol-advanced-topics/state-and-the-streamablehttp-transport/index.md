Lesson 11 of 11 · Model Context Protocol: Advanced topicsState and the StreamableHTTP transport



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# State and the StreamableHTTP transport

Lesson 112 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fmodel-context-protocol-advanced-topics%2Fstate-and-the-streamablehttp-transport)



The [2026-07-28 revision(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/changelog) of the MCP specification drops session IDs, so every request stands alone there. On version 1 of the MCP Python SDK, which this course uses, sessions and the two flags in this lesson still work as described.

Embedded media: https://www.youtube-nocookie.com/embed/o2kumS8WDr8?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=o2kumS8WDr8)

The `stateless_http` and `json_response` flags in MCP servers control fundamental aspects of how your server behaves. Understanding when and why to use them is crucial, especially if you're planning to scale your server or deploy it in production.

## When You Need Stateless HTTP[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)

Imagine you build an MCP server that becomes popular. Initially, you might have just a few clients connecting to a single server instance:

![Three MCP clients, one labeled "You" and two labeled "Someone else", all connecting to one MCP server on a remote machine.](https://academy.claude.com/assets/media/d376b529089d3d3e0886cd907fcb7b7087fe871a9d3edcc6f962f1f0d8be9592.png)

As your server grows, you might have thousands of clients trying to connect. Running a single server instance won't scale to handle all that traffic:

![Three MCP clients, yours and two others, plus 99999 other people, all connecting to one MCP server on a remote machine.](https://academy.claude.com/assets/media/88f8b947de6b9cb531701bbac11cd8906fd3ad50bb66a094323ab0682439fa3b.png)

The typical solution is horizontal scaling - running multiple server instances behind a load balancer:

![Three MCP clients, yours and two others, all route through one load balancer that distributes to three MCP servers.](https://academy.claude.com/assets/media/036078bb89586b9d4de699ed6fceda9ce3c80aab728cc167db0e9c7958ebaf05.png)

But here's where things get complicated. Remember that MCP clients need two separate connections:

- A GET SSE connection for receiving server-to-client requests
- POST requests for calling tools and receiving responses

![A "GET SSE Response" arrow from one of two MCP servers up to the MCP client, with the load balancer between them.](https://academy.claude.com/assets/media/8a2bab206daccb2d03c12a16e4a9e5ac6dc27c72a46c7d7cd4385ac8738f5f0e.png)

With a load balancer, these requests might get routed to different server instances. If your tool needs to use Claude (through sampling), the server handling the POST request would need to coordinate with the server handling the GET SSE connection. This creates a complex coordination problem between servers.

![One MCP client, two servers: GET SSE Response from one, POST SSE Response with Create Message Request and Call Tool Result.](https://academy.claude.com/assets/media/b92d21851ccfc52b59ec99b9d493a82beb562369a934a9ae78b8643d73bb9325.png)

## How Stateless HTTP Solves This[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)

Setting `stateless_http=True` eliminates this coordination problem, but with significant trade-offs:

![FastMCP constructor with the stateless_http=True and json_response=True arguments, each tied to the trade-offs listed below.](https://academy.claude.com/assets/media/602d481b3eb2cd00ffe8969ef1d88e489e6714d2ca814b8dbcc7f4303d0dc008.png)

When stateless HTTP is enabled:

- **Clients don't get session IDs** - the server can't track individual clients
- **No server-to-client requests** - the GET SSE pathway becomes unavailable
- **No sampling** - can't use Claude or other AI models
- **No progress reports on older SDK versions** - MCP Python SDK 1.29 and later can still send them, unless you also set `json_response=True`
- **No subscriptions** - can't notify clients about resource updates

However, there's one benefit: **client initialization is no longer required**. Clients can make requests directly without the initial handshake process.

![Diagram with a solid POST SSE Response arrow from the MCP client to the server and a dashed grey GET SSE Response arrow back.](https://academy.claude.com/assets/media/685167d8dee5bd3aa4196febf9063335586d8d0b5c72bb8745d8f5d24ff09971.png)

## Understanding JSON Response[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)

The `json_response=True` flag is simpler - it just disables streaming for POST request responses. Instead of getting multiple SSE messages as a tool executes, you get only the final result as plain JSON.

With streaming disabled:

- No intermediate progress messages
- No log statements during execution
- Just the final tool result

## When to Use These Flags[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)

**Use stateless HTTP when:**

- You need horizontal scaling with load balancers
- You don't need server-to-client communication
- Your tools don't require AI model sampling
- You want to minimize connection overhead

**Use JSON response when:**

- You don't need streaming responses
- You prefer simpler, non-streaming HTTP responses
- You're integrating with systems that expect plain JSON

## Development vs Production[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)

If you're developing locally with standard I/O transport but planning to deploy with HTTP transport, test with the same transport you'll use in production. The behavior differences between stateful and stateless modes can be significant, and it's better to catch any issues during development rather than after deployment.

These flags fundamentally change how your MCP server operates, so choose them based on your specific scaling and functionality requirements.

By default, anyone who can reach your HTTP server can call its tools. Add [authentication(opens in new tab)](https://claude.com/docs/connectors/building/authentication) before you deploy tools that read private data or make changes.

Some older versions of the MCP Python SDK let websites or other machines reach a server on your computer. So if you use version 1, update with `uv add "mcp[cli]>=1.30,<2"` before you test over HTTP.

Was this helpful?
