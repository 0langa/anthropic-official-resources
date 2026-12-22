Lesson 10 of 13 · Build an MCP serverGive your MCP server a URL

# Give your MCP server a URL

Lesson 1010 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Frun-a-server-over-http)

You can run your MCP server locally or at a public URL. Locally, Claude Code starts it on your own computer, so only you can use it. At a public URL, Claude Code and the Claude app can connect to it from other computers.

For example, a company's developers have built an MCP server that lets Claude find and book meeting rooms. So far, the MCP server runs locally, and only the developers use it in Claude Code.

The rest of the staff want to book rooms too, using the Claude app on the web or on a phone. But a web page or a phone app can't start an MCP server on someone's computer. So the developers switch the MCP server to HTTP and put it on a hosting service.

For the MCP server's URL, the company picks `https://rooms.example.com/mcp`. Then an Owner of the company's Claude organization enters that URL in the organization settings, under Connectors. Each staff member then connects to the MCP server once, from their own list of connectors. After that, staff can book rooms by asking Claude in a chat.

**To let other people use your MCP server, run it over HTTP, add sign-in, and host it at a public HTTPS URL.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## What changes when an MCP server runs over HTTP[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

Switching to HTTP changes the transport, MCP's term for how an app and an MCP server exchange messages. To try HTTP on your own computer, you change only the `mcp.run()` line, which starts the MCP server. MCP has two main transports:

1. **The stdio transport**, short for standard input and output, is what `mcp.run()` uses when you don't name a transport. Claude Code starts the MCP server on your computer for each session, and only you can use it.
2. **The Streamable HTTP transport** uses a URL. You start the MCP server yourself, and an app connects to it at that URL. On your own computer, it's still only for you. On a hosting service, many people can use it.

## Switch to HTTP in the MCP Python SDK[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

To switch the room booking MCP server to HTTP, the company's developers add one argument to `mcp.run()`:

python

```
if __name__ == "__main__":
    mcp.run(transport="streamable-http")
```

Before hosting the MCP server, one of the developers tests the change on their own computer. They run this command to start the MCP server and leave it running:

bash

```
python path/to/server.py
```

The MCP server is ready when the terminal shows this line:

plaintext

```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

The MCP server's URL is the address in that line plus `/mcp`, the SDK's [default path(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/). The `127.0.0.1` part is the developer's own computer, which also goes by the name `localhost`. So the full URL is `http://localhost:8000/mcp`, where `8000` is the port. Only programs on the developer's computer can reach that URL, so nobody else can use the MCP server yet.



**Use the `python` command to start your MCP server, in an environment where the MCP Python SDK is installed.** Don't reuse the `uvx` command that Claude Code used to start it before. That command skips the `mcp.run()` line, so the MCP server would still use stdio.

## Connect Claude Code to the MCP server's URL[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

Claude Code runs on the same computer as the MCP server, so it can connect to the `localhost` URL. The first terminal is busy running the MCP server, so the developer opens a second terminal. There, they add the MCP server to Claude Code:

bash

```
claude mcp add --transport http rooms-http \
  http://localhost:8000/mcp
```

- **The `--transport http` option** tells Claude Code that the MCP server uses Streamable HTTP.
- **The name `rooms-http`** is the developer's choice. It differs from `rooms`, the name of the stdio version the developers already use.

Next, the developer runs `claude mcp list` to check the connection:

plaintext

```
rooms-http: http://localhost:8000/mcp (HTTP) - ✔ Connected
```

If the URL is missing `/mcp`, the same check shows an error instead:

plaintext

```
rooms-http: http://localhost:8000 (HTTP) - ✘ Failed to connect — MCP endpoint not found at http://localhost:8000. Check the URL in your MCP config.
```

Once the check shows `Connected`, the developer can start Claude Code in the second terminal and ask for a room.

## Host the MCP server for the Claude app[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

The Claude app connects to remote MCP servers from Anthropic's cloud, not from your computer, so it can't reach `localhost`. The MCP server needs a public HTTPS URL instead. Unlike Claude Code, the Claude app [connects only on the standard HTTPS port(opens in new tab)](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp), so leave the port number out of that URL.

In the company's URL, `rooms.example.com` is the hostname. Hosting the MCP server there takes four steps, in the order below.

### Add sign-in[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

Without sign-in, anyone who has the URL can book rooms. The lesson [Choose a sign-in option for your MCP server(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/choose-how-people-sign-in) explains the options.

### Accept requests over the network[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

On a hosting service, requests reach the MCP server over the network, so the company's developers also set `host` and `allowed_hosts`:

python

```
from mcp.server.transport_security import TransportSecuritySettings

security = TransportSecuritySettings(
    allowed_hosts=["rooms.example.com", "rooms.example.com:*"],
)

if __name__ == "__main__":
    mcp.run(
        transport="streamable-http",
        host="0.0.0.0",
        transport_security=security,
    )
```

- **The `host="0.0.0.0"` argument** opens the MCP server to requests from the network. Without it, only programs on the same computer can reach the MCP server.
- **The `allowed_hosts` setting** lists the MCP server's public hostname, and the SDK refuses requests sent to any other name. Sign-in still decides who can call the tools.
  - The ending `:*` matches any port number. The SDK's [deployment guide(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/deploy/) says to list the public hostname both with and without that ending.
  - To run this code on your own computer too, add `"localhost:*"` to the list. On your own computer, leave out `host="0.0.0.0"` so that nobody else on your network can reach the MCP server.

### Deploy to a hosting service[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

Deploy the code to a hosting service that handles HTTPS. The service passes each request on to the MCP server's port. That's `8000`, the SDK's default, so set it in the service's settings. The SDK's [deployment guide(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/deploy/) covers the other settings.

### Enter the URL in the Claude app[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

In the Claude app, open the [Plugins page(opens in new tab)](https://claude.ai/customize/connectors). Select **Add**, then **Add custom connector**, and enter `https://rooms.example.com/mcp`. That makes the MCP server a [custom connector(opens in new tab)](https://claude.com/docs/connectors/custom/add-unlisted), the Claude app's name for an MCP server added by URL. On Team and Enterprise plans, an Owner of the organization enters the URL in the organization settings instead. Each person then connects to the MCP server and signs in.

Quick check

A school's MCP server lets Claude look up class schedules. In testing, Claude Code connected to it at `http://localhost:8000/mcp`. The MCP server now runs on a hosting service at the hostname `classes.example.com`, and its path hasn't changed. Which URL should the school enter in the Claude app?

`http://localhost:8000/mcp`  `https://classes.example.com`  `https://classes.example.com/mcp`  `https://classes.example.com:8000/mcp`

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/run-a-server-over-http)

- To switch your MCP server to HTTP, add `transport="streamable-http"` to `mcp.run()`.
- Your MCP server's URL needs its path, which is `/mcp` by default.
- The Claude app connects from Anthropic's cloud, so your MCP server needs a public HTTPS URL.
- Add sign-in before you host your MCP server, unless all your tools are safe for anyone to use.
- When you host your MCP server, set `host="0.0.0.0"` and list its hostname in `allowed_hosts`.

Was this helpful?
