import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When one of your MCP tools fails, your MCP server sends Claude an error message. Claude can't see the code your tool runs, so that error message is Claude's only clue about what went wrong."}),`
`,(0,n.jsx)(r.p,{children:"To see why that matters, pretend you're Claude. You're connected to a company's MCP server for booking meeting rooms. You have two tools, and both use the company's booking API:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"find_available_rooms"})," lists each available room's name and ID number."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"book_room"})," books a room by its ID."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:['A staff member tells you, "Book room 612 for 10 a.m. tomorrow." You give ',(0,n.jsx)(r.code,{children:"book_room"})," 612 as the room ID, and this error message comes back:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext",children:`Error executing tool book_room
`})}),`
`,(0,n.jsx)(r.p,{children:"What do you do next? Maybe 612 is the wrong ID. Maybe the room is already booked. Maybe the booking API is down. Each problem needs a different next step, and you can only guess which problem you have."}),`
`,(0,n.jsx)(r.p,{children:"Suppose you got this error message instead:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext","data-wrap":"",children:`Error executing tool book_room: No room has the ID 612. Call find_available_rooms to look up the room's ID.
`})}),`
`,(0,n.jsxs)(r.p,{children:["This time, you know what to do. You call ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),` and learn that "Room 612" is only the name on the door. The room's ID is 17. You call `,(0,n.jsx)(r.code,{children:"book_room"})," with 17, and the staff member gets the room."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"In every error message, tell Claude what went wrong and what to do next."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show steps you can take with your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"add-error-messages-to-your-tools-code",children:"Add error messages to your tool's code"}),`
`,(0,n.jsx)(r.p,{children:"In version 2 of the MCP Python SDK, each tool is a Python function, and you write the error messages inside that function. For each problem your tool can run into, add two things:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["A check that detects the problem, such as an ",(0,n.jsx)(r.code,{children:"if"})," statement."]}),`
`,(0,n.jsxs)(r.li,{children:["A ",(0,n.jsx)(r.code,{children:"raise ToolError(...)"})," line with your error message inside the parentheses. That line stops the function and sends the error message to Claude."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["For example, ",(0,n.jsx)(r.code,{children:"book_room"})," checks for a wrong room ID like this:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from mcp.server.mcpserver.exceptions import ToolError

@mcp.tool()
async def book_room(room_id: int, day: date, hour: int) -> dict[str, Any]:
    response = ...  # send the booking to the booking API
    if response.status_code == 404:  # no room has this ID
        raise ToolError(
            f"No room has the ID {room_id}. "
            "Call find_available_rooms to look up the room's ID."
        )
    ...
`})}),`
`,(0,n.jsx)(r.p,{children:"Each line of the error message tells Claude one thing:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"What went wrong:"})," ",(0,n.jsx)(r.code,{children:"No room has the ID {room_id}."})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"What to do next:"})," ",(0,n.jsx)(r.code,{children:"Call find_available_rooms to look up the room's ID."})]}),`
`]}),`
`,(0,n.jsx)(r.h3,{id:"what-happens-without-toolerror",children:"What happens without ToolError"}),`
`,(0,n.jsxs)(r.p,{children:["Each result from your tool includes a field called ",(0,n.jsx)(r.code,{children:"isError"}),", which is ",(0,n.jsx)(r.code,{children:"true"})," when the tool failed. When a tool fails, the result needs two things:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"isError"})," set to ",(0,n.jsx)(r.code,{children:"true"}),". Otherwise, your error message looks like a successful answer."]}),`
`,(0,n.jsx)(r.li,{children:"Your error message. Otherwise, Claude has to guess what went wrong."}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Raising a ",(0,n.jsx)(r.code,{children:"ToolError"})," sets ",(0,n.jsx)(r.code,{children:"isError"})," to ",(0,n.jsx)(r.code,{children:"true"})," and sends your error message. You could instead return the error message, or raise an ordinary Python error (called an exception) such as ",(0,n.jsx)(r.code,{children:"ValueError"}),". But each of those alternatives leaves something out:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"Code in your tool"}),(0,n.jsx)(r.th,{children:"Error message sent?"}),(0,n.jsxs)(r.th,{children:[(0,n.jsx)(r.code,{children:"isError"})," set to ",(0,n.jsx)(r.code,{children:"true"}),"?"]})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:'raise ToolError("...")'})}),(0,n.jsx)(r.td,{children:"Yes"}),(0,n.jsx)(r.td,{children:"Yes"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:'return {"error": "..."}'})}),(0,n.jsx)(r.td,{children:"Yes"}),(0,n.jsx)(r.td,{children:"No"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:'raise ValueError("...")'})}),(0,n.jsx)(r.td,{children:"No"}),(0,n.jsx)(r.td,{children:"Yes"})]})]})]}),`
`,(0,n.jsx)(r.h2,{id:"choose-the-next-step-to-include-in-an-error-message",children:"Choose the next step to include in an error message"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"https://www.anthropic.com/engineering/writing-tools-for-agents",children:"Anthropic's guide to writing tools"})," recommends error messages that give Claude a specific next step. If you're not sure what Claude should do next, ask yourself who can fix the problem. Here are three common answers, each with an example from the room booking MCP server:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Claude can fix the problem."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Example: The staff member wants a room at 2 p.m., and Claude gives ",(0,n.jsx)(r.code,{children:"book_room"})," the hour 2 when the tool expects 14."]}),`
`,(0,n.jsxs)(r.li,{children:["Error message: ",(0,n.jsx)(r.code,{children:"Rooms can't be booked at 2 a.m. Use a 24-hour clock, such as 14 for 2 p.m."})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The person using Claude has to decide."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Example: The staff member wants a room on a holiday, when the office is closed. Only the staff member knows which other day would work."}),`
`,(0,n.jsxs)(r.li,{children:["Error message: ",(0,n.jsx)(r.code,{children:"The office is closed on January 1. Ask the staff member to choose another day."})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Neither Claude nor the person can fix the problem."}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Example: The booking API is down, so ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," fails no matter what Claude changes."]}),`
`,(0,n.jsxs)(r.li,{children:["Error message: ",(0,n.jsx)(r.code,{children:"The booking API isn't responding. Tell the staff member to try again later."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(i,{type:"note",children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"If a failed call might have changed data, tell Claude not to retry."})," Trying ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," again is safe, because finding rooms changes nothing. Booking a room does change something. Suppose the booking API saves a booking and then goes down before responding. The call to ",(0,n.jsx)(r.code,{children:"book_room"})," fails, but the room is booked. If Claude tries again, the room shows as already booked, and the staff member could end up booking a second room."]}),(0,n.jsxs)(r.p,{children:["For this problem, write: ",(0,n.jsx)(r.code,{children:"The booking may or may not have gone through. Do not retry or book another room. Ask the staff member to check whether the booking was saved."})]})]}),`
`,(0,n.jsx)(o,{question:`A store manager asks Claude for last quarter's sales, so Claude asks the store's sales report tool for all three months. But the tool can report on only one month at a time, and the call fails. If the error message starts with "The date range is too long," what should it say next?`,options:[{label:'"Ask the manager to choose a different date range."',feedback:"The manager wants the whole quarter, and Claude can get those sales one month at a time. There's nothing for the manager to decide."},{label:'"Split it into ranges of 31 days or fewer."',correct:!0,feedback:"Right: Claude can fix this problem, so the error message says what to change. Claude calls the tool three times and adds up the results."},{label:'"Tell the manager to try again later."',feedback:"Waiting helps when an API is down, but it won't fix a date range that's too long."}]}),`
`,(0,n.jsx)(r.h2,{id:"catch-exceptions-from-your-tools-api-calls",children:"Catch exceptions from your tool's API calls"}),`
`,(0,n.jsxs)(r.p,{children:["An ",(0,n.jsx)(r.code,{children:"if"})," statement can't detect every problem. When the booking API doesn't respond, your tool has no response to check. Instead, the library that calls the API raises its own exception. That exception isn't a ",(0,n.jsx)(r.code,{children:"ToolError"}),", so Claude gets no explanation:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext",children:`Error executing tool find_available_rooms
`})}),`
`,(0,n.jsxs)(r.p,{children:["To explain the failure, catch the exception (intercept it in your own code) and raise a ",(0,n.jsx)(r.code,{children:"ToolError"})," instead:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`# Inside find_available_rooms:
try:
    rooms = await api.get("/rooms")  # call the booking API
except httpx2.RequestError:  # no response arrived
    raise ToolError(
        "The booking API isn't responding. "
        "Tell the staff member to try again later."
    )
`})}),`
`,(0,n.jsxs)(r.p,{children:["In this code, ",(0,n.jsx)(r.code,{children:"api"})," is the tool's connection to the booking API, and ",(0,n.jsx)(r.code,{children:"httpx2"})," is the library that provides the connection."]}),`
`,(0,n.jsx)(r.p,{children:"You don't need to catch every possible exception. Catch the ones you expect, such as a lost connection or a timeout. The SDK writes the rest to your MCP server's log so you can track down the cause."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Write each error message in your own words."})," It's tempting to copy an exception's text into your ",(0,n.jsx)(r.code,{children:"ToolError"}),". But some exceptions include the full web address of the API call. If that address contains your API key, Claude would read the API key and could repeat it to anyone using your MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"In every error message, tell Claude what went wrong and what to do next."}),`
`,(0,n.jsxs)(r.li,{children:["Raise a ",(0,n.jsx)(r.code,{children:"ToolError"})," for each problem your tool can run into. If you return the error message instead, the failure looks like a successful answer."]}),`
`,(0,n.jsx)(r.li,{children:"Choose Claude's next step by asking who can fix the problem."}),`
`,(0,n.jsx)(r.li,{children:"Tell Claude not to retry when a failed call might have changed data."}),`
`,(0,n.jsx)(r.li,{children:"Catch the exceptions you expect, and replace them with your own error messages."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};