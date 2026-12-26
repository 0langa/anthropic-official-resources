Lesson 7 of 13 · Build an MCP serverChoose between MCP tools, resources, and prompts

# Choose between MCP tools, resources, and prompts

Lesson 710 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fchoose-a-tool-a-resource-or-a-prompt)

MCP tools let Claude take actions and fetch data, but an MCP server can also have resources and prompts. A resource is data, such as a document, and a prompt is a saved message.

Claude Code and the Claude app can each connect to your MCP server and ask for a list of everything on it. The tools go to Claude, so a person can ask Claude to use a tool but can't run one like a command. Resources and prompts show up in menus, where the person can attach a resource to a message or send a prompt instead of typing it out.

To see why you'd want more than tools, suppose a company has an MCP server that lets staff book meeting rooms by asking Claude. The MCP server has two tools:

1. `find_available_rooms` lists the rooms that are available at a given time.
2. `book_room` books a room.

The company also keeps an agenda for each of its events, listing the time of every session. A staff member planning the spring workshop wants Claude to book a room for each session. The developers could add a tool that searches the agendas, but then Claude has to work out which agenda the staff member means. The staff member already knows, so the developers add each agenda as a resource.

In the Claude app, the staff member picks the spring workshop agenda from a menu and writes, "Book a room for each session." The agenda arrives with the message, so Claude reads the session times and books the rooms.

**Add tools to your MCP server for what Claude does and looks up, and add resources and prompts for what a person gives Claude.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show choices you can make for your own MCP server.

## How tools, resources, and prompts differ[](https://academy.claude.com/courses/build-an-mcp-server/choose-a-tool-a-resource-or-a-prompt)

The [MCP specification(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/server/index) separates tools, resources, and prompts by who decides to use them. Here's who does what in Claude Code:

- **Claude calls tools.** Claude reads each tool's description and calls the tool when a task needs it.
- **A person attaches resources.** The person types `@` and picks a resource, and Claude Code adds the resource's contents to the message.
- **A person sends prompts.** The person types `/` and picks a prompt from the list of commands, and Claude Code adds the saved message to the conversation. A prompt can also have blanks for short values, such as a date.

There's one exception: Claude can also find and read resources itself, because Claude Code has built-in tools for listing and reading them. But when a person attaches a resource, Claude doesn't have to look for it.



**If Claude shouldn't read something, don't put it in a resource.** If the developers add a list of confidential meetings as a resource, Claude can find that list in Claude Code and show it in a conversation.

To add a resource or a prompt, you write a function in your MCP server's code that returns the data or the message. For example, an agenda's function returns the agenda's current text, so whoever attaches it gets the latest session times. Later lessons show how to [write a resource(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/add-a-resource) and [write a prompt(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/add-a-prompt).

## When to add a tool, a resource, or a prompt[](https://academy.claude.com/courses/build-an-mcp-server/choose-a-tool-a-resource-or-a-prompt)

The right choice depends on what you're adding to your MCP server. Here are four rules of thumb, each with an example from the room booking MCP server:

1. **Add a tool for an action.**
   - Why: A resource is read-only and a prompt is just a message, so neither can change anything.
   - Example: booking a room.
2. **Add a tool for data that Claude looks up during a task.**
   - Why: Claude can call a tool whenever the task needs fresh data, but an attached resource shows the data as it was when the message was sent.
   - Example: the available rooms. Rooms get booked all day, so Claude checks which are available while booking one. That makes `find_available_rooms` a tool, even though it only reads data.
3. **Add a resource for data that a person should be able to attach.**
   - Why: When a person already knows which data Claude needs, picking it from a menu is quicker than describing it or pasting it in. In Claude Code, Claude can also find and read the resource itself.
   - Example: the spring workshop agenda.
4. **Add a prompt for a message that people send often.**
   - Why: People pick the saved message instead of retyping it, so nobody leaves out a detail.
   - Example: a team's weekly message, "Book a room for our team meeting next Monday at 10 a.m." Claude then calls `find_available_rooms` and `book_room`.

If you're torn between a resource and a prompt, ask whether the text is the whole message. The weekly booking message is the whole message, so it's a prompt. The agenda goes along with a message that a staff member writes, so it's a resource.



**An MCP server can also offer skills, which are instructions that Claude loads when a task calls for them.** A skill is similar to a prompt, except that Claude can pick a skill on its own. Skills on MCP servers use a beta extension to MCP and work only in [some apps and plans(opens in new tab)](https://claude.com/docs/connectors/building/skills). The MCP Python SDK's [skills guide(opens in new tab)](https://py.sdk.modelcontextprotocol.io/advanced/skills/) shows how to add a skill.

Quick check

A team keeps a design document for each feature of its product. A developer who starts on a feature knows which document describes it and writes new instructions for Claude Code each time. How should the team's MCP server offer the design documents?

As a tool  As resources  As prompts

## Which apps support resources and prompts[](https://academy.claude.com/courses/build-an-mcp-server/choose-a-tool-a-resource-or-a-prompt)

Not every app supports resources and prompts, so first check which apps will connect to your MCP server:

- **Claude Code and the Claude app** support tools, resources, and prompts.
- **An app you build with the Claude API** can currently use only tools if it connects through the [MCP connector(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector), a beta feature that handles the connection for you.

So if your app uses the MCP connector, add a tool for any data Claude needs.

For example, suppose the company builds its own booking app with the MCP connector. The MCP connector supports only tools, so that app can't use the agenda resources. Instead, the developers add a tool that returns an agenda.

Quick check

A company's MCP server offers its product manuals as resources. The developers build an app with the Claude API to answer customers' questions, and the app reaches the MCP server only through the MCP connector. What should the developers add to the MCP server so that Claude can read the manuals?

An MCP prompt for each manual  Nothing, because Claude can find and read resources itself  A tool that returns a manual

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/choose-a-tool-a-resource-or-a-prompt)

- Add a tool for any action, and for data that Claude looks up during a task.
- Add a resource for data that a person should be able to attach, so nobody has to describe it or paste it in.
- Add a prompt for a message that people send often, so nobody has to retype it.
- If Claude shouldn't read something, don't put it in a resource, because Claude can find and read resources itself in Claude Code.
- If your app reaches your MCP server only through the MCP connector, offer the data Claude needs as a tool.

Was this helpful?
