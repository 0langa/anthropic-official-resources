import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When Claude calls several of your MCP server's tools in a row, one tool often needs something that another tool made. Older versions of MCP put a series of tool calls into one group, called an MCP session. But the current version has no MCP sessions, so your MCP server needs another way to tell which tool calls belong together."}),`
`,(0,n.jsx)(r.p,{children:"A coat check solves the same problem. You hand over your coat and get a ticket. Later, you hand back the ticket, and the attendant finds your coat."}),`
`,(0,n.jsxs)(r.p,{children:["For example, a company has an MCP server that lets staff book meeting rooms by asking Claude. Some events need several rooms, such as a team offsite with a main room and two breakout rooms. Staff often add the rooms one at a time, over several days. The ",(0,n.jsx)(r.code,{children:"create_event"})," tool starts planning an event. The ",(0,n.jsx)(r.code,{children:"add_room"})," tool books a room for an event."]}),`
`,(0,n.jsx)(r.p,{children:"Here's what happens when a staff member named Ana plans a team offsite:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["Ana asks Claude to start planning the offsite, and Claude calls ",(0,n.jsx)(r.code,{children:"create_event"}),"."]}),`
`,(0,n.jsx)(r.li,{children:"The MCP server saves the new event and gives Claude an ID for the event."}),`
`,(0,n.jsx)(r.li,{children:"Ana asks Claude to add room 3 for Monday at 10 a.m."}),`
`,(0,n.jsxs)(r.li,{children:["Claude calls ",(0,n.jsx)(r.code,{children:"add_room"})," and hands back the ID. The MCP server finds Ana's offsite and books room 3 for the offsite."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.a,{href:"https://modelcontextprotocol.io/specification/2026-07-28/server/tools#stateful-tools",children:"MCP specification"})," calls this ID a handle."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"You change your code in two places. In the tool that creates a new record, such as an event, return a handle. In each tool that reads or changes the record, add the handle as an input."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show steps you can take with your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"what-goes-wrong-without-a-handle",children:"What goes wrong without a handle"}),`
`,(0,n.jsx)(r.p,{children:"With OAuth sign-in, your MCP server knows which person is using Claude. But OAuth doesn't tell the MCP server which event the person means. If Ana is planning two events, her request to add a room could be for either event."}),`
`,(0,n.jsx)(r.p,{children:"So without a handle, the MCP server has to guess. Suppose the MCP server picks the person's most recent event by default. Here's how that default goes wrong:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Ana starts planning a team offsite."}),`
`,(0,n.jsx)(r.li,{children:"Ana starts planning a client workshop."}),`
`,(0,n.jsx)(r.li,{children:"Ana asks Claude to add room 3 to the offsite. The most recent event is the workshop, so the MCP server adds room 3 to the workshop."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Ana wanted room 3 for the offsite, but the room went to the workshop."}),`
`,(0,n.jsx)(r.p,{children:"Looking up the event by name can fail too, because two events can have the same name."}),`
`,(0,n.jsx)(r.p,{children:"A handle fixes both problems. Each event gets its own handle, and the handle never changes. Claude knows from the chat which event Ana means, so Claude sends the handle for that event."}),`
`,(0,n.jsx)(o,{question:"A print shop's MCP server lets customers put together photo print orders by asking Claude, then check out themselves. The `start_order` tool begins an order, and the `add_photo` tool adds a photo to an order. A customer can have several unfinished orders. What should `add_photo` use to find the right order?",options:[{label:"The customer's most recent order",feedback:"The customer might want the photo in an older order."},{label:"The name of the customer who is asking",feedback:"A customer can have several orders, so a name doesn't say which order the photo belongs to."},{label:"An ID created when the order began",correct:!0,feedback:"Right: `start_order` returns the ID as a handle, which matches exactly one order."}]}),`
`,(0,n.jsx)(r.h2,{id:"add-handles-to-your-mcp-servers-tools",children:"Add handles to your MCP server's tools"}),`
`,(0,n.jsxs)(r.p,{children:["To add a handle, make two changes. In the room booking MCP server, the handle is named ",(0,n.jsx)(r.code,{children:"event_id"}),":"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["In ",(0,n.jsx)(r.code,{children:"create_event"}),", generate a unique ",(0,n.jsx)(r.code,{children:"event_id"}),". Save the new event under that ID, and return the ID to Claude."]}),`
`,(0,n.jsxs)(r.li,{children:["Give ",(0,n.jsx)(r.code,{children:"add_room"})," an ",(0,n.jsx)(r.code,{children:"event_id"})," input. When Claude calls ",(0,n.jsx)(r.code,{children:"add_room"}),", use the ",(0,n.jsx)(r.code,{children:"event_id"})," to find the event."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Here's the simplest version of the two tools:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import uuid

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
`})}),`
`,(0,n.jsxs)(r.p,{children:["The text in triple quotes is each tool's description. The two descriptions tell Claude which tool returns the ",(0,n.jsx)(r.code,{children:"event_id"})," and which tool takes the ",(0,n.jsx)(r.code,{children:"event_id"})," as an input."]}),`
`,(0,n.jsxs)(r.p,{children:["When Ana starts planning the offsite, ",(0,n.jsx)(r.code,{children:"create_event"})," returns a result like this one:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json","data-wrap":"",children:`{"event_id": "7106843b-7d69-4e36-a6c6-1a29a8ff2e0b"}
`})}),`
`,(0,n.jsxs)(r.p,{children:["This result stays in Claude's conversation with Ana. When Ana adds a room to the offsite, Claude reads the ",(0,n.jsx)(r.code,{children:"event_id"})," from the conversation and sends the ",(0,n.jsx)(r.code,{children:"event_id"})," to ",(0,n.jsx)(r.code,{children:"add_room"}),"."]}),`
`,(0,n.jsxs)(r.p,{children:["If Ana starts a new conversation, Claude doesn't have the ",(0,n.jsx)(r.code,{children:"event_id"}),". The offsite is still saved on your MCP server, though. So add a tool that lists the signed-in person's events and their IDs. Then Claude can find the offsite's ",(0,n.jsx)(r.code,{children:"event_id"})," in the new conversation."]}),`
`,(0,n.jsx)(r.h2,{id:"rules-for-handles-on-a-real-mcp-server",children:"Rules for handles on a real MCP server"}),`
`,(0,n.jsx)(r.p,{children:"When you host a real MCP server that uses handles, follow three rules:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Save what your tools create in a shared database."})," Anything your MCP server keeps in memory is lost when the server restarts. And if you run ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/deploy/",children:"several copies of your MCP server"})," to serve more people, the next tool call might go to a different copy. So keep everything in one database that all copies share."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"If handles expire, tell Claude when."})," If your MCP server deletes unfinished records after a set time, put the time limit in the description of the tool that returns the handle, so Claude can tell people how long they have. If Claude sends a handle that has expired or matches nothing, reply with an error message that says what to do next."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Check who may use each handle."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["If people sign in to your MCP server with their own accounts, save who may use each handle. That might be only the creator, or everyone on a team. Then refuse any request from a person who isn't on that list. To find out which person sent a request, use the ",(0,n.jsx)(r.code,{children:"subject"})," field of the OAuth access token that comes with the request. Until you set that field, ",(0,n.jsx)(r.code,{children:"subject"})," is ",(0,n.jsx)(r.code,{children:"None"})," for everyone. ",(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/add-a-resource#write-a-resource-with-the-mcp-python-sdk",children:"Add a resource to your MCP server"})," explains how to set and read the field."]}),`
`,(0,n.jsxs)(r.li,{children:["If people don't have their own accounts, anyone who has a handle can use it. Generate handles that are hard to guess, as ",(0,n.jsx)(r.code,{children:"uuid.uuid4()"})," does, and set a time limit."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i,{type:"note",children:[(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["If you run several copies of your MCP server, use a shared database and add ",(0,n.jsx)(r.code,{children:"stateless_http=True"})," to ",(0,n.jsx)(r.code,{children:"mcp.run()"}),"."]})," Without that setting, an app on an ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/legacy-clients/",children:"older version of MCP"}),' starts an MCP session that exists on only one copy. So a tool call that reaches a different copy fails with a "Session not found" error.']}),(0,n.jsx)(r.p,{children:"The setting prevents that error by turning off MCP sessions. As a result, apps on an older version of MCP lose a few features, such as canceling a running tool."}),(0,n.jsxs)(r.p,{children:["If your code ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/handlers/elicitation/",children:"pauses a tool to ask the person a question"}),", you need a different setup:"]}),(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Don't add ",(0,n.jsx)(r.code,{children:"stateless_http=True"}),". The setting would make that tool fail in apps on an older version of MCP. Instead, set up ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/deploy/#workers-and-who-has-to-be-sticky",children:"sticky sessions"})," where you host your MCP server, so every request in an MCP session goes to the same copy."]}),`
`,(0,n.jsxs)(r.li,{children:["Ask with a ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/handlers/elicitation/#ask-with-a-resolver",children:"resolver"}),", which is a function you write that returns the question. Even if you run only one copy, don't use the SDK's ",(0,n.jsx)(r.code,{children:"ctx.elicit()"})," method, which fails in Claude Code and other apps on the current version of MCP."]}),`
`,(0,n.jsxs)(r.li,{children:["Give every copy of your MCP server ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/deploy/#requeststate-across-workers",children:"the same secret key"}),", using the SDK's ",(0,n.jsx)(r.code,{children:"request_state_security"})," setting. Otherwise, the tool fails when one copy asks the question and a different copy gets the answer."]}),`
`]})]}),`
`,(0,n.jsx)(o,{question:"An online store's MCP server keeps each shopping cart in memory for 24 hours and returns a `cart_id`. The store runs three copies of the MCP server. Seconds after Claude creates a cart, the `add_item` tool sometimes reports that no cart matches the `cart_id`. What should the store's developers change?",options:[{label:"Give each cart a longer time limit",feedback:"The cart goes missing within seconds, long before 24 hours are up."},{label:"Move the carts to one shared database",correct:!0,feedback:"Right: the call to `add_item` went to a copy of the MCP server that didn't have the cart in its memory."},{label:"Tell Claude to call `add_item` again",feedback:"The second call might go to the wrong copy of the MCP server too."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Return a handle from each tool that creates a new record, such as a cart or an event."}),`
`,(0,n.jsx)(r.li,{children:"Add the handle as an input to each tool that reads or changes the record."}),`
`,(0,n.jsx)(r.li,{children:"Save what your tools create in a shared database when you host your MCP server."}),`
`,(0,n.jsx)(r.li,{children:"If handles expire, put the time limit in the tool's description."}),`
`,(0,n.jsx)(r.li,{children:"If people sign in, save who may use each handle and refuse requests from anyone else. If they don't, make handles hard to guess."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};