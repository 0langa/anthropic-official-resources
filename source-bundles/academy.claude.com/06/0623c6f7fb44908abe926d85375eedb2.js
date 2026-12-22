import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"An MCP server can offer a saved message as a prompt. Claude Code and the Claude app list an MCP server's prompts in a menu, so people can send a saved message without typing it out."}),`
`,(0,n.jsxs)(r.p,{children:["For example, a company's developers have built an MCP server with two tools, ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," and ",(0,n.jsx)(r.code,{children:"book_room"}),", which Claude can call to find and book meeting rooms. The developers use the MCP server in Claude Code."]}),`
`,(0,n.jsx)(r.p,{children:"The developers hold a team meeting every few weeks, on a different day each time. Before each one, someone sends Claude nearly the same message:"}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsx)(r.p,{children:"Find an available room for eight people at 9:00 a.m. on March 1. If no room is available at 9:00, try 10:00, then 11:00. Book the first room you find, and tell me which room and time you booked."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Only the date changes from one meeting to the next, but whoever retypes the rest can easily leave out a step, such as trying 10:00 and 11:00. So the developers save the message on the MCP server as a prompt. To book the next meeting, a developer picks the prompt from Claude Code's list of commands, then types the date. Claude gets the whole message with the date filled in."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:["To add a prompt to your MCP server, write a function that returns the message, with a parameter for each part that changes, and put ",(0,n.jsx)(r.code,{children:"@mcp.prompt()"})," on the line above it."]})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show steps you can take with your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"add-a-prompt-with-the-mcp-python-sdk",children:"Add a prompt with the MCP Python SDK"}),`
`,(0,n.jsxs)(r.p,{children:["To turn the room booking message into a prompt, the developers copy the message into a function and put a parameter, ",(0,n.jsx)(r.code,{children:"day"}),", where the date was:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`@mcp.prompt()
def book_team_meeting(day: str) -> str:
    """Book the team meeting. Give the day as a date like 2027-03-01."""
    return (
        f"Find an available room for eight people at 9:00 a.m. on {day}. "
        "If no room is available at 9:00, try 10:00, then 11:00. "
        "Book the first room you find, "
        "and tell me which room and time you booked."
    )
`})}),`
`,(0,n.jsxs)(r.p,{children:["The line ",(0,n.jsx)(r.code,{children:"@mcp.prompt()"})," turns ",(0,n.jsx)(r.code,{children:"book_team_meeting"})," into a prompt. The MCP Python SDK builds the prompt from three parts of the code:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The function's name"}),", ",(0,n.jsx)(r.code,{children:"book_team_meeting"}),", becomes the prompt's name."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The docstring"}),", the text in triple quotes, becomes the prompt's description. Claude Code shows the description next to the prompt in the list of commands that opens when you type ",(0,n.jsx)(r.code,{children:"/"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The parameter"})," ",(0,n.jsx)(r.code,{children:"day"})," becomes the prompt's argument, an input that a person fills in each time the prompt runs. You can give a parameter a default value so that people can leave it out, but a date has no sensible default. So ",(0,n.jsx)(r.code,{children:"day"})," has none, and a person must give a date."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Suppose a developer picks the prompt in Claude Code and types the date ",(0,n.jsx)(r.code,{children:"2027-03-01"}),". The MCP server then calls ",(0,n.jsx)(r.code,{children:"book_team_meeting"})," with that date, and the function returns this text:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`Find an available room for eight people at 9:00 a.m. on 2027-03-01. If no room is available at 9:00, try 10:00, then 11:00. Book the first room you find, and tell me which room and time you booked.
`})}),`
`,(0,n.jsxs)(r.p,{children:["Claude Code puts the text into the conversation as if the developer had typed it. Claude then calls ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," and ",(0,n.jsx)(r.code,{children:"book_room"})," to find and book the room."]}),`
`,(0,n.jsx)(r.h2,{id:"run-a-prompt-in-claude-code",children:"Run a prompt in Claude Code"}),`
`,(0,n.jsxs)(r.p,{children:["When you type ",(0,n.jsx)(r.code,{children:"/"})," in Claude Code, its list of commands shows the team meeting prompt as ",(0,n.jsx)(r.code,{children:"/rooms:book_team_meeting (MCP)"}),". Here ",(0,n.jsx)(r.code,{children:"rooms"})," is the name the developers gave the MCP server when connecting it to Claude Code, as shown in ",(0,n.jsx)(r.a,{href:"/courses/build-an-mcp-server/add-a-server-to-claude-code",children:"Add an MCP server to Claude Code"}),"."]}),`
`,(0,n.jsx)(r.p,{children:"To run the prompt, a developer picks it from the list with the Tab key, which fills in the prompt's full name. Then the developer types the date and presses Enter:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext",children:`/mcp__rooms__book_team_meeting 2027-03-01
`})}),`
`,(0,n.jsxs)(r.p,{children:["If the developer leaves out the date, Claude Code doesn't run the prompt and replies that the argument ",(0,n.jsx)(r.code,{children:"day"})," is missing."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"After you add a prompt to your MCP server, start a new Claude Code session."})," Claude Code asks your MCP server for its list of prompts when a session starts. If your MCP server runs on another computer, such as a company server, deploy the new code before you start the session."]})}),`
`,(0,n.jsx)(r.h2,{id:"keep-spaces-out-of-argument-values",children:"Keep spaces out of argument values"}),`
`,(0,n.jsx)(r.p,{children:"Claude Code splits whatever the developer types after the prompt at each space, so a value with a space needs quotes around it. Suppose a developer leaves out the quotes:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext",children:`/mcp__rooms__book_team_meeting next Monday
`})}),`
`,(0,n.jsxs)(r.p,{children:["Claude Code gives ",(0,n.jsx)(r.code,{children:"book_team_meeting"})," only the word ",(0,n.jsx)(r.code,{children:"next"})," and drops ",(0,n.jsx)(r.code,{children:"Monday"}),` without a warning. The message then asks for a room on "next", which isn't a date.`]}),`
`,(0,n.jsxs)(r.p,{children:["So choose arguments whose values have no spaces, such as a date written as ",(0,n.jsx)(r.code,{children:"2027-03-01"}),", and say in the docstring how to write each value. If a value needs several words, ask for them joined with hyphens, such as ",(0,n.jsx)(r.code,{children:"design-review"}),"."]}),`
`,(0,n.jsx)(o,{question:"The developers add a second prompt, `book_room_today`, to the MCP server. The new prompt asks Claude to book a room for eight people later today. The message needs the start time. Which argument should `book_room_today` take?",options:[{label:"`time`, such as `2 p.m.`",feedback:"Without quotes, Claude Code would pass only `2`, which doesn't say morning or afternoon."},{label:"`hour`, such as `2` for 2 p.m.",feedback:"`2` has no spaces, but it doesn't say morning or afternoon."},{label:"`hour`, such as `14` for 2 p.m.",correct:!0,feedback:"Right: `14` has no spaces, so all of it reaches the prompt. The docstring can say to use a 24-hour clock."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["To add a prompt to your MCP server, write a function that returns the message people would otherwise type, with a parameter for each part that changes, and put ",(0,n.jsx)(r.code,{children:"@mcp.prompt()"})," above it."]}),`
`,(0,n.jsxs)(r.li,{children:["After you add a prompt to your MCP server, start a new Claude Code session. Then type ",(0,n.jsx)(r.code,{children:"/"}),", pick the prompt from the list, and type the argument's value, such as the date, after it."]}),`
`,(0,n.jsx)(r.li,{children:"Choose arguments whose values have no spaces, so people don't need to type quotes."}),`
`,(0,n.jsxs)(r.li,{children:["Say in the docstring how to write each value, such as ",(0,n.jsx)(r.code,{children:"2027-03-01"})," for a date."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};