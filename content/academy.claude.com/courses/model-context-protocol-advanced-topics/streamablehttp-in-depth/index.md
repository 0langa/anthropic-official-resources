Lesson 10 of 11 · Model Context Protocol: Advanced topicsStreamableHTTP in depth



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# StreamableHTTP in depth

Lesson 102 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fmodel-context-protocol-advanced-topics%2Fstreamablehttp-in-depth)



The [2026-07-28 revision(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/changelog) of the MCP specification drops the initialize handshake and the session ID that this lesson describes. Servers and clients built on version 1 of the MCP Python SDK, which this course uses, still work this way.

Embedded media: https://www.youtube-nocookie.com/embed/muW1UpOmmAw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=muW1UpOmmAw)

StreamableHTTP is MCP's solution to a fundamental problem: some MCP functionality requires the server to make requests to the client, but HTTP makes this challenging. Let's explore how StreamableHTTP works around this limitation and when you might need to break that workaround.

## The Core Problem[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

Some MCP features like sampling, notifications, and logging rely on the server initiating requests to the client. However, HTTP is designed for clients to make requests to servers, not the other way around. StreamableHTTP solves this with a clever workaround using Server-Sent Events (SSE).

## How StreamableHTTP Works[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

The magic happens through a multi-step process that establishes persistent connections between client and server.

![The three initialization messages listed below; the Initialized Notification carries the session ID and gets no result back.](https://academy.claude.com/assets/media/672d7ee890f7d2e488ee062732d8008b8078bff2b894368a541d09a88be1cdbf.png)

### Initial Connection Setup[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

The process starts like any MCP connection:

- Client sends an `Initialize Request` to the server
- Server responds with an `Initialize Result` that includes a special `mcp-session-id` header
- Client sends an `Initialized Notification` with the session ID

This session ID is crucial - it uniquely identifies the client and must be included in all future requests.

### The SSE Workaround[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

After initialization, the client can make a GET request to establish a Server-Sent Events connection. This creates a long-lived HTTP response that the server can use to stream messages back to the client at any time.

![GET mcp-server.com/mcp/ with an mcp-session-id header, answered by an SSE response that can be held open arbitrarily long.](https://academy.claude.com/assets/media/1de391510a4e8d81ff4ffe1c2d5c6fb6fec62feb30774c185761940f89fa40bd.png)

This SSE connection is the key to allowing server-to-client communication. The server can now send requests, notifications, and other messages through this persistent channel.

## Tool Calls and Dual SSE Connections[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

When the client makes a tool call, things get more complex. The system creates two separate SSE connections:

![Between two SSE responses from the MCP server, the client sends a Call Tool Request POST with an mcp-session-id header.](https://academy.claude.com/assets/media/bc825054ffd31454af897765d4cb2449c4470ad2353473fb03a5e2939734f32c.png)

- **Primary SSE Connection:** Used for server-initiated requests and stays open indefinitely
- **Tool-Specific SSE Connection:** Created for each tool call and closes automatically when the tool result is sent

### Message Routing[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

Different types of messages get routed through different connections:

- **Progress notifications:** Sent through the primary SSE connection
- **Logging messages and tool results:** Sent through the tool-specific SSE connection

![Call Tool Request POSTs to mcp-server.com/mcp/ with the mcp-session-id header; SSE responses can stay open arbitrarily long.](https://academy.claude.com/assets/media/857a3d847a1d27824d158e7c882db0524ea37819fe699d6c252317a92b9f57fb.png)

## Configuration Flags That Break the Workaround[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

StreamableHTTP includes two important configuration options:

- `stateless_http`
- `json_response`

Setting these to `True` can break the SSE workaround mechanism. You might want to enable these flags in certain scenarios, but doing so limits the full MCP functionality that depends on server-to-client communication.

## Key Takeaways[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)

StreamableHTTP is more complex than other MCP transports because it has to work around HTTP's limitations. The SSE-based workaround enables full MCP functionality over HTTP, but understanding the dual-connection model is crucial for debugging and optimization.

When building MCP applications with StreamableHTTP, remember that session IDs are required for all requests after initialization, and the system automatically manages multiple SSE connections to handle different types of server-to-client communication.

Was this helpful?
