Lesson 9 of 11 · Model Context Protocol: Advanced topicsThe StreamableHTTP transport



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# The StreamableHTTP transport

Lesson 92 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fmodel-context-protocol-advanced-topics%2Fthe-streamablehttp-transport)



This lesson describes the streamable HTTP transport as it worked before the [2026-07-28 revision(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/changelog) of the MCP specification. In that revision each request stands alone, with no initialize handshake and no session ID. Servers and clients built on version 1 of the MCP Python SDK, which this course uses, still work the way this lesson describes.

Embedded media: https://www.youtube-nocookie.com/embed/1mM5EzYiMzA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=1mM5EzYiMzA)

The streamable HTTP transport enables MCP clients to connect to remotely hosted servers over HTTP connections. Unlike the standard I/O transport that requires both client and server on the same machine, this transport opens up possibilities for public MCP servers that anyone can access.

![The MCP client on your computer and the MCP server on a remote machine, talking both ways over streamable HTTP transport.](https://academy.claude.com/assets/media/b92b78cda59328feffcb32e77408df22b6c94e3ee94b9077da7de42aece93f76.png)

However, there's an important caveat: some configuration settings can significantly limit your MCP server's functionality. If your application works perfectly with standard I/O transport locally but breaks when deployed with HTTP transport, this is likely the culprit.

![The MCP client and a remote MCP server exchange JSON over HTTP, which makes all four communication patterns challenging.](https://academy.claude.com/assets/media/75cfbece553b5f35edc67a839efeeff9027fa1d3d58fa84c95ecf1d374807319.png)

## Configuration Settings That Matter[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport)

Two key settings control how the streamable HTTP transport behaves:

- `stateless_http` - Controls connection state management
- `json_response` - Controls response format handling

By default, both settings are `false`, but certain deployment scenarios may force you to set them to `true`. When enabled, these settings can break core functionality like progress notifications, logging, and server-initiated requests.

## The HTTP Communication Challenge[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport)

To understand why these limitations exist, we need to review how HTTP communication works. In standard HTTP:

![HTTP client sends a POST to https://my-server.com/api and the server responds; applies to all HTTP requests, not just MCP.](https://academy.claude.com/assets/media/c294c167879d9aef5f58e0b6def54d78dfd04546172974e9891c117666c3bf02.png)

- Clients can easily initiate requests to servers (the server has a known URL)
- Servers can easily respond to these requests
- Servers cannot easily initiate requests to clients (clients don't have known URLs)
- Response patterns from client back to server become problematic

![The server does not know the address of the client, and a note adds this applies to all HTTP requests, not just with MCP.](https://academy.claude.com/assets/media/453bc7c551e0d45a15632325326e930ff847e52156ddb69553b94f2c4166e411.png)

## MCP Message Types Affected[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport)

This HTTP limitation impacts specific MCP communication patterns. The following message types become difficult to implement with plain HTTP:

- **Server-initiated requests:** Create Message requests, List Roots requests
- **Notifications:** Progress notifications, Logging notifications, Initialized notifications, Cancelled notifications

These are exactly the features that break when you enable the restrictive HTTP settings. Progress bars disappear, logging stops working, and server-initiated sampling requests fail.

## The Streamable HTTP Solution[](https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport)

The streamable HTTP transport does provide a clever solution to work around HTTP's limitations, but it comes with trade-offs. When you're forced to use `stateless_http=True` or `json_response=True`, you're essentially telling the transport to operate within HTTP's constraints rather than working around them.

![Checks on client requests and server responses, a cross on server-initiated requests, a question mark on client responses.](https://academy.claude.com/assets/media/d2b9ff4ddcfc40dd9d6e4f7c24166e59b7bef8aba1d0509fcffcfe6c139c4eee.png)

Understanding these limitations helps you make informed decisions about:

- Which transport to use for different deployment scenarios
- How to design your MCP server to gracefully handle HTTP constraints
- When to accept reduced functionality for the benefits of remote hosting

The key is knowing that these restrictions exist and planning your MCP server architecture accordingly. If your application heavily relies on server-initiated requests or real-time notifications, you may need to reconsider your transport choice or implement alternative communication patterns.

Was this helpful?
