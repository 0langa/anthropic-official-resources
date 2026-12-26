Lesson 2 of 13 · Build an MCP serverBuild MCP tools around the tasks people ask Claude to do

# Build MCP tools around the tasks people ask Claude to do

Lesson 215 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fturn-an-apis-operations-into-tools)

A company has an internal API that staff use to book meeting rooms in the company's offices. The company is building an MCP server so that staff can book rooms by asking Claude. Which tools should the server give Claude?

The developers building the server could give Claude one tool for each of the API's four endpoints. But staff ask Claude for tasks that use more than one endpoint, such as "Find a room for six people at 10 a.m." With one tool per endpoint, Claude would need two tool calls for that one task.

**Give Claude one tool for each task, and let that tool call every API endpoint the task needs.**

## Group API endpoints into tasks[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

The room booking API's four endpoints serve two tasks: finding an available room and booking it. So the room booking MCP server would need only two tools:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Endpoint</th><th class="border-b border-strong p-sm text-left font-medium">What it does</th><th class="border-b border-strong p-sm text-left font-medium">Tool that uses it</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">GET /rooms</code></td><td class="border-b p-sm">Lists rooms</td><td class="border-b p-sm"><code class="cds-inline-code">find_available_rooms</code></td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">GET /bookings?day=</code></td><td class="border-b p-sm">Lists a day's bookings</td><td class="border-b p-sm"><code class="cds-inline-code">find_available_rooms</code></td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">POST /bookings</code></td><td class="border-b p-sm">Adds a booking</td><td class="border-b p-sm"><code class="cds-inline-code">book_room</code></td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">DELETE /bookings/{id}</code></td><td class="border-b p-sm">Cancels a booking</td><td class="border-b p-sm">None, because neither task needs it</td></tr></tbody></table>

Keeping finding and booking in separate tools means staff don't have to confirm every search. In chat, if Claude is in Manual mode, it asks the person using Claude to confirm before it uses a tool. The person can choose to always allow a tool that only reads data, such as `find_available_rooms`, and still confirm each booking. With one tool for both, always allowing searches would allow bookings too.

Quick check

A recipe website has an API with three endpoints. One searches recipes by keyword, one gets a recipe's cooking time, and one saves a recipe to a person's list. People ask Claude things like "Find a vegetarian dinner that takes under 30 minutes and save it." Which tools should the website's MCP server give Claude?

One tool for each endpoint  A tool that finds quick recipes and a tool that saves one  One tool that finds a quick recipe and saves it

## Set up an MCP server in Python[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

To build your own MCP server, first install the [MCP Python SDK(opens in new tab)](https://github.com/modelcontextprotocol/python-sdk), the official Python library for MCP. Run this command in a new virtual environment with Python 3.11 or later:

bash

```
pip install "mcp[cli]"
```

Next, create a file named `server.py`. Here is that file for the room booking MCP server, with no tools yet:

python

```
from datetime import date
from typing import Any

import httpx2  # an HTTP library that comes with the SDK
from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError
from mcp.types import ToolAnnotations

mcp = MCPServer("rooms")

# your tools use this connection to call the booking API
api = httpx2.AsyncClient(base_url="https://booking.example.com")

# your tools go here

if __name__ == "__main__":
    mcp.run()
```

The line `mcp = MCPServer("rooms")` creates the MCP server, and `mcp.run()` starts the MCP server. You'll use the `mcp` variable and the imports at the top of the file to write your tools.

The room booking API is fictional, so you can't run the tools in this lesson. For an example that you can run, see the SDK's [getting started guide(opens in new tab)](https://py.sdk.modelcontextprotocol.io/get-started/first-steps/).



**If an older tutorial uses `FastMCP`, use the setup code in this lesson instead.** The SDK renamed `FastMCP` to `MCPServer` in version 2, so the old import no longer works.

## Write a tool with the MCP Python SDK[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

When you use the MCP Python SDK, you write each tool as a Python function and put `@mcp.tool()` on the line above it. Here is the top of `find_available_rooms`, written with version 2 of the SDK:

python

```
@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
async def find_available_rooms(
    day: date, hour: int, people: int = 1
) -> dict[str, Any]:
    """Find rooms that are available for one hour and seat enough people."""
```

The rest of the function calls the made-up booking API and returns the available rooms.

Claude never sees this code. Claude gets a tool definition that the SDK builds from the function. Here are the definition's main parts:

json

```
{
  "name": "find_available_rooms",
  "description": "Find rooms that are available for one hour and seat enough people.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "day": {"type": "string", "format": "date"},
      "hour": {"type": "integer"},
      "people": {"type": "integer", "default": 1}
    },
    "required": ["day", "hour"]
  }
}
```

The function's name became the tool's name, and the docstring became the description. The input schema lists the inputs Claude can send and their types. The SDK took those types from the type hints, such as `int` in `hour: int`. Claude relies on the name, description and input schema to call the tool correctly, so each one needs to be clear.

Claude must always send `day` and `hour`, because they have no default value. Claude can leave out `people`, which then defaults to 1.

When Claude asks for a room for six people at 10 a.m., `find_available_rooms` returns this result:

json

```
{"available_rooms": [{"id": 3, "name": "Room 215", "seats": 12}]}
```

The API's `GET /rooms` endpoint also returns each room's floor and cost center, but the tool leaves them out. Everything a tool returns goes into Claude's context, so fields that Claude doesn't need only take up space.

## Log messages from a local MCP server[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

While building a tool, you might be tempted to add `print()` to see what the tool is doing. On a local MCP server, you usually won't see the printed text.

Calling `mcp.run()` starts the server over stdio, short for standard input and output. That means an app such as Claude Code starts the server as a program on the same computer. Claude Code then sends the server messages through the server's standard input. The server answers through its standard output, which is where `print()` writes.

**So on a stdio server, only MCP messages can go to standard output.** That output goes to Claude Code instead of your terminal, which is why you don't see the printed text.

Log with Python's `logging` module instead. The module writes each line right away to standard error, a separate output that apps can show you as the server's log:

python

```
import logging

logger = logging.getLogger(__name__)

# Inside a tool:
logger.info("Searching rooms")  # goes to standard error right away
print("Searching rooms")        # doesn't show up while the server runs
```

## Add a tool that changes data[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

Booking a room is riskier than finding one. Suppose the booking API saves the booking and then times out before it replies. The tool doesn't receive a reply and treats the call as failed, but the room is booked. If Claude then tries again, the person ends up with two bookings.

To guard against problems like this, any tool that changes data needs three things:

1. **An error message that tells Claude not to retry.** When the API doesn't reply, `book_room` can't tell whether the booking went through. So the error message from `book_room` says the booking may or may not have gone through. The error message also asks Claude not to try again and to have the person check.
2. **A real error.** Raising `ToolError` marks the result as failed. A message returned as a plain string would come back as a successful result.
3. **Annotations that say it changes data.** Annotations are hints for the Claude app or any other app that connects to your MCP server. `read_only_hint=False` tells the app that the tool changes data, so the app may ask the person to confirm each booking. `destructive_hint=False` says the tool only adds new data. A tool that edits or deletes existing data would get `destructive_hint=True`.

Here is how `book_room` does all three, with the call to the API left out:

python

```
@mcp.tool(
    annotations=ToolAnnotations(
        read_only_hint=False, destructive_hint=False
    ),
)
async def book_room(room_id: int, day: date, hour: int) -> dict[str, Any]:
    """Book a room for one hour. Use an id from find_available_rooms."""
    try:
        response = ...  # use await api.post() to send the booking
    except httpx2.RequestError:  # the API didn't reply
        response = None

    if response is None or response.status_code >= 500:
        raise ToolError(
            "The booking may or may not have gone through. "
            "Do not retry or book another room. Ask the person to check."
        )
    if response.status_code == 404:
        raise ToolError(
            f"No room has the ID {room_id}. "
            "Call find_available_rooms to look up the room's ID."
        )
    ...  # check for other errors, then report that the room is booked
```

A status code of 500 or higher means the API failed, possibly after saving the booking, so Claude shouldn't retry. A 404 means the room doesn't exist. In that case, nothing was booked, so Claude can safely try again with the right ID.



**Annotations help an app decide when to ask the person using Claude to confirm, and the server's own checks keep each tool safe to use.** The app reads annotations as hints about what a tool does, and nothing makes a tool match its hints. And depending on the person's settings, the app might not ask the person to confirm, even when a tool changes data. So every tool still needs the protections in the next section.

You can make Claude Code [ask the person to confirm every call to a specific tool(opens in new tab)](https://code.claude.com/docs/en/mcp), such as `book_room`. For that tool, add `meta={"anthropic/requiresUserInteraction": True}` as an argument to `@mcp.tool()`.

Quick check

A food delivery company's MCP server has a `place_order` tool that runs after the person confirms the order. The company's API times out while the tool is placing an order. Which reply from `place_order` keeps the person safest?

An error saying "The order failed. Try again."  An error saying "The order may or may not have gone through. Don't retry. Ask the person to check."  A plain string saying "The request timed out."

## Secure an MCP server before real users connect[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

The room booking MCP server now works on a developer's computer. Before staff start using it, the server needs four protections that the [MCP specification(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) requires of every server:

1. **Validate inputs.** Type hints such as `int` check only types, so the server would accept hour 99. To accept only hours 0 to 23, replace `hour: int` with `hour: Annotated[int, Field(ge=0, le=23)]`. The `ge` value is the minimum, and the `le` value is the maximum. Import `Annotated` from `typing` and `Field` from `pydantic`.
2. **Control access.** Only people allowed to book rooms should be able to book them.
3. **Rate limit tool calls.** One caller shouldn't be able to book every room.
4. **Sanitize outputs.** A room name from the API shouldn't be able to pass instructions to Claude.

If the API needs a key, keep the key in an environment variable that the server reads. A key in committed code, a URL or a log can leak.

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/turn-an-apis-operations-into-tools)

- Give Claude one tool for each task, and let that tool call every API endpoint the task needs.
- Put reading and changing data in separate tools, so in Manual mode, the person using Claude can always allow lookups and still confirm changes.
- Write each tool's name, docstring and type hints with Claude in mind, because Claude never sees the code.
- Return only the fields Claude needs, because everything a tool returns goes into Claude's context.
- On a stdio server, log with `logging` instead of `print()` because only MCP messages can go to standard output.
- When a tool that changes data can't tell whether the change went through, say so in the error message and ask Claude not to retry.
- Give every tool annotations that say whether it changes data, so an app that connects to your MCP server can decide when to ask the person using Claude to confirm.
- Before real users connect, make the server validate inputs, control access, rate limit tool calls and sanitize outputs.

Was this helpful?
