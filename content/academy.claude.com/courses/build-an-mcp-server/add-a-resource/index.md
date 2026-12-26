Lesson 8 of 13 · Build an MCP serverAdd a resource to your MCP server

# Add a resource to your MCP server

Lesson 87 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fadd-a-resource)

An MCP server can offer data, such as a document, as a resource. Claude Code and the Claude app show the MCP server's resources in a menu, so a person can pick one and attach it to a message.

A company has an MCP server that lets people book meeting rooms by asking Claude. The company is also planning a spring workshop and needs a room for each talk. The workshop's agenda lists the start and end time of every talk, and the event planners keep it in the company's booking system.

The developers could add an MCP tool that fetches agendas, and Claude would decide when to call that tool. But the person booking the rooms knows exactly what Claude needs and can hand it over. So the developers add the workshop's agenda to the MCP server as a resource.

In Claude Code, the person types `@`, picks the spring workshop agenda from a menu, and writes "Book a room for each talk." The agenda arrives with the message, so Claude knows when each talk starts and ends and can book the rooms.

**To add a resource, write a function that returns the data people will attach, and put `@mcp.resource()` with an address for the resource on the line above it.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## Write a resource with the MCP Python SDK[](https://academy.claude.com/courses/build-an-mcp-server/add-a-resource)

Here's the agenda resource, written with version 2 of the MCP Python SDK:

python

```
@mcp.resource("agenda://spring-workshop", mime_type="text/markdown")
async def spring_workshop_agenda() -> str:
    """Start and end time of each talk at the spring workshop."""
    response = await api.get("/events/spring-workshop/agenda")
    response.raise_for_status()  # stop if the booking system returns an error
    return response.text
```

The line above the function, `@mcp.resource(...)`, turns the function into a resource and gives it two things:

- **An address**, `agenda://spring-workshop`, which every resource needs. Developers call it a URI. Whoever writes the MCP server picks the address, so it doesn't have to match anything in the booking system. [The MCP specification(opens in new tab)](https://modelcontextprotocol.io/specification/2026-07-28/server/resources) says to start the address with something other than `https://`, unless an app could fetch the data straight from the web without the MCP server. The developers picked `agenda://` because the data is an agenda.
- **A MIME type**, `text/markdown`, which is a standard label that tells Claude Code the agenda is written in Markdown.

When someone attaches the agenda, Claude Code asks the MCP server for the resource at that address. The MCP server runs the function, which calls `api.get()` to ask the booking system for the agenda. Then the MCP server sends back the agenda's text with its address and MIME type:

json

```
{
  "uri": "agenda://spring-workshop",
  "mimeType": "text/markdown",
  "text": "# Spring workshop, March 12\n\n- 9:00-10:00 Opening talk\n- 10:30-12:00 Design talk\n- 13:00-14:30 Planning talk\n"
}
```

The function runs every time someone attaches the agenda. So when the planners update the agenda with a talk's new time, the next person who attaches it gets that time.

The `spring_workshop_agenda` function returns only the spring workshop's agenda. For another event, the developers would add another function with its own address.



**Unless your function checks who's asking, only add a resource if everyone who can connect to your MCP server is allowed to see the data it returns.** Without that check, a resource goes to any app that connects to the MCP server and asks for it. If the agenda listed guests' phone numbers, anyone whose app can connect could read those numbers. [Choose a sign-in option for your MCP server(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/choose-how-people-sign-in) explains how to decide who can connect and how OAuth sign-in identifies each person.

With OAuth, your function can [check who's asking(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/authorization/) and refuse anyone who isn't allowed to see the data. Even then, everyone who connects can see the resource's address, name, and description.

To find out who's asking, call `get_access_token()` and read the `subject` field in the result. Don't use `client_id`, which identifies only the app, such as Claude. The `subject` field is `None` by default. So when you add OAuth, make your [`verify_token` method(opens in new tab)](https://py.sdk.modelcontextprotocol.io/run/authorization/) set `subject` to the person's user ID.

## Attach a resource in Claude Code[](https://academy.claude.com/courses/build-an-mcp-server/add-a-resource)

If your MCP server runs on your computer, Claude Code launches it with each session, so after you add the function, start a new Claude Code session. If your MCP server runs elsewhere, deploy the new code. Then type `@`, and the MCP server's resources show up next to your files. Pick one, and Claude Code attaches it to your message.

If your function fails, for example because an API is down, Claude Code sends your message without the resource and doesn't show an error. So after you send the message, check your terminal for a line that starts with `Read MCP resource`. That line means Claude has the resource.

Quick check

The planners update the spring workshop agenda in the booking system, moving the design talk from 10:30 to 11:00. Then someone in Claude Code attaches the agenda. What time does Claude see for the design talk?

10:30, until someone starts a new Claude Code session  10:30, because Claude Code kept the agenda from the last time someone attached it  11:00

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/add-a-resource)

- To add a resource, write a function that returns the data people will attach, such as an agenda, and put `@mcp.resource()` with an address above it.
- Have the function fetch the data from the system that keeps it, such as a booking system, so each person who attaches the resource gets the latest version.
- Unless your function checks who's asking, only add a resource if everyone who can connect to your MCP server is allowed to see the data it returns.
- After you add a resource, start a new Claude Code session or deploy the new code, then type `@` and pick the resource from the menu.

Was this helpful?
