Lesson 7 of 11 · Model Context Protocol: Advanced topicsJSON message types



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# JSON message types

Lesson 72 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fmodel-context-protocol-advanced-topics%2Fjson-message-types)



This lesson describes MCP messages as they worked before the [2026-07-28 revision(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/changelog) of the specification. In that revision servers no longer start requests of their own. Servers and clients built on version 1 of the MCP Python SDK, which this course uses, still work as described here.

Embedded media: https://www.youtube-nocookie.com/embed/-xRtmqcSNSA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=-xRtmqcSNSA)

MCP (Model Context Protocol) uses JSON messages to handle communication between clients and servers. Understanding these message types is crucial for working with MCP, especially when dealing with different transport methods like the streamable HTTP transport.

## Message Format[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

All MCP communication happens through JSON messages. Each message type serves a specific purpose - whether it's calling a tool, listing available resources, or sending notifications about system events.

![MCP client sends a tools/call request for tool "add" with a 5 and b 3; the server returns text "8" and isError false.](https://academy.claude.com/assets/media/ebaf35d65cc22155c2737dcd9eda65cf974aacd5ec5ba2ce0f00dd50c28ca8e0.png)

Here's a typical example: when Claude needs to call a tool provided by an MCP server, the client sends a "Call Tool Request" message. The server processes this request, runs the tool, and responds with a "Call Tool Result" message containing the output.

![The MCP specification at github.com/modelcontextprotocol/modelcontextprotocol defines how clients and servers should behave.](https://academy.claude.com/assets/media/3e75ce9b60eb0c890a6cd94cf6a2d26e8fb616344d16fdac0a83d8bd7d74ab52.png)

## MCP Specification[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

The complete list of message types is defined in the official MCP specification repository on GitHub. This specification is separate from the various SDK repositories (like Python or TypeScript SDKs) and serves as the authoritative source for how MCP should work.

The message types are written in TypeScript for convenience - not because they're executed as TypeScript code, but because TypeScript provides a clear way to describe data structures and types.

## Message Categories[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

MCP messages fall into two main categories:

![Four request-result message pairs and four notification messages that need no response, all listed below.](https://academy.claude.com/assets/media/7cc6ab727a5d1a61841a0018791df5aa4f6c6e87467fc1010b0585b3ac696483.png)

### Request-Result Messages[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

These messages always come in pairs. You send a request and expect to get a result back:

- **Call Tool Request** → **Call Tool Result**
- **List Prompts Request → List Prompts Result**
- **Read Resource Request → Read Resource Result**
- **Initialize Request → Initialize Result**

### Notification Messages[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

These are one-way messages that inform about events but don't require a response:

- **Progress Notification** - Updates on long-running operations
- **Logging Message Notification** - System log messages
- **Tool List Changed Notification** - When available tools change
- **Resource Updated Notification** - When resources are modified

## Client vs Server Messages[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

The MCP specification organizes messages by who sends them:

**Client messages** include requests that clients send to servers (like tool calls) and notifications that clients might send.

**Server messages** include requests that servers send to clients and notifications that servers broadcast.

## Why This Matters[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)

Understanding that servers can send messages to clients is particularly important when working with different transport methods. Some transports, like the streamable HTTP transport, have limitations on which types of messages can flow in which directions.

The key insight is that MCP is designed as a bidirectional protocol - both clients and servers can initiate communication. This becomes crucial when you need to choose the right transport method for your specific use case.

Was this helpful?
