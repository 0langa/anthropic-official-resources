Lesson 6 of 13 · Build an MCP serverWrite error messages for your MCP tools

# Write error messages for your MCP tools

Lesson 610 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Freturn-errors-claude-can-act-on)

When one of your MCP tools fails, your MCP server sends Claude an error message. Claude can't see the code your tool runs, so that error message is Claude's only clue about what went wrong.

To see why that matters, pretend you're Claude. You're connected to a company's MCP server for booking meeting rooms. You have two tools, and both use the company's booking API:

1. `find_available_rooms` lists each available room's name and ID number.
2. `book_room` books a room by its ID.

A staff member tells you, "Book room 612 for 10 a.m. tomorrow." You give `book_room` 612 as the room ID, and this error message comes back:

plaintext

```
Error executing tool book_room
```

What do you do next? Maybe 612 is the wrong ID. Maybe the room is already booked. Maybe the booking API is down. Each problem needs a different next step, and you can only guess which problem you have.

Suppose you got this error message instead:

plaintext

```
Error executing tool book_room: No room has the ID 612. Call find_available_rooms to look up the room's ID.
```

This time, you know what to do. You call `find_available_rooms` and learn that "Room 612" is only the name on the door. The room's ID is 17. You call `book_room` with 17, and the staff member gets the room.

**In every error message, tell Claude what went wrong and what to do next.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## Add error messages to your tool's code[](https://academy.claude.com/courses/build-an-mcp-server/return-errors-claude-can-act-on)

In version 2 of the MCP Python SDK, each tool is a Python function, and you write the error messages inside that function. For each problem your tool can run into, add two things:

1. A check that detects the problem, such as an `if` statement.
2. A `raise ToolError(...)` line with your error message inside the parentheses. That line stops the function and sends the error message to Claude.

For example, `book_room` checks for a wrong room ID like this:

python

```
from mcp.server.mcpserver.exceptions import ToolError

@mcp.tool()
async def book_room(room_id: int, day: date, hour: int) -> dict[str, Any]:
    response = ...  # send the booking to the booking API
    if response.status_code == 404:  # no room has this ID
        raise ToolError(
            f"No room has the ID {room_id}. "
            "Call find_available_rooms to look up the room's ID."
        )
    ...
```

Each line of the error message tells Claude one thing:

- **What went wrong:** `No room has the ID {room_id}.`
- **What to do next:** `Call find_available_rooms to look up the room's ID.`

### What happens without ToolError[](https://academy.claude.com/courses/build-an-mcp-server/return-errors-claude-can-act-on)

Each result from your tool includes a field called `isError`, which is `true` when the tool failed. When a tool fails, the result needs two things:

1. `isError` set to `true`. Otherwise, your error message looks like a successful answer.
2. Your error message. Otherwise, Claude has to guess what went wrong.

Raising a `ToolError` sets `isError` to `true` and sends your error message. You could instead return the error message, or raise an ordinary Python error (called an exception) such as `ValueError`. But each of those alternatives leaves something out:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Code in your tool</th><th class="border-b border-strong p-sm text-left font-medium">Error message sent?</th><th class="border-b border-strong p-sm text-left font-medium"><code class="cds-inline-code">isError</code> set to <code class="cds-inline-code">true</code>?</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">raise ToolError("...")</code></td><td class="border-b p-sm">Yes</td><td class="border-b p-sm">Yes</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">return {"error": "..."}</code></td><td class="border-b p-sm">Yes</td><td class="border-b p-sm">No</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">raise ValueError("...")</code></td><td class="border-b p-sm">No</td><td class="border-b p-sm">Yes</td></tr></tbody></table>

## Choose the next step to include in an error message[](https://academy.claude.com/courses/build-an-mcp-server/return-errors-claude-can-act-on)

[Anthropic's guide to writing tools(opens in new tab)](https://www.anthropic.com/engineering/writing-tools-for-agents) recommends error messages that give Claude a specific next step. If you're not sure what Claude should do next, ask yourself who can fix the problem. Here are three common answers, each with an example from the room booking MCP server:

1. **Claude can fix the problem.**
   - Example: The staff member wants a room at 2 p.m., and Claude gives `book_room` the hour 2 when the tool expects 14.
   - Error message: `Rooms can't be booked at 2 a.m. Use a 24-hour clock, such as 14 for 2 p.m.`
2. **The person using Claude has to decide.**
   - Example: The staff member wants a room on a holiday, when the office is closed. Only the staff member knows which other day would work.
   - Error message: `The office is closed on January 1. Ask the staff member to choose another day.`
3. **Neither Claude nor the person can fix the problem.**
   - Example: The booking API is down, so `find_available_rooms` fails no matter what Claude changes.
   - Error message: `The booking API isn't responding. Tell the staff member to try again later.`



**If a failed call might have changed data, tell Claude not to retry.** Trying `find_available_rooms` again is safe, because finding rooms changes nothing. Booking a room does change something. Suppose the booking API saves a booking and then goes down before responding. The call to `book_room` fails, but the room is booked. If Claude tries again, the room shows as already booked, and the staff member could end up booking a second room.

For this problem, write: `The booking may or may not have gone through. Do not retry or book another room. Ask the staff member to check whether the booking was saved.`

Quick check

A store manager asks Claude for last quarter's sales, so Claude asks the store's sales report tool for all three months. But the tool can report on only one month at a time, and the call fails. If the error message starts with "The date range is too long," what should it say next?

"Ask the manager to choose a different date range."  "Split it into ranges of 31 days or fewer."  "Tell the manager to try again later."

## Catch exceptions from your tool's API calls[](https://academy.claude.com/courses/build-an-mcp-server/return-errors-claude-can-act-on)

An `if` statement can't detect every problem. When the booking API doesn't respond, your tool has no response to check. Instead, the library that calls the API raises its own exception. That exception isn't a `ToolError`, so Claude gets no explanation:

plaintext

```
Error executing tool find_available_rooms
```

To explain the failure, catch the exception (intercept it in your own code) and raise a `ToolError` instead:

python

```
# Inside find_available_rooms:
try:
    rooms = await api.get("/rooms")  # call the booking API
except httpx2.RequestError:  # no response arrived
    raise ToolError(
        "The booking API isn't responding. "
        "Tell the staff member to try again later."
    )
```

In this code, `api` is the tool's connection to the booking API, and `httpx2` is the library that provides the connection.

You don't need to catch every possible exception. Catch the ones you expect, such as a lost connection or a timeout. The SDK writes the rest to your MCP server's log so you can track down the cause.



**Write each error message in your own words.** It's tempting to copy an exception's text into your `ToolError`. But some exceptions include the full web address of the API call. If that address contains your API key, Claude would read the API key and could repeat it to anyone using your MCP server.

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/return-errors-claude-can-act-on)

- In every error message, tell Claude what went wrong and what to do next.
- Raise a `ToolError` for each problem your tool can run into. If you return the error message instead, the failure looks like a successful answer.
- Choose Claude's next step by asking who can fix the problem.
- Tell Claude not to retry when a failed call might have changed data.
- Catch the exceptions you expect, and replace them with your own error messages.

Was this helpful?
