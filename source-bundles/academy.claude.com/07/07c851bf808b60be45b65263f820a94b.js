import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["A company's developers have built an MCP server so that staff can book meeting rooms by asking Claude. The MCP server has two tools, ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," and ",(0,n.jsx)(r.code,{children:"book_room"}),". If either tool is broken, the developers want to find out before a staff member does. How should they test them?"]}),`
`,(0,n.jsx)(r.p,{children:"The obvious test is to connect the room booking MCP server to Claude Code and ask Claude for a room. But in that test, two things work together on every request. Claude decides which tool to call and what inputs to send, and the MCP server does the work."}),`
`,(0,n.jsxs)(r.p,{children:["Suppose a developer asks for a room for six people at 10 a.m. tomorrow, and Claude replies that no room is available. To check that reply, the developer first has to find out which tool Claude called and which inputs Claude sent. Only then can the developer look at what ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," did with those inputs."]}),`
`,(0,n.jsx)(r.p,{children:"The MCP Inspector is a testing tool made by the maintainers of MCP. The developers use it on their own computers, in a web browser or on the command line."}),`
`,(0,n.jsxs)(r.p,{children:["With the Inspector, the developers take Claude's place. They work from the same list of tools and choose a tool and its inputs themselves. The MCP server then sends them exactly the result it would send Claude. So if ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," misses an available room, the bug is in the MCP server."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Call each tool yourself in the MCP Inspector before you connect an MCP server to Claude."})}),`
`,(0,n.jsx)(r.h2,{id:"connect-the-mcp-inspector-to-a-local-mcp-server",children:"Connect the MCP Inspector to a local MCP server"}),`
`,(0,n.jsx)(r.p,{children:"To connect the MCP Inspector to a local MCP server, give the Inspector the command that starts the MCP server. The Inspector then starts the MCP server itself and talks to it over MCP, just as Claude Code does."}),`
`,(0,n.jsxs)(r.p,{children:["For a Python MCP server like the room booking one, that command is ",(0,n.jsx)(r.code,{children:"python"})," followed by the path to the server's file:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`npx @modelcontextprotocol/inspector python path/to/server.py
`})}),`
`,(0,n.jsx)(r.p,{children:"Run this command in the virtual environment where you installed the MCP Python SDK."}),`
`,(0,n.jsxs)(r.p,{children:["Node.js comes with the ",(0,n.jsx)(r.code,{children:"npx"})," command, which downloads and starts the Inspector in one step. You don't install the Inspector first. The Inspector needs a recent version of Node.js, as listed in ",(0,n.jsx)(r.a,{href:"https://modelcontextprotocol.io/docs/tools/inspector",children:"the Inspector's documentation"}),"."]}),`
`,(0,n.jsxs)(r.p,{children:["If your MCP server reads an API key from an environment variable, such as ",(0,n.jsx)(r.code,{children:"ROOMS_API_KEY"}),", add ",(0,n.jsx)(r.code,{children:"-e ROOMS_API_KEY=YOUR_KEY"})," to the end of the ",(0,n.jsx)(r.code,{children:"npx"})," command. Setting the variable in your terminal isn't enough, because the Inspector doesn't pass that variable on to the MCP server. Use ",(0,n.jsx)(r.code,{children:"-e"})," for any other environment variable that your MCP server reads, such as the URL of a test API."]}),`
`,(0,n.jsx)(r.p,{children:"Once connected, the Inspector lets you:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"list the MCP server's tools"}),`
`,(0,n.jsx)(r.li,{children:"call any tool with inputs you choose"}),`
`,(0,n.jsx)(r.li,{children:"read exactly what the MCP server sends back"}),`
`,(0,n.jsx)(r.li,{children:"see the MCP server's log, which helps when a call fails"}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["The Inspector opens in a web browser by default. Adding ",(0,n.jsx)(r.code,{children:"--cli"})," after ",(0,n.jsx)(r.code,{children:"inspector"})," gives you the same abilities on the command line, one request at a time."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Keep saved API keys encrypted."})," The Inspector can save an MCP server's API key along with its start command, and it keeps the key in your computer's keychain. On a computer with no keychain, the Inspector warns when it starts that it will store keys unencrypted. Before you save a key on that computer, set a passphrase as the warning describes."]})}),`
`,(0,n.jsx)(r.h2,{id:"list-the-tools-and-call-one-yourself",children:"List the tools and call one yourself"}),`
`,(0,n.jsx)(r.p,{children:"The Inspector's Tools tab shows the MCP server's list of tools and the result of each call. On the command line, the Inspector prints both."}),`
`,(0,n.jsx)(r.p,{children:"Once the developers connect the MCP server to Claude Code, Claude chooses from the same list of tools. Each time Claude calls a tool, it gets the same result that the Inspector shows. So read the list and the results the way Claude would, in two steps:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Read the list of tools."})," Claude decides which tool to call by reading each tool's name and description. Check that every tool you wrote appears in the list and that each description says clearly what that tool does."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Call each tool with inputs from a real request."})," Pick something staff would ask, such as a room for six people at 10 a.m. Then send the inputs that Claude would choose for that request. The result that the MCP server sends back should give Claude what it needs to answer the person who asked."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Here is the call to ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," for a room for six people at 10 a.m. on March 2, 2027, sent from the command line:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`npx @modelcontextprotocol/inspector --cli python path/to/server.py \\
  --method tools/call --tool-name find_available_rooms \\
  --tool-arg day=2027-03-02 --tool-arg hour=10 --tool-arg people=6
`})}),`
`,(0,n.jsx)(r.p,{children:"The Inspector prints what the MCP server sends back:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json","data-wrap":"",children:`{
  "content": [
    {
      "type": "text",
      "text": "{\\"available_rooms\\":[{\\"id\\":3,\\"name\\":\\"Room 215\\",\\"seats\\":12}]}"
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
`})}),`
`,(0,n.jsxs)(r.p,{children:["The MCP server found one available room: Room 215, which seats 12. The line ",(0,n.jsx)(r.code,{children:'"isError": false'})," means the call worked."]}),`
`,(0,n.jsx)(r.p,{children:"The MCP Python SDK sends the list of available rooms in two fields, so Room 215's details appear twice:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The ",(0,n.jsx)(r.code,{children:"structuredContent"})," field has the list as JSON."]}),`
`,(0,n.jsxs)(r.li,{children:["The ",(0,n.jsx)(r.code,{children:"content"})," field has the same JSON as text, for apps that read only ",(0,n.jsx)(r.code,{children:"content"}),"."]}),`
`]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Before you call a tool that changes data, point the MCP server at test data."})," A call from the Inspector is real. Calling ",(0,n.jsx)(r.code,{children:"book_room"})," books a room, just as it does when Claude calls it. A test copy of the booking API keeps real bookings safe."]})}),`
`,(0,n.jsx)(r.h2,{id:"find-the-cause-of-a-failed-tool-call",children:"Find the cause of a failed tool call"}),`
`,(0,n.jsx)(r.p,{children:"When a tool call fails, Claude gets an error message from the MCP server. To read those error messages before a staff member runs into one, the developers make each tool fail on purpose. What the Inspector shows for each failure tells them where to look for the cause."}),`
`,(0,n.jsx)(r.p,{children:"They break the room booking MCP server in four ways:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["A ",(0,n.jsx)(r.code,{children:"day"})," input that isn't a date, such as ",(0,n.jsx)(r.code,{children:"tomorrow"}),"."]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The Inspector shows an error message that names ",(0,n.jsx)(r.code,{children:"day"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["The cause is in the error message: ",(0,n.jsx)(r.code,{children:"day"})," should be a valid date."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A booking for a room that doesn't exist, such as room 7."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The Inspector shows the error message that the developers wrote for ",(0,n.jsx)(r.code,{children:"book_room"}),"."]}),`
`,(0,n.jsx)(r.li,{children:'The cause is in the error message: "No room has the ID 7".'}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A booking API that's down."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:'The Inspector shows only "Error executing tool find_available_rooms".'}),`
`,(0,n.jsx)(r.li,{children:`The cause is in the MCP server's log: "All connection attempts failed".`}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A typo in the command that starts the MCP server."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:'The Inspector shows no result, only "Connection closed".'}),`
`,(0,n.jsx)(r.li,{children:"The cause is in that command."}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the browser, the Inspector shows the MCP server's log in its Console tab. On the command line, the log appears in the terminal."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:'Fix any tool that returns only "Error executing tool".'}),` When the booking API is down, Claude gets just "Error executing tool find_available_rooms". That message doesn't give the cause, so Claude can't tell the staff member whether to try again later. `,(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/return-errors-claude-can-act-on",children:"Write error messages for your MCP tools"})," shows how to make ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," tell Claude what went wrong."]})}),`
`,(0,n.jsx)(o,{question:'A developer at a delivery company makes an order tracking MCP server fail on purpose. When they call `track_order`, the MCP Inspector shows `isError: true` and only the text "Error executing tool track_order". Where should they look for the cause?',options:[{label:"The MCP server's log",correct:!0,feedback:"Right. A bare \"Error executing tool\" message means `track_order` hits an error it doesn't catch, so only the MCP server's log names the cause."},{label:"The error message",feedback:"This error message names no input and gives no reason, so it can't point to the cause."},{label:"The command that starts the MCP server",feedback:`If the MCP server hadn't started, the Inspector would show no result, only "Connection closed".`}]}),`
`,(0,n.jsx)(r.h2,{id:"test-with-the-protocol-version-that-claude-code-uses",children:"Test with the protocol version that Claude Code uses"}),`
`,(0,n.jsx)(r.p,{children:"To take Claude's place fully, the developers have to connect the Inspector to the MCP server the way Claude Code connects. MCP has versions, each named by a date. The Inspector and Claude Code don't always use the same one. Recent releases of Claude Code ask each MCP server for the 2026-07-28 version and use it if the MCP server supports it. By default, the Inspector uses the version before that one: 2025-11-25."}),`
`,(0,n.jsxs)(r.p,{children:['The developers test the room booking MCP server again with the 2026-07-28 version, which the Inspector calls "modern". They add ',(0,n.jsx)(r.code,{children:"--protocol-era modern"})," to the command that starts the Inspector:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`npx @modelcontextprotocol/inspector --protocol-era modern python path/to/server.py
`})}),`
`,(0,n.jsxs)(r.p,{children:["The same flag works on the command line, placed after ",(0,n.jsx)(r.code,{children:"--cli"}),". The room booking MCP server returns the same results with both versions."]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Call each tool yourself in the MCP Inspector before you connect your MCP server to Claude."}),`
`,(0,n.jsx)(r.li,{children:"Read each tool's name and description the way Claude would, because they decide which tool gets called."}),`
`,(0,n.jsx)(r.li,{children:"Point your MCP server at test data before you call any tool that changes data."}),`
`,(0,n.jsx)(r.li,{children:"Make each tool fail on purpose to see the error message Claude would get."}),`
`,(0,n.jsx)(r.li,{children:"When a failed call doesn't say why, look in your MCP server's log."}),`
`,(0,n.jsx)(r.li,{children:"Test with the version of MCP that Claude Code uses."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};