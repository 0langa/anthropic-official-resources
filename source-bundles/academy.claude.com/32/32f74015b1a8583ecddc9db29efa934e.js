import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"You can run your MCP server locally or at a public URL. Locally, Claude Code starts it on your own computer, so only you can use it. At a public URL, Claude Code and the Claude app can connect to it from other computers."}),`
`,(0,n.jsx)(r.p,{children:"For example, a company's developers have built an MCP server that lets Claude find and book meeting rooms. So far, the MCP server runs locally, and only the developers use it in Claude Code."}),`
`,(0,n.jsx)(r.p,{children:"The rest of the staff want to book rooms too, using the Claude app on the web or on a phone. But a web page or a phone app can't start an MCP server on someone's computer. So the developers switch the MCP server to HTTP and put it on a hosting service."}),`
`,(0,n.jsxs)(r.p,{children:["For the MCP server's URL, the company picks ",(0,n.jsx)(r.code,{children:"https://rooms.example.com/mcp"}),". Then an Owner of the company's Claude organization enters that URL in the organization settings, under Connectors. Each staff member then connects to the MCP server once, from their own list of connectors. After that, staff can book rooms by asking Claude in a chat."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To let other people use your MCP server, run it over HTTP, add sign-in, and host it at a public HTTPS URL."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show steps you can take with your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"what-changes-when-an-mcp-server-runs-over-http",children:"What changes when an MCP server runs over HTTP"}),`
`,(0,n.jsxs)(r.p,{children:["Switching to HTTP changes the transport, MCP's term for how an app and an MCP server exchange messages. To try HTTP on your own computer, you change only the ",(0,n.jsx)(r.code,{children:"mcp.run()"})," line, which starts the MCP server. MCP has two main transports:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The stdio transport"}),", short for standard input and output, is what ",(0,n.jsx)(r.code,{children:"mcp.run()"})," uses when you don't name a transport. Claude Code starts the MCP server on your computer for each session, and only you can use it."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The Streamable HTTP transport"})," uses a URL. You start the MCP server yourself, and an app connects to it at that URL. On your own computer, it's still only for you. On a hosting service, many people can use it."]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"switch-to-http-in-the-mcp-python-sdk",children:"Switch to HTTP in the MCP Python SDK"}),`
`,(0,n.jsxs)(r.p,{children:["To switch the room booking MCP server to HTTP, the company's developers add one argument to ",(0,n.jsx)(r.code,{children:"mcp.run()"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`if __name__ == "__main__":
    mcp.run(transport="streamable-http")
`})}),`
`,(0,n.jsx)(r.p,{children:"Before hosting the MCP server, one of the developers tests the change on their own computer. They run this command to start the MCP server and leave it running:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`python path/to/server.py
`})}),`
`,(0,n.jsx)(r.p,{children:"The MCP server is ready when the terminal shows this line:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
`})}),`
`,(0,n.jsxs)(r.p,{children:["The MCP server's URL is the address in that line plus ",(0,n.jsx)(r.code,{children:"/mcp"}),", the SDK's ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/#streamable-http",children:"default path"}),". The ",(0,n.jsx)(r.code,{children:"127.0.0.1"})," part is the developer's own computer, which also goes by the name ",(0,n.jsx)(r.code,{children:"localhost"}),". So the full URL is ",(0,n.jsx)(r.code,{children:"http://localhost:8000/mcp"}),", where ",(0,n.jsx)(r.code,{children:"8000"})," is the port. Only programs on the developer's computer can reach that URL, so nobody else can use the MCP server yet."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["Use the ",(0,n.jsx)(r.code,{children:"python"})," command to start your MCP server, in an environment where the MCP Python SDK is installed."]})," Don't reuse the ",(0,n.jsx)(r.code,{children:"uvx"})," command that Claude Code used to start it before. That command skips the ",(0,n.jsx)(r.code,{children:"mcp.run()"})," line, so the MCP server would still use stdio."]})}),`
`,(0,n.jsx)(r.h2,{id:"connect-claude-code-to-the-mcp-servers-url",children:"Connect Claude Code to the MCP server's URL"}),`
`,(0,n.jsxs)(r.p,{children:["Claude Code runs on the same computer as the MCP server, so it can connect to the ",(0,n.jsx)(r.code,{children:"localhost"})," URL. The first terminal is busy running the MCP server, so the developer opens a second terminal. There, they add the MCP server to Claude Code:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-bash",children:`claude mcp add --transport http rooms-http \\
  http://localhost:8000/mcp
`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["The ",(0,n.jsx)(r.code,{children:"--transport http"})," option"]})," tells Claude Code that the MCP server uses Streamable HTTP."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["The name ",(0,n.jsx)(r.code,{children:"rooms-http"})]})," is the developer's choice. It differs from ",(0,n.jsx)(r.code,{children:"rooms"}),", the name of the stdio version the developers already use."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Next, the developer runs ",(0,n.jsx)(r.code,{children:"claude mcp list"})," to check the connection:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`rooms-http: http://localhost:8000/mcp (HTTP) - ✔ Connected
`})}),`
`,(0,n.jsxs)(r.p,{children:["If the URL is missing ",(0,n.jsx)(r.code,{children:"/mcp"}),", the same check shows an error instead:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`rooms-http: http://localhost:8000 (HTTP) - ✘ Failed to connect — MCP endpoint not found at http://localhost:8000. Check the URL in your MCP config.
`})}),`
`,(0,n.jsxs)(r.p,{children:["Once the check shows ",(0,n.jsx)(r.code,{children:"Connected"}),", the developer can start Claude Code in the second terminal and ask for a room."]}),`
`,(0,n.jsx)(r.h2,{id:"host-the-mcp-server-for-the-claude-app",children:"Host the MCP server for the Claude app"}),`
`,(0,n.jsxs)(r.p,{children:["The Claude app connects to remote MCP servers from Anthropic's cloud, not from your computer, so it can't reach ",(0,n.jsx)(r.code,{children:"localhost"}),". The MCP server needs a public HTTPS URL instead. Unlike Claude Code, the Claude app ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",children:"connects only on the standard HTTPS port"}),", so leave the port number out of that URL."]}),`
`,(0,n.jsxs)(r.p,{children:["In the company's URL, ",(0,n.jsx)(r.code,{children:"rooms.example.com"})," is the hostname. Hosting the MCP server there takes four steps, in the order below."]}),`
`,(0,n.jsx)(r.h3,{id:"add-sign-in",children:"Add sign-in"}),`
`,(0,n.jsxs)(r.p,{children:["Without sign-in, anyone who has the URL can book rooms. The lesson ",(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/choose-how-people-sign-in",children:"Choose a sign-in option for your MCP server"})," explains the options."]}),`
`,(0,n.jsx)(r.h3,{id:"accept-requests-over-the-network",children:"Accept requests over the network"}),`
`,(0,n.jsxs)(r.p,{children:["On a hosting service, requests reach the MCP server over the network, so the company's developers also set ",(0,n.jsx)(r.code,{children:"host"})," and ",(0,n.jsx)(r.code,{children:"allowed_hosts"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from mcp.server.transport_security import TransportSecuritySettings

security = TransportSecuritySettings(
    allowed_hosts=["rooms.example.com", "rooms.example.com:*"],
)

if __name__ == "__main__":
    mcp.run(
        transport="streamable-http",
        host="0.0.0.0",
        transport_security=security,
    )
`})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["The ",(0,n.jsx)(r.code,{children:'host="0.0.0.0"'})," argument"]})," opens the MCP server to requests from the network. Without it, only programs on the same computer can reach the MCP server."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:["The ",(0,n.jsx)(r.code,{children:"allowed_hosts"})," setting"]})," lists the MCP server's public hostname, and the SDK refuses requests sent to any other name. Sign-in still decides who can call the tools.",`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["The ending ",(0,n.jsx)(r.code,{children:":*"})," matches any port number. The SDK's ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/deploy/",children:"deployment guide"})," says to list the public hostname both with and without that ending."]}),`
`,(0,n.jsxs)(r.li,{children:["To run this code on your own computer too, add ",(0,n.jsx)(r.code,{children:'"localhost:*"'})," to the list. On your own computer, leave out ",(0,n.jsx)(r.code,{children:'host="0.0.0.0"'})," so that nobody else on your network can reach the MCP server."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"deploy-to-a-hosting-service",children:"Deploy to a hosting service"}),`
`,(0,n.jsxs)(r.p,{children:["Deploy the code to a hosting service that handles HTTPS. The service passes each request on to the MCP server's port. That's ",(0,n.jsx)(r.code,{children:"8000"}),", the SDK's default, so set it in the service's settings. The SDK's ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/run/deploy/",children:"deployment guide"})," covers the other settings."]}),`
`,(0,n.jsx)(r.h3,{id:"enter-the-url-in-the-claude-app",children:"Enter the URL in the Claude app"}),`
`,(0,n.jsxs)(r.p,{children:["In the Claude app, open the ",(0,n.jsx)(r.a,{href:"https://claude.ai/customize/connectors",children:"Plugins page"}),". Select ",(0,n.jsx)(r.strong,{children:"Add"}),", then ",(0,n.jsx)(r.strong,{children:"Add custom connector"}),", and enter ",(0,n.jsx)(r.code,{children:"https://rooms.example.com/mcp"}),". That makes the MCP server a ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/connectors/custom/add-unlisted#add-a-connector-by-url",children:"custom connector"}),", the Claude app's name for an MCP server added by URL. On Team and Enterprise plans, an Owner of the organization enters the URL in the organization settings instead. Each person then connects to the MCP server and signs in."]}),`
`,(0,n.jsx)(o,{question:"A school's MCP server lets Claude look up class schedules. In testing, Claude Code connected to it at `http://localhost:8000/mcp`. The MCP server now runs on a hosting service at the hostname `classes.example.com`, and its path hasn't changed. Which URL should the school enter in the Claude app?",options:[{label:"`http://localhost:8000/mcp`",feedback:"The Claude app connects from Anthropic's cloud, so it can't reach a developer's computer."},{label:"`https://classes.example.com`",feedback:"The MCP server answers at the path `/mcp`, so the URL needs that path."},{label:"`https://classes.example.com/mcp`",correct:!0,feedback:"Right: the URL has the public hostname and the path, with no port number."},{label:"`https://classes.example.com:8000/mcp`",feedback:"The Claude app connects only on the standard HTTPS port. The hosting service forwards requests to port `8000`."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["To switch your MCP server to HTTP, add ",(0,n.jsx)(r.code,{children:'transport="streamable-http"'})," to ",(0,n.jsx)(r.code,{children:"mcp.run()"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["Your MCP server's URL needs its path, which is ",(0,n.jsx)(r.code,{children:"/mcp"})," by default."]}),`
`,(0,n.jsx)(r.li,{children:"The Claude app connects from Anthropic's cloud, so your MCP server needs a public HTTPS URL."}),`
`,(0,n.jsx)(r.li,{children:"Add sign-in before you host your MCP server, unless all your tools are safe for anyone to use."}),`
`,(0,n.jsxs)(r.li,{children:["When you host your MCP server, set ",(0,n.jsx)(r.code,{children:'host="0.0.0.0"'})," and list its hostname in ",(0,n.jsx)(r.code,{children:"allowed_hosts"}),"."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};