Lesson 12 of 13 · Build an MCP serverPass data from one MCP tool to another

# Pass data from one MCP tool to another

Lesson 1210 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fkeep-state-without-a-session)

When Claude calls several of your MCP server's tools in a row, one tool often needs something that another tool made. Older versions of MCP put a series of tool calls into one group, called an MCP session. But the current version has no MCP sessions, so your MCP server needs another way to tell which tool calls belong together.

A coat check solves the same problem. You hand over your coat and get a ticket. Later, you hand back the ticket, and the attendant finds your coat.

For example, a company has an MCP server that lets staff book meeting rooms by asking Claude. Some events need several rooms, such as a team offsite with a main room and two breakout rooms. Staff often add the rooms one at a time, over several days. The `create_event` tool starts planning an event. The `add_room` tool books a room for an event.

Here's what happens when a staff member named Ana plans a team offsite:

1. Ana asks Claude to start planning the offsite, and Claude calls `create_event`.
2. The MCP server saves the new event and gives Claude an ID for the event.
3. Ana asks Claude to add room 3 for Monday at 10 a.m.
4. Claude calls `add_room` and hands back the ID. The MCP server finds Ana's offsite and books room 3 for the offsite.

The [MCP specification(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) calls this ID a handle.

**You change your code in two places. In the tool that creates a new record, such as an event, return a handle. In each tool that reads or changes the record, add the handle as an input.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## What goes wrong without a handle[](https://academy.claude.com/courses/build-an-mcp-server/keep-state-without-a-session)

With OAuth sign-in, your MCP server knows which person is using Claude. But OAuth doesn't tell the MCP server which event the person means. If Ana is planning two events, her request to add a room could be for either event.

So without a handle, the MCP server has to guess. Suppose the MCP server picks the person's most recent event by default. Here's how that default goes wrong:

1. Ana starts planning a team offsite.
2. Ana starts planning a client workshop.
3. Ana asks Claude to add room 3 to the offsite. The most recent event is the workshop, so the MCP server adds room 3 to the workshop.

Ana wanted room 3 for the offsite, but the room went to the workshop.

Looking up the event by name can fail too, because two events can have the same name.

A handle fixes both problems. Each event gets its own handle, and the handle never changes. Claude knows from the chat which event Ana means, so Claude sends the handle for that event.

Quick check

A print shop's MCP server lets customers put together photo print orders by asking Claude, then check out themselves. The `start_order` tool begins an order, and the `add_photo` tool adds a photo to an order. A customer can have several unfinished orders. What should `add_photo` use to find the right order?

The customer's most recent order  The name of the customer who is asking  An ID created when the order began

## Add handles to your MCP server's tools[](https://academy.claude.com/courses/build-an-mcp-server/keep-state-without-a-session)

To add a handle, make two changes. In the room booking MCP server, the handle is named `event_id`:

1. In `create_event`, generate a unique `event_id`. Save the new event under that ID, and return the ID to Claude.
2. Give `add_room` an `event_id` input. When Claude calls `add_room`, use the `event_id` to find the event.

Here's the simplest version of the two tools:

python

```
import uuid

events = {}

@mcp.tool()
def create_event(name: str) -> dict:
    """Start planning an event. Returns an event_id."""
    event_id = str(uuid.uuid4())  # make the handle
    events[event_id] = {"name": name, "rooms": []}
    return {"event_id": event_id}  # give the handle to Claude

@mcp.tool()
def add_room(event_id: str, room_id: int) -> str:
    """Book a room for an event. Needs the event_id from create_event."""
    events[event_id]["rooms"].append(room_id)  # find the event by its handle
    return f"Booked room {room_id}."
```

The text in triple quotes is each tool's description. The two descriptions tell Claude which tool returns the `event_id` and which tool takes the `event_id` as an input.

When Ana starts planning the offsite, `create_event` returns a result like this one:

json

```
{"event_id": "7106843b-7d69-4e36-a6c6-1a29a8ff2e0b"}
```

This result stays in Claude's conversation with Ana. When Ana adds a room to the offsite, Claude reads the `event_id` from the conversation and sends the `event_id` to `add_room`.

If Ana starts a new conversation, Claude doesn't have the `event_id`. The offsite is still saved on your MCP server, though. So add a tool that lists the signed-in person's events and their IDs. Then Claude can find the offsite's `event_id` in the new conversation.

## Rules for handles on a real MCP server[](https://academy.claude.com/courses/build-an-mcp-server/keep-state-without-a-session)

When you host a real MCP server that uses handles, follow three rules:

1. **Save what your tools create in a shared database.** Anything your MCP server keeps in memory is lost when the server restarts. And if you run [several copies of your MCP server(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/deploy/) to serve more people, the next tool call might go to a different copy. So keep everything in one database that all copies share.
2. **If handles expire, tell Claude when.** If your MCP server deletes unfinished records after a set time, put the time limit in the description of the tool that returns the handle, so Claude can tell people how long they have. If Claude sends a handle that has expired or matches nothing, reply with an error message that says what to do next.
3. **Check who may use each handle.**
   - If people sign in to your MCP server with their own accounts, save who may use each handle. That might be only the creator, or everyone on a team. Then refuse any request from a person who isn't on that list. To find out which person sent a request, use the `subject` field of the OAuth access token that comes with the request. Until you set that field, `subject` is `None` for everyone. [Add a resource to your MCP server(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/add-a-resource) explains how to set and read the field.
   - If people don't have their own accounts, anyone who has a handle can use it. Generate handles that are hard to guess, as `uuid.uuid4()` does, and set a time limit.



**If you run several copies of your MCP server, use a shared database and add `stateless_http=True` to `mcp.run()`.** Without that setting, an app on an [older version of MCP(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/legacy-clients/) starts an MCP session that exists on only one copy. So a tool call that reaches a different copy fails with a "Session not found" error.

The setting prevents that error by turning off MCP sessions. As a result, apps on an older version of MCP lose a few features, such as canceling a running tool.

If your code [pauses a tool to ask the person a question(opens in new tab)](https://py.sdk.modelcontextprotocol.io/handlers/elicitation/), you need a different setup:

- Don't add `stateless_http=True`. The setting would make that tool fail in apps on an older version of MCP. Instead, set up [sticky sessions(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/deploy/) where you host your MCP server, so every request in an MCP session goes to the same copy.
- Ask with a [resolver(opens in new tab)](https://py.sdk.modelcontextprotocol.io/handlers/elicitation/), which is a function you write that returns the question. Even if you run only one copy, don't use the SDK's `ctx.elicit()` method, which fails in Claude Code and other apps on the current version of MCP.
- Give every copy of your MCP server [the same secret key(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/deploy/), using the SDK's `request_state_security` setting. Otherwise, the tool fails when one copy asks the question and a different copy gets the answer.

Quick check

An online store's MCP server keeps each shopping cart in memory for 24 hours and returns a `cart_id`. The store runs three copies of the MCP server. Seconds after Claude creates a cart, the `add_item` tool sometimes reports that no cart matches the `cart_id`. What should the store's developers change?

Give each cart a longer time limit  Move the carts to one shared database  Tell Claude to call `add_item` again

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/keep-state-without-a-session)

- Return a handle from each tool that creates a new record, such as a cart or an event.
- Add the handle as an input to each tool that reads or changes the record.
- Save what your tools create in a shared database when you host your MCP server.
- If handles expire, put the time limit in the tool's description.
- If people sign in, save who may use each handle and refuse requests from anyone else. If they don't, make handles hard to guess.

Was this helpful?
