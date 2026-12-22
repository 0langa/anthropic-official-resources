Lesson 9 of 13 · Build an MCP serverAdd a prompt to your MCP server

# Add a prompt to your MCP server

Lesson 98 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fadd-a-prompt)

An MCP server can offer a saved message as a prompt. Claude Code and the Claude app list an MCP server's prompts in a menu, so people can send a saved message without typing it out.

For example, a company's developers have built an MCP server with two tools, `find_available_rooms` and `book_room`, which Claude can call to find and book meeting rooms. The developers use the MCP server in Claude Code.

The developers hold a team meeting every few weeks, on a different day each time. Before each one, someone sends Claude nearly the same message:

> Find an available room for eight people at 9:00 a.m. on March 1. If no room is available at 9:00, try 10:00, then 11:00. Book the first room you find, and tell me which room and time you booked.

Only the date changes from one meeting to the next, but whoever retypes the rest can easily leave out a step, such as trying 10:00 and 11:00. So the developers save the message on the MCP server as a prompt. To book the next meeting, a developer picks the prompt from Claude Code's list of commands, then types the date. Claude gets the whole message with the date filled in.

**To add a prompt to your MCP server, write a function that returns the message, with a parameter for each part that changes, and put `@mcp.prompt()` on the line above it.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## Add a prompt with the MCP Python SDK[](https://academy.claude.com/courses/build-an-mcp-server/add-a-prompt)

To turn the room booking message into a prompt, the developers copy the message into a function and put a parameter, `day`, where the date was:

python

```
@mcp.prompt()
def book_team_meeting(day: str) -> str:
    """Book the team meeting. Give the day as a date like 2027-03-01."""
    return (
        f"Find an available room for eight people at 9:00 a.m. on {day}. "
        "If no room is available at 9:00, try 10:00, then 11:00. "
        "Book the first room you find, "
        "and tell me which room and time you booked."
    )
```

The line `@mcp.prompt()` turns `book_team_meeting` into a prompt. The MCP Python SDK builds the prompt from three parts of the code:

- **The function's name**, `book_team_meeting`, becomes the prompt's name.
- **The docstring**, the text in triple quotes, becomes the prompt's description. Claude Code shows the description next to the prompt in the list of commands that opens when you type `/`.
- **The parameter** `day` becomes the prompt's argument, an input that a person fills in each time the prompt runs. You can give a parameter a default value so that people can leave it out, but a date has no sensible default. So `day` has none, and a person must give a date.

Suppose a developer picks the prompt in Claude Code and types the date `2027-03-01`. The MCP server then calls `book_team_meeting` with that date, and the function returns this text:

plaintext

```
Find an available room for eight people at 9:00 a.m. on 2027-03-01. If no room is available at 9:00, try 10:00, then 11:00. Book the first room you find, and tell me which room and time you booked.
```

Claude Code puts the text into the conversation as if the developer had typed it. Claude then calls `find_available_rooms` and `book_room` to find and book the room.

## Run a prompt in Claude Code[](https://academy.claude.com/courses/build-an-mcp-server/add-a-prompt)

When you type `/` in Claude Code, its list of commands shows the team meeting prompt as `/rooms:book_team_meeting (MCP)`. Here `rooms` is the name the developers gave the MCP server when connecting it to Claude Code, as shown in [Add an MCP server to Claude Code(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code).

To run the prompt, a developer picks it from the list with the Tab key, which fills in the prompt's full name. Then the developer types the date and presses Enter:

plaintext

```
/mcp__rooms__book_team_meeting 2027-03-01
```

If the developer leaves out the date, Claude Code doesn't run the prompt and replies that the argument `day` is missing.



**After you add a prompt to your MCP server, start a new Claude Code session.** Claude Code asks your MCP server for its list of prompts when a session starts. If your MCP server runs on another computer, such as a company server, deploy the new code before you start the session.

## Keep spaces out of argument values[](https://academy.claude.com/courses/build-an-mcp-server/add-a-prompt)

Claude Code splits whatever the developer types after the prompt at each space, so a value with a space needs quotes around it. Suppose a developer leaves out the quotes:

plaintext

```
/mcp__rooms__book_team_meeting next Monday
```

Claude Code gives `book_team_meeting` only the word `next` and drops `Monday` without a warning. The message then asks for a room on "next", which isn't a date.

So choose arguments whose values have no spaces, such as a date written as `2027-03-01`, and say in the docstring how to write each value. If a value needs several words, ask for them joined with hyphens, such as `design-review`.

Quick check

The developers add a second prompt, `book_room_today`, to the MCP server. The new prompt asks Claude to book a room for eight people later today. The message needs the start time. Which argument should `book_room_today` take?

`time`, such as `2 p.m.`  `hour`, such as `2` for 2 p.m.  `hour`, such as `14` for 2 p.m.

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/add-a-prompt)

- To add a prompt to your MCP server, write a function that returns the message people would otherwise type, with a parameter for each part that changes, and put `@mcp.prompt()` above it.
- After you add a prompt to your MCP server, start a new Claude Code session. Then type `/`, pick the prompt from the list, and type the argument's value, such as the date, after it.
- Choose arguments whose values have no spaces, so people don't need to type quotes.
- Say in the docstring how to write each value, such as `2027-03-01` for a date.

Was this helpful?
