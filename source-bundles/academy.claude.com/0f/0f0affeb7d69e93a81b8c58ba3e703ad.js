import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"MCP tools let Claude take actions and fetch data, but an MCP server can also have resources and prompts. A resource is data, such as a document, and a prompt is a saved message."}),`
`,(0,n.jsx)(r.p,{children:"Claude Code and the Claude app can each connect to your MCP server and ask for a list of everything on it. The tools go to Claude, so a person can ask Claude to use a tool but can't run one like a command. Resources and prompts show up in menus, where the person can attach a resource to a message or send a prompt instead of typing it out."}),`
`,(0,n.jsx)(r.p,{children:"To see why you'd want more than tools, suppose a company has an MCP server that lets staff book meeting rooms by asking Claude. The MCP server has two tools:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"find_available_rooms"})," lists the rooms that are available at a given time."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"book_room"})," books a room."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"The company also keeps an agenda for each of its events, listing the time of every session. A staff member planning the spring workshop wants Claude to book a room for each session. The developers could add a tool that searches the agendas, but then Claude has to work out which agenda the staff member means. The staff member already knows, so the developers add each agenda as a resource."}),`
`,(0,n.jsx)(r.p,{children:'In the Claude app, the staff member picks the spring workshop agenda from a menu and writes, "Book a room for each session." The agenda arrives with the message, so Claude reads the session times and books the rooms.'}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Add tools to your MCP server for what Claude does and looks up, and add resources and prompts for what a person gives Claude."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show choices you can make for your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"how-tools-resources-and-prompts-differ",children:"How tools, resources, and prompts differ"}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.a,{href:"https://modelcontextprotocol.io/specification/2026-07-28/server/index",children:"MCP specification"})," separates tools, resources, and prompts by who decides to use them. Here's who does what in Claude Code:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Claude calls tools."})," Claude reads each tool's description and calls the tool when a task needs it."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A person attaches resources."})," The person types ",(0,n.jsx)(r.code,{children:"@"})," and picks a resource, and Claude Code adds the resource's contents to the message."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A person sends prompts."})," The person types ",(0,n.jsx)(r.code,{children:"/"})," and picks a prompt from the list of commands, and Claude Code adds the saved message to the conversation. A prompt can also have blanks for short values, such as a date."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"There's one exception: Claude can also find and read resources itself, because Claude Code has built-in tools for listing and reading them. But when a person attaches a resource, Claude doesn't have to look for it."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"If Claude shouldn't read something, don't put it in a resource."})," If the developers add a list of confidential meetings as a resource, Claude can find that list in Claude Code and show it in a conversation."]})}),`
`,(0,n.jsxs)(r.p,{children:["To add a resource or a prompt, you write a function in your MCP server's code that returns the data or the message. For example, an agenda's function returns the agenda's current text, so whoever attaches it gets the latest session times. Later lessons show how to ",(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/add-a-resource",children:"write a resource"})," and ",(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/add-a-prompt",children:"write a prompt"}),"."]}),`
`,(0,n.jsx)(r.h2,{id:"when-to-add-a-tool-a-resource-or-a-prompt",children:"When to add a tool, a resource, or a prompt"}),`
`,(0,n.jsx)(r.p,{children:"The right choice depends on what you're adding to your MCP server. Here are four rules of thumb, each with an example from the room booking MCP server:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Add a tool for an action."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Why: A resource is read-only and a prompt is just a message, so neither can change anything."}),`
`,(0,n.jsx)(r.li,{children:"Example: booking a room."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Add a tool for data that Claude looks up during a task."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Why: Claude can call a tool whenever the task needs fresh data, but an attached resource shows the data as it was when the message was sent."}),`
`,(0,n.jsxs)(r.li,{children:["Example: the available rooms. Rooms get booked all day, so Claude checks which are available while booking one. That makes ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," a tool, even though it only reads data."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Add a resource for data that a person should be able to attach."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Why: When a person already knows which data Claude needs, picking it from a menu is quicker than describing it or pasting it in. In Claude Code, Claude can also find and read the resource itself."}),`
`,(0,n.jsx)(r.li,{children:"Example: the spring workshop agenda."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Add a prompt for a message that people send often."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Why: People pick the saved message instead of retyping it, so nobody leaves out a detail."}),`
`,(0,n.jsxs)(r.li,{children:[`Example: a team's weekly message, "Book a room for our team meeting next Monday at 10 a.m." Claude then calls `,(0,n.jsx)(r.code,{children:"find_available_rooms"})," and ",(0,n.jsx)(r.code,{children:"book_room"}),"."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"If you're torn between a resource and a prompt, ask whether the text is the whole message. The weekly booking message is the whole message, so it's a prompt. The agenda goes along with a message that a staff member writes, so it's a resource."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"An MCP server can also offer skills, which are instructions that Claude loads when a task calls for them."})," A skill is similar to a prompt, except that Claude can pick a skill on its own. Skills on MCP servers use a beta extension to MCP and work only in ",(0,n.jsx)(r.a,{href:"https://claude.com/docs/connectors/building/skills#where-your-skills-load",children:"some apps and plans"}),". The MCP Python SDK's ",(0,n.jsx)(r.a,{href:"https://py.sdk.modelcontextprotocol.io/advanced/skills/",children:"skills guide"})," shows how to add a skill."]})}),`
`,(0,n.jsx)(o,{question:"A team keeps a design document for each feature of its product. A developer who starts on a feature knows which document describes it and writes new instructions for Claude Code each time. How should the team's MCP server offer the design documents?",options:[{label:"As a tool",feedback:"With a tool, Claude has to search for the right document, but the developer already knows which one it is."},{label:"As resources",correct:!0,feedback:"Right: the developer picks the document from a menu and attaches it to the new instructions."},{label:"As prompts",feedback:"A prompt suits a message that stays mostly the same, but here the instructions change for every feature."}]}),`
`,(0,n.jsx)(r.h2,{id:"which-apps-support-resources-and-prompts",children:"Which apps support resources and prompts"}),`
`,(0,n.jsx)(r.p,{children:"Not every app supports resources and prompts, so first check which apps will connect to your MCP server:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Claude Code and the Claude app"})," support tools, resources, and prompts."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"An app you build with the Claude API"})," can currently use only tools if it connects through the ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/mcp-connector",children:"MCP connector"}),", a beta feature that handles the connection for you."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"So if your app uses the MCP connector, add a tool for any data Claude needs."}),`
`,(0,n.jsx)(r.p,{children:"For example, suppose the company builds its own booking app with the MCP connector. The MCP connector supports only tools, so that app can't use the agenda resources. Instead, the developers add a tool that returns an agenda."}),`
`,(0,n.jsx)(o,{question:"A company's MCP server offers its product manuals as resources. The developers build an app with the Claude API to answer customers' questions, and the app reaches the MCP server only through the MCP connector. What should the developers add to the MCP server so that Claude can read the manuals?",options:[{label:"An MCP prompt for each manual",feedback:"The MCP connector supports neither resources nor prompts."},{label:"Nothing, because Claude can find and read resources itself",feedback:"That works in Claude Code, but the MCP connector doesn't support resources."},{label:"A tool that returns a manual",correct:!0,feedback:"Right: the MCP connector supports only tools."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Add a tool for any action, and for data that Claude looks up during a task."}),`
`,(0,n.jsx)(r.li,{children:"Add a resource for data that a person should be able to attach, so nobody has to describe it or paste it in."}),`
`,(0,n.jsx)(r.li,{children:"Add a prompt for a message that people send often, so nobody has to retype it."}),`
`,(0,n.jsx)(r.li,{children:"If Claude shouldn't read something, don't put it in a resource, because Claude can find and read resources itself in Claude Code."}),`
`,(0,n.jsx)(r.li,{children:"If your app reaches your MCP server only through the MCP connector, offer the data Claude needs as a tool."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};