Lesson 13 of 13 · Build an MCP serverKeep long-running MCP tools from timing out

# Keep long-running MCP tools from timing out

Lesson 1310 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Freport-progress-from-a-long-running-tool)

When Claude calls an MCP tool, Claude Code waits for the tool to respond. If the tool takes too long to respond, the tool call times out, and Claude gets an error message instead of a result. You probably treat a large download the same way. If the progress bar keeps moving, you wait. If the bar stops for several minutes, you cancel.

To prevent a timeout, your MCP tool can send progress updates, formally called progress notifications. A progress update is a short message that says how far along the tool is.

For example, a company has an MCP server that lets staff book meeting rooms by asking Claude. The company has 12 rooms, and a tablet by each door shows the day's bookings.

The company's developers wrote the software that runs on the tablets. Each time they improve the software, they need to install the new version on all 12 tablets. So that Claude Code can install each new version for them, the developers added a tool named `install_on_tablets` to the MCP server. The tool works on one tablet at a time, and each installation takes about a minute.

The whole job takes about 12 minutes, but Claude Code waits only five minutes for this tool to respond. Without progress updates, Claude Code ends the tool call before the tool can finish.

With progress updates, the tool sends Claude Code a short message each time a tablet gets the new version. Every message starts the five-minute wait over. Since a message arrives about once a minute, Claude Code keeps waiting until all 12 tablets have the new version.

**To keep a long-running MCP tool from timing out in Claude Code, make the tool send progress updates until its work is done.**



**The company and its MCP server are made up for this course.** There's nothing to download or run. The examples on this page show steps you can take with your own MCP server.

## How long Claude Code waits for a tool to respond[](https://academy.claude.com/courses/build-an-mcp-server/report-progress-from-a-long-running-tool)

Claude Code has a built-in time limit for MCP tools, called the [idle timeout(opens in new tab)](https://code.claude.com/docs/en/mcp). When Claude calls your tool, Claude Code starts a timer. Every time the tool sends a progress update, the timer goes back to zero. If the timer reaches the idle timeout before the tool finishes, Claude Code ends the tool call.

By default, the idle timeout depends on how Claude Code connects to your MCP server:

- **At a URL, over HTTP:** five minutes.
- **On your own computer, over stdio:** 30 minutes.

The idle timeout doesn't limit how long your tool can run in total. The idle timeout limits only how long your tool can go without sending a progress update. In the room booking example, Claude Code connects at a URL, so the limit is five minutes. But `install_on_tablets` can run for 12 minutes because the tool sends a progress update about once a minute.

If a tool does reach the idle timeout, Claude gets an error message like this one, where `300s` means 300 seconds (five minutes):

plaintext

```
MCP server "rooms" tool "install_on_tablets" sent no response or progress for 300s; aborting.
```

## Add progress updates to your tool's code[](https://academy.claude.com/courses/build-an-mcp-server/report-progress-from-a-long-running-tool)

To send progress updates with the MCP Python SDK, make three changes to your tool's code:

1. **Start the function with `async def` instead of `def`.** This change lets your tool send progress updates while the function is still running.
2. **Import `Context`, then add the parameter `ctx: Context`.** This parameter gives your tool a way to send progress updates. You can change the name `ctx`, but the type must be `Context`. The SDK fills in the value, so Claude doesn't have to.
3. **Call `await ctx.report_progress(...)` whenever your tool finishes part of its work.** In the parentheses, put a number that shows how much work is done so far. For example, a tool that copies files could send 1 after the first file, 2 after the second file, and so on. An integer or a decimal works, as long as the number [goes up every time(opens in new tab)](https://py.sdk.modelcontextprotocol.io/handlers/progress/).

Here's `install_on_tablets` with all three changes:

python

```
from mcp.server.mcpserver import Context

@mcp.tool()
async def install_on_tablets(version: str, ctx: Context) -> str:
    """Install a software version on all 12 tablets."""
    for tablet in range(1, 13):  # tablets 1 to 12
        await install(version, tablet)  # takes about a minute
        await ctx.report_progress(tablet)  # send a progress update
    return "All 12 tablets have the new version."
```

The `install_on_tablets` tool installs the new version on one tablet, sends a progress update, and then moves on to the next tablet. Each progress update says how many tablets have the new version so far.



**Don't let a slow function block your progress updates.** If your tool calls a slow function that starts with `def`, import `asyncio` and use `await asyncio.to_thread()`. For example, if `install` started with `def` instead of `async def`, you'd write `await asyncio.to_thread(install, version, tablet)`. Without `asyncio.to_thread()`, your MCP server can't respond until the slow function finishes. Over HTTP, Claude Code waits [only one minute(opens in new tab)](https://code.claude.com/docs/en/mcp) for your MCP server to start responding.

## Choose how often to send progress updates[](https://academy.claude.com/courses/build-an-mcp-server/report-progress-from-a-long-running-tool)

**Send progress updates well under five minutes apart.** Five minutes is the shorter of Claude Code's two default idle timeouts, so your tool won't time out over HTTP or stdio.

You can send a progress update each time your tool finishes part of its work, such as installing the new version on one tablet.

If one part of the work takes several minutes, send progress updates while your tool waits. For example, suppose all 12 tablets got the new version in a single 12-minute installation. Here's how `install_on_tablets` could send a progress update every 30 seconds until the installation is finished:

python

```
import asyncio

# Inside install_on_tablets:
await start_install(version)  # start the installation
seconds = 0
while not await install_finished():  # check whether it's done
    await asyncio.sleep(30)  # wait 30 seconds
    seconds += 30
    await ctx.report_progress(seconds)  # send a progress update
```

Set a maximum time for your tool to wait, too. Otherwise, if the work never finishes, your tool keeps sending progress updates and Claude Code could wait for hours.



**If your tool still times out in Claude Code, check two settings.** Remove `json_response=True` from `mcp.run()`, since that setting turns off progress updates. Then raise any `timeout` value in `.mcp.json`, since that value limits the total time of a tool call.

Quick check

A company's MCP server has a tool named `back_up_databases`, which backs up three databases, one at a time. Each backup takes 10 minutes. The company's developers connect Claude Code to the MCP server at a URL. How can they keep the tool from timing out?

Make the tool send a progress update after each backup  They can't, because the backups take 30 minutes in total  Make the tool send a progress update every minute

## Keep your tool from timing out in the Claude app[](https://academy.claude.com/courses/build-an-mcp-server/report-progress-from-a-long-running-tool)

Claude Code and the Claude app limit your tool in different ways:

- **Claude Code limits the time between progress updates.** Each progress update gives your tool more time.
- **The Claude app limits the total time of a tool call.** For a remote MCP server, the limit is [four minutes(opens in new tab)](https://claude.com/docs/connectors/building) on the web and desktop, so progress updates aren't enough to keep a long tool call running.

To stay within the Claude app's limit, split long work into several tool calls:

1. **Stop before four minutes are up.** Make your tool return a result, even if the work isn't finished.
2. **Tell Claude what's left.** For example, `install_on_tablets` could return this result: "Three of 12 tablets have the new version. Call this tool again to continue."
3. **Skip finished work.** When Claude calls your tool again, make the tool pick up where it stopped.



**If you can't split the work, run it in the background.** Make your tool start the work and immediately return an ID, called a [handle(opens in new tab)](https://academy.claude.com/courses/build-an-mcp-server/keep-state-without-a-session). Then add a second tool that checks whether the work is finished. Claude calls the second tool with the handle.

Quick check

A company's accountants use the Claude app on the web. When they ask Claude to email this month's invoices, Claude calls a tool named `send_invoices`. Sending every invoice takes about 10 minutes, so the tool times out. How can the company's developers fix the tool?

Make the tool send a progress update after each invoice  Make the tool send some invoices, and then return a result that tells Claude to call the tool again for the rest  Make the tool start over from the first invoice whenever Claude calls it again

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/report-progress-from-a-long-running-tool)

- Claude Code ends a tool call if the tool goes too long without sending a progress update or a result.
- Each progress update resets Claude Code's timer, so a tool that keeps sending progress updates has time to finish.
- To send a progress update from your tool, call the MCP Python SDK's `report_progress` method.
- Send progress updates often enough that Claude Code's timer never gets close to the idle timeout.
- The Claude app has its own time limit, so split long work into several shorter tool calls.

Was this helpful?
