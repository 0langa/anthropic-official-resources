import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"A company has an internal API that staff use to book meeting rooms in the company's offices. The company is building an MCP server so that staff can book rooms by asking Claude. Which tools should the server give Claude?"}),`
`,(0,n.jsx)(r.p,{children:`The developers building the server could give Claude one tool for each of the API's four endpoints. But staff ask Claude for tasks that use more than one endpoint, such as "Find a room for six people at 10 a.m." With one tool per endpoint, Claude would need two tool calls for that one task.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Give Claude one tool for each task, and let that tool call every API endpoint the task needs."})}),`
`,(0,n.jsx)(r.h2,{id:"group-api-endpoints-into-tasks",children:"Group API endpoints into tasks"}),`
`,(0,n.jsx)(r.p,{children:"The room booking API's four endpoints serve two tasks: finding an available room and booking it. So the room booking MCP server would need only two tools:"}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"Endpoint"}),(0,n.jsx)(r.th,{children:"What it does"}),(0,n.jsx)(r.th,{children:"Tool that uses it"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"GET /rooms"})}),(0,n.jsx)(r.td,{children:"Lists rooms"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"find_available_rooms"})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"GET /bookings?day="})}),(0,n.jsx)(r.td,{children:"Lists a day's bookings"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"find_available_rooms"})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"POST /bookings"})}),(0,n.jsx)(r.td,{children:"Adds a booking"}),(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"book_room"})})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"DELETE /bookings/{id}"})}),(0,n.jsx)(r.td,{children:"Cancels a booking"}),(0,n.jsx)(r.td,{children:"None, because neither task needs it"})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:["Keeping finding and booking in separate tools means staff don't have to confirm every search. In chat, if Claude is in Manual mode, it asks the person using Claude to confirm before it uses a tool. The person can choose to always allow a tool that only reads data, such as ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),", and still confirm each booking. With one tool for both, always allowing searches would allow bookings too."]}),`
`,(0,n.jsx)(o,{question:`A recipe website has an API with three endpoints. One searches recipes by keyword, one gets a recipe's cooking time, and one saves a recipe to a person's list. People ask Claude things like "Find a vegetarian dinner that takes under 30 minutes and save it." Which tools should the website's MCP server give Claude?`,options:[{label:"One tool for each endpoint",feedback:"Claude would search and then check each result's cooking time, so finding one quick recipe would take several tool calls."},{label:"A tool that finds quick recipes and a tool that saves one",correct:!0,feedback:"Right: each task gets one tool. The tool that finds recipes only reads data, so in Manual mode, the person can always allow it and still confirm each save."},{label:"One tool that finds a quick recipe and saves it",feedback:"That tool changes data, so the person might have to confirm every search."}]}),`
`,(0,n.jsx)(r.h2,{id:"set-up-an-mcp-server-in-python",children:"Set up an MCP server in Python"}),`
`,(0,n.jsxs)(r.p,{children:["To build your own MCP server, first install the ",(0,n.jsx)(r.a,{href:"https://github.com/modelcontextprotocol/python-sdk",children:"MCP Python SDK"}),", the official Python library for MCP. Run this command in a new virtual environment with Python 3.11 or later:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`pip install "mcp[cli]"
`})}),`
`,(0,n.jsxs)(r.p,{children:["Next, create a file named ",(0,n.jsx)(r.code,{children:"server.py"}),". Here is that file for the room booking MCP server, with no tools yet:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from datetime import date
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
`})}),`
`,(0,n.jsxs)(r.p,{children:["The line ",(0,n.jsx)(r.code,{children:'mcp = MCPServer("rooms")'})," creates the MCP server, and ",(0,n.jsx)(r.code,{children:"mcp.run()"})," starts the MCP server. You'll use the ",(0,n.jsx)(r.code,{children:"mcp"})," variable and the imports at the top of the file to write your tools."]}),`
`,(0,n.jsxs)(r.p,{children:["The room booking API is fictional, so you can't run the tools in this lesson. For an example that you can run, see the SDK's ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/get-started/first-steps/",children:"getting started guide"}),"."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["If an older tutorial uses ",(0,n.jsx)(r.code,{children:"FastMCP"}),", use the setup code in this lesson instead."]})," The SDK renamed ",(0,n.jsx)(r.code,{children:"FastMCP"})," to ",(0,n.jsx)(r.code,{children:"MCPServer"})," in version 2, so the old import no longer works."]})}),`
`,(0,n.jsx)(r.h2,{id:"write-a-tool-with-the-mcp-python-sdk",children:"Write a tool with the MCP Python SDK"}),`
`,(0,n.jsxs)(r.p,{children:["When you use the MCP Python SDK, you write each tool as a Python function and put ",(0,n.jsx)(r.code,{children:"@mcp.tool()"})," on the line above it. Here is the top of ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),", written with version 2 of the SDK:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`@mcp.tool(annotations=ToolAnnotations(read_only_hint=True))
async def find_available_rooms(
    day: date, hour: int, people: int = 1
) -> dict[str, Any]:
    """Find rooms that are available for one hour and seat enough people."""
`})}),`
`,(0,n.jsx)(r.p,{children:"The rest of the function calls the made-up booking API and returns the available rooms."}),`
`,(0,n.jsx)(r.p,{children:"Claude never sees this code. Claude gets a tool definition that the SDK builds from the function. Here are the definition's main parts:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json","data-wrap":"",children:`{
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
`})}),`
`,(0,n.jsxs)(r.p,{children:["The function's name became the tool's name, and the docstring became the description. The input schema lists the inputs Claude can send and their types. The SDK took those types from the type hints, such as ",(0,n.jsx)(r.code,{children:"int"})," in ",(0,n.jsx)(r.code,{children:"hour: int"}),". Claude relies on the name, description and input schema to call the tool correctly, so each one needs to be clear."]}),`
`,(0,n.jsxs)(r.p,{children:["Claude must always send ",(0,n.jsx)(r.code,{children:"day"})," and ",(0,n.jsx)(r.code,{children:"hour"}),", because they have no default value. Claude can leave out ",(0,n.jsx)(r.code,{children:"people"}),", which then defaults to 1."]}),`
`,(0,n.jsxs)(r.p,{children:["When Claude asks for a room for six people at 10 a.m., ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," returns this result:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`{"available_rooms": [{"id": 3, "name": "Room 215", "seats": 12}]}
`})}),`
`,(0,n.jsxs)(r.p,{children:["The API's ",(0,n.jsx)(r.code,{children:"GET /rooms"})," endpoint also returns each room's floor and cost center, but the tool leaves them out. Everything a tool returns goes into Claude's context, so fields that Claude doesn't need only take up space."]}),`
`,(0,n.jsx)(r.h2,{id:"log-messages-from-a-local-mcp-server",children:"Log messages from a local MCP server"}),`
`,(0,n.jsxs)(r.p,{children:["While building a tool, you might be tempted to add ",(0,n.jsx)(r.code,{children:"print()"})," to see what the tool is doing. On a local MCP server, you usually won't see the printed text."]}),`
`,(0,n.jsxs)(r.p,{children:["Calling ",(0,n.jsx)(r.code,{children:"mcp.run()"})," starts the server over stdio, short for standard input and output. That means an app such as Claude Code starts the server as a program on the same computer. Claude Code then sends the server messages through the server's standard input. The server answers through its standard output, which is where ",(0,n.jsx)(r.code,{children:"print()"})," writes."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"So on a stdio server, only MCP messages can go to standard output."})," That output goes to Claude Code instead of your terminal, which is why you don't see the printed text."]}),`
`,(0,n.jsxs)(r.p,{children:["Log with Python's ",(0,n.jsx)(r.code,{children:"logging"})," module instead. The module writes each line right away to standard error, a separate output that apps can show you as the server's log:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import logging

logger = logging.getLogger(__name__)

# Inside a tool:
logger.info("Searching rooms")  # goes to standard error right away
print("Searching rooms")        # doesn't show up while the server runs
`})}),`
`,(0,n.jsx)(r.h2,{id:"add-a-tool-that-changes-data",children:"Add a tool that changes data"}),`
`,(0,n.jsx)(r.p,{children:"Booking a room is riskier than finding one. Suppose the booking API saves the booking and then times out before it replies. The tool doesn't receive a reply and treats the call as failed, but the room is booked. If Claude then tries again, the person ends up with two bookings."}),`
`,(0,n.jsx)(r.p,{children:"To guard against problems like this, any tool that changes data needs three things:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"An error message that tells Claude not to retry."})," When the API doesn't reply, ",(0,n.jsx)(r.code,{children:"book_room"})," can't tell whether the booking went through. So the error message from ",(0,n.jsx)(r.code,{children:"book_room"})," says the booking may or may not have gone through. The error message also asks Claude not to try again and to have the person check."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A real error."})," Raising ",(0,n.jsx)(r.code,{children:"ToolError"})," marks the result as failed. A message returned as a plain string would come back as a successful result."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Annotations that say it changes data."})," Annotations are hints for the Claude app or any other app that connects to your MCP server. ",(0,n.jsx)(r.code,{children:"read_only_hint=False"})," tells the app that the tool changes data, so the app may ask the person to confirm each booking. ",(0,n.jsx)(r.code,{children:"destructive_hint=False"})," says the tool only adds new data. A tool that edits or deletes existing data would get ",(0,n.jsx)(r.code,{children:"destructive_hint=True"}),"."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Here is how ",(0,n.jsx)(r.code,{children:"book_room"})," does all three, with the call to the API left out:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`@mcp.tool(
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
`})}),`
`,(0,n.jsx)(r.p,{children:"A status code of 500 or higher means the API failed, possibly after saving the booking, so Claude shouldn't retry. A 404 means the room doesn't exist. In that case, nothing was booked, so Claude can safely try again with the right ID."}),`
`,(0,n.jsxs)(i,{type:"note",children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Annotations help an app decide when to ask the person using Claude to confirm, and the server's own checks keep each tool safe to use."})," The app reads annotations as hints about what a tool does, and nothing makes a tool match its hints. And depending on the person's settings, the app might not ask the person to confirm, even when a tool changes data. So every tool still needs the protections in the next section."]}),(0,n.jsxs)(r.p,{children:["You can make Claude Code ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/mcp#require-approval-for-a-specific-tool",children:"ask the person to confirm every call to a specific tool"}),", such as ",(0,n.jsx)(r.code,{children:"book_room"}),". For that tool, add ",(0,n.jsx)(r.code,{children:'meta={"anthropic/requiresUserInteraction": True}'})," as an argument to ",(0,n.jsx)(r.code,{children:"@mcp.tool()"}),"."]})]}),`
`,(0,n.jsx)(o,{question:"A food delivery company's MCP server has a `place_order` tool that runs after the person confirms the order. The company's API times out while the tool is placing an order. Which reply from `place_order` keeps the person safest?",options:[{label:'An error saying "The order failed. Try again."',feedback:"The order may have been placed before the timeout, so a retry could place it twice."},{label:`An error saying "The order may or may not have gone through. Don't retry. Ask the person to check."`,correct:!0,feedback:"Right: Claude doesn't place the order again, and the person can check whether it went through."},{label:'A plain string saying "The request timed out."',feedback:"A plain string comes back as a successful result. It also doesn't tell Claude that the order may have gone through."}]}),`
`,(0,n.jsx)(r.h2,{id:"secure-an-mcp-server-before-real-users-connect",children:"Secure an MCP server before real users connect"}),`
`,(0,n.jsxs)(r.p,{children:["The room booking MCP server now works on a developer's computer. Before staff start using it, the server needs four protections that the ",(0,n.jsx)(r.a,{href:"https://modelcontextprotocol.io/specification/2026-07-28/server/tools#security-considerations",children:"MCP specification"})," requires of every server:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Validate inputs."})," Type hints such as ",(0,n.jsx)(r.code,{children:"int"})," check only types, so the server would accept hour 99. To accept only hours 0 to 23, replace ",(0,n.jsx)(r.code,{children:"hour: int"})," with ",(0,n.jsx)(r.code,{children:"hour: Annotated[int, Field(ge=0, le=23)]"}),". The ",(0,n.jsx)(r.code,{children:"ge"})," value is the minimum, and the ",(0,n.jsx)(r.code,{children:"le"})," value is the maximum. Import ",(0,n.jsx)(r.code,{children:"Annotated"})," from ",(0,n.jsx)(r.code,{children:"typing"})," and ",(0,n.jsx)(r.code,{children:"Field"})," from ",(0,n.jsx)(r.code,{children:"pydantic"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Control access."})," Only people allowed to book rooms should be able to book them."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Rate limit tool calls."})," One caller shouldn't be able to book every room."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Sanitize outputs."})," A room name from the API shouldn't be able to pass instructions to Claude."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"If the API needs a key, keep the key in an environment variable that the server reads. A key in committed code, a URL or a log can leak."}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Give Claude one tool for each task, and let that tool call every API endpoint the task needs."}),`
`,(0,n.jsx)(r.li,{children:"Put reading and changing data in separate tools, so in Manual mode, the person using Claude can always allow lookups and still confirm changes."}),`
`,(0,n.jsx)(r.li,{children:"Write each tool's name, docstring and type hints with Claude in mind, because Claude never sees the code."}),`
`,(0,n.jsx)(r.li,{children:"Return only the fields Claude needs, because everything a tool returns goes into Claude's context."}),`
`,(0,n.jsxs)(r.li,{children:["On a stdio server, log with ",(0,n.jsx)(r.code,{children:"logging"})," instead of ",(0,n.jsx)(r.code,{children:"print()"})," because only MCP messages can go to standard output."]}),`
`,(0,n.jsx)(r.li,{children:"When a tool that changes data can't tell whether the change went through, say so in the error message and ask Claude not to retry."}),`
`,(0,n.jsx)(r.li,{children:"Give every tool annotations that say whether it changes data, so an app that connects to your MCP server can decide when to ask the person using Claude to confirm."}),`
`,(0,n.jsx)(r.li,{children:"Before real users connect, make the server validate inputs, control access, rate limit tool calls and sanitize outputs."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};