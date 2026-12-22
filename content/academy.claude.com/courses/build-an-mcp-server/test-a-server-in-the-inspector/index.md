Lesson 3 of 13 · Build an MCP serverTest MCP tools with the MCP Inspector

# Test MCP tools with the MCP Inspector

Lesson 310 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Ftest-a-server-in-the-inspector)

A company's developers have built an MCP server so that staff can book meeting rooms by asking Claude. The MCP server has two tools, `find_available_rooms` and `book_room`. If either tool is broken, the developers want to find out before a staff member does. How should they test them?

The obvious test is to connect the room booking MCP server to Claude Code and ask Claude for a room. But in that test, two things work together on every request. Claude decides which tool to call and what inputs to send, and the MCP server does the work.

Suppose a developer asks for a room for six people at 10 a.m. tomorrow, and Claude replies that no room is available. To check that reply, the developer first has to find out which tool Claude called and which inputs Claude sent. Only then can the developer look at what `find_available_rooms` did with those inputs.

The MCP Inspector is a testing tool made by the maintainers of MCP. The developers use it on their own computers, in a web browser or on the command line.

With the Inspector, the developers take Claude's place. They work from the same list of tools and choose a tool and its inputs themselves. The MCP server then sends them exactly the result it would send Claude. So if `find_available_rooms` misses an available room, the bug is in the MCP server.

**Call each tool yourself in the MCP Inspector before you connect an MCP server to Claude.**

## Connect the MCP Inspector to a local MCP server[](https://academy.claude.com/courses/build-an-mcp-server/test-a-server-in-the-inspector)

To connect the MCP Inspector to a local MCP server, give the Inspector the command that starts the MCP server. The Inspector then starts the MCP server itself and talks to it over MCP, just as Claude Code does.

For a Python MCP server like the room booking one, that command is `python` followed by the path to the server's file:

bash

```
npx @modelcontextprotocol/inspector python path/to/server.py
```

Run this command in the virtual environment where you installed the MCP Python SDK.

Node.js comes with the `npx` command, which downloads and starts the Inspector in one step. You don't install the Inspector first. The Inspector needs a recent version of Node.js, as listed in [the Inspector's documentation(opens in new tab)](https://modelcontextprotocol.io/docs/tools/inspector).

If your MCP server reads an API key from an environment variable, such as `ROOMS_API_KEY`, add `-e ROOMS_API_KEY=YOUR_KEY` to the end of the `npx` command. Setting the variable in your terminal isn't enough, because the Inspector doesn't pass that variable on to the MCP server. Use `-e` for any other environment variable that your MCP server reads, such as the URL of a test API.

Once connected, the Inspector lets you:

- list the MCP server's tools
- call any tool with inputs you choose
- read exactly what the MCP server sends back
- see the MCP server's log, which helps when a call fails

The Inspector opens in a web browser by default. Adding `--cli` after `inspector` gives you the same abilities on the command line, one request at a time.



**Keep saved API keys encrypted.** The Inspector can save an MCP server's API key along with its start command, and it keeps the key in your computer's keychain. On a computer with no keychain, the Inspector warns when it starts that it will store keys unencrypted. Before you save a key on that computer, set a passphrase as the warning describes.

## List the tools and call one yourself[](https://academy.claude.com/courses/build-an-mcp-server/test-a-server-in-the-inspector)

The Inspector's Tools tab shows the MCP server's list of tools and the result of each call. On the command line, the Inspector prints both.

Once the developers connect the MCP server to Claude Code, Claude chooses from the same list of tools. Each time Claude calls a tool, it gets the same result that the Inspector shows. So read the list and the results the way Claude would, in two steps:

1. **Read the list of tools.** Claude decides which tool to call by reading each tool's name and description. Check that every tool you wrote appears in the list and that each description says clearly what that tool does.
2. **Call each tool with inputs from a real request.** Pick something staff would ask, such as a room for six people at 10 a.m. Then send the inputs that Claude would choose for that request. The result that the MCP server sends back should give Claude what it needs to answer the person who asked.

Here is the call to `find_available_rooms` for a room for six people at 10 a.m. on March 2, 2027, sent from the command line:

bash

```
npx @modelcontextprotocol/inspector --cli python path/to/server.py \
  --method tools/call --tool-name find_available_rooms \
  --tool-arg day=2027-03-02 --tool-arg hour=10 --tool-arg people=6
```

The Inspector prints what the MCP server sends back:

json

```
{
  "content": [
    {
      "type": "text",
      "text": "{\"available_rooms\":[{\"id\":3,\"name\":\"Room 215\",\"seats\":12}]}"
    }
  ],
  "structuredContent": {
    "available_rooms": [
      {
        "id": 3,
        "name": "Room 215",
        "seats": 12
      }
    ]
  },
  "isError": false
}
```

The MCP server found one available room: Room 215, which seats 12. The line `"isError": false` means the call worked.

The MCP Python SDK sends the list of available rooms in two fields, so Room 215's details appear twice:

- The `structuredContent` field has the list as JSON.
- The `content` field has the same JSON as text, for apps that read only `content`.



**Before you call a tool that changes data, point the MCP server at test data.** A call from the Inspector is real. Calling `book_room` books a room, just as it does when Claude calls it. A test copy of the booking API keeps real bookings safe.

## Find the cause of a failed tool call[](https://academy.claude.com/courses/build-an-mcp-server/test-a-server-in-the-inspector)

When a tool call fails, Claude gets an error message from the MCP server. To read those error messages before a staff member runs into one, the developers make each tool fail on purpose. What the Inspector shows for each failure tells them where to look for the cause.

They break the room booking MCP server in four ways:

1. **A `day` input that isn't a date, such as `tomorrow`.**
   - The Inspector shows an error message that names `day`.
   - The cause is in the error message: `day` should be a valid date.
2. **A booking for a room that doesn't exist, such as room 7.**
   - The Inspector shows the error message that the developers wrote for `book_room`.
   - The cause is in the error message: "No room has the ID 7".
3. **A booking API that's down.**
   - The Inspector shows only "Error executing tool find\_available\_rooms".
   - The cause is in the MCP server's log: "All connection attempts failed".
4. **A typo in the command that starts the MCP server.**
   - The Inspector shows no result, only "Connection closed".
   - The cause is in that command.

In the browser, the Inspector shows the MCP server's log in its Console tab. On the command line, the log appears in the terminal.



**Fix any tool that returns only "Error executing tool".** When the booking API is down, Claude gets just "Error executing tool find\_available\_rooms". That message doesn't give the cause, so Claude can't tell the staff member whether to try again later. [Write error messages for your MCP tools(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/return-errors-claude-can-act-on) shows how to make `find_available_rooms` tell Claude what went wrong.

Quick check

A developer at a delivery company makes an order tracking MCP server fail on purpose. When they call `track_order`, the MCP Inspector shows `isError: true` and only the text "Error executing tool track\_order". Where should they look for the cause?

The MCP server's log  The error message  The command that starts the MCP server

## Test with the protocol version that Claude Code uses[](https://academy.claude.com/courses/build-an-mcp-server/test-a-server-in-the-inspector)

To take Claude's place fully, the developers have to connect the Inspector to the MCP server the way Claude Code connects. MCP has versions, each named by a date. The Inspector and Claude Code don't always use the same one. Recent releases of Claude Code ask each MCP server for the 2026-07-28 version and use it if the MCP server supports it. By default, the Inspector uses the version before that one: 2025-11-25.

The developers test the room booking MCP server again with the 2026-07-28 version, which the Inspector calls "modern". They add `--protocol-era modern` to the command that starts the Inspector:

bash

```
npx @modelcontextprotocol/inspector --protocol-era modern python path/to/server.py
```

The same flag works on the command line, placed after `--cli`. The room booking MCP server returns the same results with both versions.

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/test-a-server-in-the-inspector)

- Call each tool yourself in the MCP Inspector before you connect your MCP server to Claude.
- Read each tool's name and description the way Claude would, because they decide which tool gets called.
- Point your MCP server at test data before you call any tool that changes data.
- Make each tool fail on purpose to see the error message Claude would get.
- When a failed call doesn't say why, look in your MCP server's log.
- Test with the version of MCP that Claude Code uses.

Was this helpful?
