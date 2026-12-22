import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When Claude calls an MCP tool, Claude Code waits for the tool to respond. If the tool takes too long to respond, the tool call times out, and Claude gets an error message instead of a result. You probably treat a large download the same way. If the progress bar keeps moving, you wait. If the bar stops for several minutes, you cancel."}),`
`,(0,n.jsx)(r.p,{children:"To prevent a timeout, your MCP tool can send progress updates, formally called progress notifications. A progress update is a short message that says how far along the tool is."}),`
`,(0,n.jsx)(r.p,{children:"For example, a company has an MCP server that lets staff book meeting rooms by asking Claude. The company has 12 rooms, and a tablet by each door shows the day's bookings."}),`
`,(0,n.jsxs)(r.p,{children:["The company's developers wrote the software that runs on the tablets. Each time they improve the software, they need to install the new version on all 12 tablets. So that Claude Code can install each new version for them, the developers added a tool named ",(0,n.jsx)(r.code,{children:"install_on_tablets"})," to the MCP server. The tool works on one tablet at a time, and each installation takes about a minute."]}),`
`,(0,n.jsx)(r.p,{children:"The whole job takes about 12 minutes, but Claude Code waits only five minutes for this tool to respond. Without progress updates, Claude Code ends the tool call before the tool can finish."}),`
`,(0,n.jsx)(r.p,{children:"With progress updates, the tool sends Claude Code a short message each time a tablet gets the new version. Every message starts the five-minute wait over. Since a message arrives about once a minute, Claude Code keeps waiting until all 12 tablets have the new version."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To keep a long-running MCP tool from timing out in Claude Code, make the tool send progress updates until its work is done."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show steps you can take with your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"how-long-claude-code-waits-for-a-tool-to-respond",children:"How long Claude Code waits for a tool to respond"}),`
`,(0,n.jsxs)(r.p,{children:["Claude Code has a built-in time limit for MCP tools, called the ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/mcp#time-limits-on-mcp-tool-calls",children:"idle timeout"}),". When Claude calls your tool, Claude Code starts a timer. Every time the tool sends a progress update, the timer goes back to zero. If the timer reaches the idle timeout before the tool finishes, Claude Code ends the tool call."]}),`
`,(0,n.jsx)(r.p,{children:"By default, the idle timeout depends on how Claude Code connects to your MCP server:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"At a URL, over HTTP:"})," five minutes."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"On your own computer, over stdio:"})," 30 minutes."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["The idle timeout doesn't limit how long your tool can run in total. The idle timeout limits only how long your tool can go without sending a progress update. In the room booking example, Claude Code connects at a URL, so the limit is five minutes. But ",(0,n.jsx)(r.code,{children:"install_on_tablets"})," can run for 12 minutes because the tool sends a progress update about once a minute."]}),`
`,(0,n.jsxs)(r.p,{children:["If a tool does reach the idle timeout, Claude gets an error message like this one, where ",(0,n.jsx)(r.code,{children:"300s"})," means 300 seconds (five minutes):"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`MCP server "rooms" tool "install_on_tablets" sent no response or progress for 300s; aborting.
`})}),`
`,(0,n.jsx)(r.h2,{id:"add-progress-updates-to-your-tools-code",children:"Add progress updates to your tool's code"}),`
`,(0,n.jsx)(r.p,{children:"To send progress updates with the MCP Python SDK, make three changes to your tool's code:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["Start the function with ",(0,n.jsx)(r.code,{children:"async def"})," instead of ",(0,n.jsx)(r.code,{children:"def"}),"."]})," This change lets your tool send progress updates while the function is still running."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["Import ",(0,n.jsx)(r.code,{children:"Context"}),", then add the parameter ",(0,n.jsx)(r.code,{children:"ctx: Context"}),"."]})," This parameter gives your tool a way to send progress updates. You can change the name ",(0,n.jsx)(r.code,{children:"ctx"}),", but the type must be ",(0,n.jsx)(r.code,{children:"Context"}),". The SDK fills in the value, so Claude doesn't have to."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["Call ",(0,n.jsx)(r.code,{children:"await ctx.report_progress(...)"})," whenever your tool finishes part of its work."]})," In the parentheses, put a number that shows how much work is done so far. For example, a tool that copies files could send 1 after the first file, 2 after the second file, and so on. An integer or a decimal works, as long as the number ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/handlers/progress/",children:"goes up every time"}),"."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Here's ",(0,n.jsx)(r.code,{children:"install_on_tablets"})," with all three changes:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from mcp.server.mcpserver import Context

@mcp.tool()
async def install_on_tablets(version: str, ctx: Context) -> str:
    """Install a software version on all 12 tablets."""
    for tablet in range(1, 13):  # tablets 1 to 12
        await install(version, tablet)  # takes about a minute
        await ctx.report_progress(tablet)  # send a progress update
    return "All 12 tablets have the new version."
`})}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.code,{children:"install_on_tablets"})," tool installs the new version on one tablet, sends a progress update, and then moves on to the next tablet. Each progress update says how many tablets have the new version so far."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Don't let a slow function block your progress updates."})," If your tool calls a slow function that starts with ",(0,n.jsx)(r.code,{children:"def"}),", import ",(0,n.jsx)(r.code,{children:"asyncio"})," and use ",(0,n.jsx)(r.code,{children:"await asyncio.to_thread()"}),". For example, if ",(0,n.jsx)(r.code,{children:"install"})," started with ",(0,n.jsx)(r.code,{children:"def"})," instead of ",(0,n.jsx)(r.code,{children:"async def"}),", you'd write ",(0,n.jsx)(r.code,{children:"await asyncio.to_thread(install, version, tablet)"}),". Without ",(0,n.jsx)(r.code,{children:"asyncio.to_thread()"}),", your MCP server can't respond until the slow function finishes. Over HTTP, Claude Code waits ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/mcp#time-limits-on-mcp-tool-calls",children:"only one minute"})," for your MCP server to start responding."]})}),`
`,(0,n.jsx)(r.h2,{id:"choose-how-often-to-send-progress-updates",children:"Choose how often to send progress updates"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Send progress updates well under five minutes apart."})," Five minutes is the shorter of Claude Code's two default idle timeouts, so your tool won't time out over HTTP or stdio."]}),`
`,(0,n.jsx)(r.p,{children:"You can send a progress update each time your tool finishes part of its work, such as installing the new version on one tablet."}),`
`,(0,n.jsxs)(r.p,{children:["If one part of the work takes several minutes, send progress updates while your tool waits. For example, suppose all 12 tablets got the new version in a single 12-minute installation. Here's how ",(0,n.jsx)(r.code,{children:"install_on_tablets"})," could send a progress update every 30 seconds until the installation is finished:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import asyncio

# Inside install_on_tablets:
await start_install(version)  # start the installation
seconds = 0
while not await install_finished():  # check whether it's done
    await asyncio.sleep(30)  # wait 30 seconds
    seconds += 30
    await ctx.report_progress(seconds)  # send a progress update
`})}),`
`,(0,n.jsx)(r.p,{children:"Set a maximum time for your tool to wait, too. Otherwise, if the work never finishes, your tool keeps sending progress updates and Claude Code could wait for hours."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"If your tool still times out in Claude Code, check two settings."})," Remove ",(0,n.jsx)(r.code,{children:"json_response=True"})," from ",(0,n.jsx)(r.code,{children:"mcp.run()"}),", since that setting turns off progress updates. Then raise any ",(0,n.jsx)(r.code,{children:"timeout"})," value in ",(0,n.jsx)(r.code,{children:".mcp.json"}),", since that value limits the total time of a tool call."]})}),`
`,(0,n.jsx)(o,{question:"A company's MCP server has a tool named `back_up_databases`, which backs up three databases, one at a time. Each backup takes 10 minutes. The company's developers connect Claude Code to the MCP server at a URL. How can they keep the tool from timing out?",options:[{label:"Make the tool send a progress update after each backup",feedback:"The first progress update would arrive after 10 minutes, but Claude Code ends the tool call after five."},{label:"They can't, because the backups take 30 minutes in total",feedback:"The tool can run for longer than five minutes in total, as long as the tool keeps sending progress updates."},{label:"Make the tool send a progress update every minute",correct:!0,feedback:"Right: Claude Code's timer goes back to zero every minute, so the timer never reaches five minutes."}]}),`
`,(0,n.jsx)(r.h2,{id:"keep-your-tool-from-timing-out-in-the-claude-app",children:"Keep your tool from timing out in the Claude app"}),`
`,(0,n.jsx)(r.p,{children:"Claude Code and the Claude app limit your tool in different ways:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Claude Code limits the time between progress updates."})," Each progress update gives your tool more time."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The Claude app limits the total time of a tool call."})," For a remote MCP server, the limit is ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/connectors/building#design-within-the-size-and-timeout-limits",children:"four minutes"})," on the web and desktop, so progress updates aren't enough to keep a long tool call running."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"To stay within the Claude app's limit, split long work into several tool calls:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Stop before four minutes are up."})," Make your tool return a result, even if the work isn't finished."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Tell Claude what's left."})," For example, ",(0,n.jsx)(r.code,{children:"install_on_tablets"}),' could return this result: "Three of 12 tablets have the new version. Call this tool again to continue."']}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Skip finished work."})," When Claude calls your tool again, make the tool pick up where it stopped."]}),`
`]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"If you can't split the work, run it in the background."})," Make your tool start the work and immediately return an ID, called a ",(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/keep-state-without-a-session",children:"handle"}),". Then add a second tool that checks whether the work is finished. Claude calls the second tool with the handle."]})}),`
`,(0,n.jsx)(o,{question:"A company's accountants use the Claude app on the web. When they ask Claude to email this month's invoices, Claude calls a tool named `send_invoices`. Sending every invoice takes about 10 minutes, so the tool times out. How can the company's developers fix the tool?",options:[{label:"Make the tool send a progress update after each invoice",feedback:"Progress updates prevent timeouts in Claude Code, but the Claude app has its own four-minute limit."},{label:"Make the tool send some invoices, and then return a result that tells Claude to call the tool again for the rest",correct:!0,feedback:"Right: each tool call can finish before the Claude app's time limit."},{label:"Make the tool start over from the first invoice whenever Claude calls it again",feedback:"The tool would time out every time, and some customers would get the same invoice twice."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Claude Code ends a tool call if the tool goes too long without sending a progress update or a result."}),`
`,(0,n.jsx)(r.li,{children:"Each progress update resets Claude Code's timer, so a tool that keeps sending progress updates has time to finish."}),`
`,(0,n.jsxs)(r.li,{children:["To send a progress update from your tool, call the MCP Python SDK's ",(0,n.jsx)(r.code,{children:"report_progress"})," method."]}),`
`,(0,n.jsx)(r.li,{children:"Send progress updates often enough that Claude Code's timer never gets close to the idle timeout."}),`
`,(0,n.jsx)(r.li,{children:"The Claude app has its own time limit, so split long work into several shorter tool calls."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};