Lesson 9 of 13 · Claude Platform 101MCP

# MCP

Lesson 96 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-platform-101%2Fmcp)

Embedded media: https://www.youtube-nocookie.com/embed/hftmYd97LBw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

MCP

We have tools, skills, and connectors. So why does **MCP** exist? At first
glance it looks like a second API stacked on top of the API. Fair
question — and the answer comes down to who maintains the integration code.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=hftmYd97LBw)

## The maintenance problem[](https://academy.claude.com/courses/claude-platform-101/mcp)

Say your agent needs to pull tasks from Asana, check a Google Calendar, and search Slack — all in one go. With custom tools, you have to write three integrations. That part is doable. The painful part comes after: you also have to **maintain** those integrations every time one of those services changes its API, which happens often. Congratulations, you're now maintaining a pile of third-party API wrappers.

MCP shifts that maintenance to the service provider. Asana publishes an MCP server. Slack publishes one. Google publishes one. Each server exposes its own tools — with descriptions, schemas, and authentication — through a standard protocol. When their API changes, they update their server. You change nothing.

## Tools vs. skills vs. MCP[](https://academy.claude.com/courses/claude-platform-101/mcp)

These three features do different jobs:

- **Tools** connect Claude to your internal systems — your database, your project tracker, your proprietary APIs. You own the code, so you also own the maintenance.
- **Skills** teach Claude a procedure — your report template, your review checklist. Skills are instructions, not necessarily integrations.
- **MCP** connects Claude to third-party services, where the service provider maintains the integration. You don't write the Asana wrapper — Asana did.

The short version: **tools are for your stuff, skills are for your processes, and MCP is for everyone else's stuff.**

![Comparison cards for Tools, Skills, and MCP, with the MCP card highlighted: connects Claude to third-party services, maintained by the service provider](https://academy.claude.com/assets/media/821da22122cacc23edfad5b7e7589d7f2b8975df8479f2ace1444eee7dd8ad18.png)

## Connecting to an MCP server[](https://academy.claude.com/courses/claude-platform-101/mcp)

The cleanest way to get a feel for MCP is to point Claude at a remote MCP server and let it discover what's there. For this example, we'll use the Linear MCP server. It needs an auth token, and Linear [accepts an API key(opens in new tab)](https://linear.app/docs/mcp) as that token.

Create a personal API key in your Linear account settings. Give it only the Read permission, so Claude can't change your workspace. Add the key to your `.env.local` file on a new line: `LINEAR_MCP_TOKEN=` followed by its value.

Two pieces work together in the request. The `mcp_servers` key declares the connection — a type, a URL, a name to refer to it by, and optionally an auth token. Then a tool with the type `mcp_toolset` configures which tools Claude can use from that server. The default is all of them, but if you want to scope it down, this is where you do it.

python

```
import os
import anthropic
from dotenv import load_dotenv

load_dotenv(".env.local")  # loads ANTHROPIC_API_KEY and LINEAR_MCP_TOKEN
client = anthropic.Anthropic()

response = client.beta.messages.create(
    model="claude-opus-5",
    max_tokens=4096,
    messages=[
        {"role": "user", "content": "What tools do you have available?"}
    ],
    mcp_servers=[
        {
            "type": "url",
            "url": "https://mcp.linear.app/mcp",
            "name": "linear",
            "authorization_token": os.environ["LINEAR_MCP_TOKEN"],
        }
    ],
    tools=[
        {
            "type": "mcp_toolset",
            "mcp_server_name": "linear",
        }
    ],
    betas=["mcp-client-2025-11-20"],
)

print(response)
```

Notice that we never wrote a single tool schema. Claude **introspects** the server, gets the list of tools and their schemas back, and picks the right one for the prompt. As of this lesson, the MCP connector is in beta — note the beta header in the request.

Run it, and if your MCP URL points at Linear's MCP endpoint, Claude lists Linear's tools. Add "Then get the newest issue." to the prompt, and Claude also uses those tools to fetch that issue. We didn't define a single tool. We didn't write a Linear client. Linear is maintaining that.

![Terminal output listing the Linear MCP server's discovered tools, followed by Claude noting they are Linear project management tools and choosing which to call](https://academy.claude.com/assets/media/68fe5bf6c4014b9d7852c1798bd9cd6a29f3604662363025b5cdde44dcd12bc8.png)

The MCP connector works with other servers that have a public HTTPS URL. But it can't directly reach a local server on your machine.

## Filtering which tools Claude can use[](https://academy.claude.com/courses/claude-platform-101/mcp)

MCP servers often expose many, many tools — and you don't always want Claude using all of them. Maybe you don't want it to have write permissions, or you just don't want all those tool definitions taking up context.

The fix: disable everything by default, then enable only the specific tools you want. Here's that pattern for the Linear server. It replaces the `tools=[...],` lines in the script above, comma included:

python

```
tools=[
    {
        "type": "mcp_toolset",
        "mcp_server_name": "linear",
        "default_config": {
            "enabled": False,
        },
        "configs": {
            "list_issues": {"enabled": True},
            "get_issue": {"enabled": True},
        },
    }
],
```

Now Claude can list and read issues, but it can't create or change them. This is useful when you trust a service for reads but don't want Claude writing on your behalf by accident.

Claude may show a tool with your server name in front, such as `linear_list_issues`. Leave that prefix out of `configs`. The API [ignores unknown names(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) without an error, so a prefixed name leaves the tool off.

## Recap[](https://academy.claude.com/courses/claude-platform-101/mcp)

- **MCP exists so you don't have to maintain integrations** someone else has already built. The service provider publishes an MCP server and keeps it up to date — you change nothing when their API changes.
- Pick the right feature for the job: **tools for your data, skills for your process, MCP for third-party services**.
- Declare the connection in `mcp_servers` (type, URL, name, optional auth token) and grant access with an `mcp_toolset` entry in `tools`. Claude introspects the server and discovers the tools on its own — no schemas to write.
- Scope down access by setting `default_config: {"enabled": False}` and enabling specific tools in `configs` — handy for keeping a server read-only.
- The MCP connector is currently in beta, so include the beta header on your requests.
- Visit **modelcontextprotocol.io** for the list of available servers and to learn more about the protocol.

Was this helpful?
