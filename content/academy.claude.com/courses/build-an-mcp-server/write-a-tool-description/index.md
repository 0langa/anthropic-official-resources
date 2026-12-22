Lesson 5 of 13 · Build an MCP serverWrite descriptions for your MCP tools

# Write descriptions for your MCP tools

Lesson 510 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fwrite-a-tool-description)

Claude can call your MCP tools but never sees the code those tools run. Instead, Claude reads each tool's name, description, and inputs. From those alone, Claude chooses a tool and decides what values to give it, such as which day and hour.

To see what that's like, pretend you're Claude. You're connected to a company's MCP server for booking meeting rooms. A staff member tells you, "I need a room with a projector. Six of us are meeting at 2 p.m. tomorrow." You have a tool called `find_available_rooms`. Here's all you know about it:

- **Description:** "Find rooms that are available for one hour and seat enough people."
- **Inputs (the values you give the tool):** `day` (a date), `hour` (a whole number), and `people` (a whole number)

Is this the right tool for finding a room with a projector? And for 2 p.m., do you set `hour` to 2 or 14?

You have to guess. Even worse, if you guess wrong, no error message warns you. As it turns out, the tool doesn't check equipment, and it takes 2 to mean two in the morning. So you could offer the staff member a room with no projector, then book it for two in the morning.

The tool's developer knew that the tool doesn't check equipment and that `hour` uses a 24-hour clock. But the developer didn't think to put either fact in the description. A few more sentences would save Claude from guessing.

**For each tool, write down what it does, when to use it, what it can't do, and which values each input expects.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## Put the tool description in the docstring[](https://academy.claude.com/courses/build-an-mcp-server/write-a-tool-description)

With the MCP Python SDK, you write each tool as a Python function. The SDK builds the tool definition that Claude reads from three parts of that function. Here's the top of `find_available_rooms`:

python

```
@mcp.tool()
async def find_available_rooms(
    day: date, hour: int, people: int = 1
) -> dict[str, Any]:
    """Find rooms that are available for one hour and seat enough people."""
    ...
```

And here are the main parts of the tool definition that the SDK builds from it:

json

```
{
  "name": "find_available_rooms",
  "description": "Find rooms that are available for one hour and seat enough people.",
  "inputSchema": {
    "properties": {
      "day": {"format": "date", "type": "string"},
      "hour": {"type": "integer"},
      "people": {"default": 1, "type": "integer"}
    }
  }
}
```

Each part of the definition comes from one part of the function:

1. The function's name becomes the tool's `name`.
2. The docstring (the text in triple quotes) becomes the `description`.
3. The inputs and their type hints become the `inputSchema`. A type hint, such as `int` in `hour: int`, says what kind of value an input takes.

So the docstring is where you would tell Claude about the tool, such as the fact that it doesn't check equipment. The type hints are where you would tell Claude about each input, such as the 24-hour clock for `hour`. The next two sections show what to write in the tool description and in the description of each input.

## Decide what the tool description should say[](https://academy.claude.com/courses/build-an-mcp-server/write-a-tool-description)

When someone asks Claude for something, Claude reads each tool's description to decide which tool, if any, can help. It's tempting to just say what the tool does and not provide any other information. But a good description tells Claude three things:

- **What it does:** the job the tool performs, such as finding available rooms.
- **When to use it:** the situations where this tool is the right choice, and the ones where Claude should use another tool or none.
- **What it can't do:** the limits Claude can't see for itself, such as information the tool doesn't return.

[Anthropic's guide to defining tools(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) recommends at least three or four sentences per description.

To find what your description is missing, try it against things people are likely to ask Claude. For example, here are three things a staff member might ask. Each one shows a sentence to add to the description of `find_available_rooms`:

1. **"Book me a room for six people."**
   - Claude might call `book_room` first, without the room ID that only `find_available_rooms` provides.
   - Add: `Use this tool to get a valid room ID before calling book_room.`
2. **"Who booked the boardroom at 2 p.m.?"**
   - Claude might call `find_available_rooms`, which shows only rooms that nobody has booked.
   - Add: `Do not use this tool to see who booked a room.`
3. **"Find me a room with a projector."**
   - Claude might assume the rooms that come back have projectors.
   - Add: `It returns each room's ID, name, and seat count but no equipment details.`

With those three sentences added, the docstring reads:

python

```
"""Find rooms that are available for one hour and seat enough people.

Use this tool to get a valid room ID before calling book_room.
Do not use this tool to see who booked a room.
It returns each room's ID, name, and seat count but no equipment details.
"""
```

When a staff member asks for a room with a projector, Claude no longer has to guess. Claude can list the available rooms and explain that the tool doesn't show which ones have projectors.



**In a long description, put the most important facts first.** Claude Code cuts off any tool description that exceeds a [length limit(opens in new tab)](https://code.claude.com/docs/en/mcp), and Claude never sees the rest. A few sentences are well within the limit.

Quick check

An online store's MCP server has a tool with a one-line description: "Search a customer's orders." A customer asks Claude, "What did I order two years ago?" All three sentences below are true of the tool. Which one should you add to the description to help Claude respond?

"It looks through the orders a customer has placed."  "It runs a SQL query on the store's database."  "It does not return orders more than 90 days old."

## Describe each input[](https://academy.claude.com/courses/build-an-mcp-server/write-a-tool-description)

A tool's inputs are the values Claude gives it on each call, such as `day`, `hour`, and `people` for `find_available_rooms`. Each input has a type, the kind of value it takes, such as a date or a whole number. But the type doesn't say how Claude should pick the value. The type hint `hour: int` says only that the hour is a whole number. It doesn't say whether the hours run from 1 to 12 or from 0 to 23, so for 2 p.m. Claude could send 2 or 14.

To fix that, give `hour` a description that says which range it uses. Compare two possible descriptions:

1. **"The hour."** This description repeats the input's name, so 2 p.m. could still be 2 or 14.
2. **"Start hour on a 24-hour clock (2 p.m. is 14)."** A 24-hour clock runs from 0 to 23, and the example shows that 2 p.m. is 14, so Claude has only one choice.

Add the second description to the type hint for `hour`:

python

```
from typing import Annotated
from pydantic import Field

@mcp.tool()
async def find_available_rooms(
    day: date,
    hour: Annotated[
        int, Field(description="Start hour on a 24-hour clock (2 p.m. is 14).")
    ],
    people: int = 1,
) -> dict[str, Any]:
    ...
```

This is how the MCP Python SDK's docs describe an input: wrap the type in `Annotated` and add a `Field`, from the Pydantic library, with a description. The type stays `int`, and Claude sees the description next to it in the tool definition:

json

```
"hour": {
  "description": "Start hour on a 24-hour clock (2 p.m. is 14).",
  "type": "integer"
}
```

You'd describe `day` and `people` the same way. In your own tools, take particular care with inputs that have a unit or a format:

- A `duration` could be in minutes or hours.
- A `price` could be in dollars or cents.
- A `country` could be a name (Germany) or a code (DE).

You can also give an input a minimum (`ge`) and a maximum (`le`), such as 0 and 23 for `hour`. Put both limits in the same `Field` as the description: `Field(ge=0, le=23, description="...")`. Claude then sees the limits in the tool definition, and the SDK rejects any value outside those limits.

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/write-a-tool-description)

- Describe each tool in its docstring, because the docstring becomes the description Claude reads.
- Say what each tool does, when to use it, and what it can't do.
- Describe each input so Claude knows exactly which value to give it.
- Check your descriptions against what people really ask Claude, to find where Claude would have to guess.

Was this helpful?
