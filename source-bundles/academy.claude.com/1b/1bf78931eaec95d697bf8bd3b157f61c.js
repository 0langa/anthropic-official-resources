import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Claude can call your MCP tools but never sees the code those tools run. Instead, Claude reads each tool's name, description, and inputs. From those alone, Claude chooses a tool and decides what values to give it, such as which day and hour."}),`
`,(0,n.jsxs)(r.p,{children:[`To see what that's like, pretend you're Claude. You're connected to a company's MCP server for booking meeting rooms. A staff member tells you, "I need a room with a projector. Six of us are meeting at 2 p.m. tomorrow." You have a tool called `,(0,n.jsx)(r.code,{children:"find_available_rooms"}),". Here's all you know about it:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Description:"}),' "Find rooms that are available for one hour and seat enough people."']}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Inputs (the values you give the tool):"})," ",(0,n.jsx)(r.code,{children:"day"})," (a date), ",(0,n.jsx)(r.code,{children:"hour"})," (a whole number), and ",(0,n.jsx)(r.code,{children:"people"})," (a whole number)"]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Is this the right tool for finding a room with a projector? And for 2 p.m., do you set ",(0,n.jsx)(r.code,{children:"hour"})," to 2 or 14?"]}),`
`,(0,n.jsx)(r.p,{children:"You have to guess. Even worse, if you guess wrong, no error message warns you. As it turns out, the tool doesn't check equipment, and it takes 2 to mean two in the morning. So you could offer the staff member a room with no projector, then book it for two in the morning."}),`
`,(0,n.jsxs)(r.p,{children:["The tool's developer knew that the tool doesn't check equipment and that ",(0,n.jsx)(r.code,{children:"hour"})," uses a 24-hour clock. But the developer didn't think to put either fact in the description. A few more sentences would save Claude from guessing."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"For each tool, write down what it does, when to use it, what it can't do, and which values each input expects."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The company and its MCP server are made up for this course."})," There's nothing to download or run. The examples on this page show steps you can take with your own MCP server."]})}),`
`,(0,n.jsx)(r.h2,{id:"put-the-tool-description-in-the-docstring",children:"Put the tool description in the docstring"}),`
`,(0,n.jsxs)(r.p,{children:["With the MCP Python SDK, you write each tool as a Python function. The SDK builds the tool definition that Claude reads from three parts of that function. Here's the top of ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`@mcp.tool()
async def find_available_rooms(
    day: date, hour: int, people: int = 1
) -> dict[str, Any]:
    """Find rooms that are available for one hour and seat enough people."""
    ...
`})}),`
`,(0,n.jsx)(r.p,{children:"And here are the main parts of the tool definition that the SDK builds from it:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json","data-wrap":"",children:`{
  "name": "find_available_rooms",
  "description": "Find rooms that are available for one hour and seat enough people.",
  "inputSchema": {
    "properties": {
      "day": {"format": "date", "type": "string"},
      "hour": {"type": "integer"},
      "people": {"default": 1, "type": "integer"}
    }
  }
}
`})}),`
`,(0,n.jsx)(r.p,{children:"Each part of the definition comes from one part of the function:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["The function's name becomes the tool's ",(0,n.jsx)(r.code,{children:"name"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["The docstring (the text in triple quotes) becomes the ",(0,n.jsx)(r.code,{children:"description"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:["The inputs and their type hints become the ",(0,n.jsx)(r.code,{children:"inputSchema"}),". A type hint, such as ",(0,n.jsx)(r.code,{children:"int"})," in ",(0,n.jsx)(r.code,{children:"hour: int"}),", says what kind of value an input takes."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["So the docstring is where you would tell Claude about the tool, such as the fact that it doesn't check equipment. The type hints are where you would tell Claude about each input, such as the 24-hour clock for ",(0,n.jsx)(r.code,{children:"hour"}),". The next two sections show what to write in the tool description and in the description of each input."]}),`
`,(0,n.jsx)(r.h2,{id:"decide-what-the-tool-description-should-say",children:"Decide what the tool description should say"}),`
`,(0,n.jsx)(r.p,{children:"When someone asks Claude for something, Claude reads each tool's description to decide which tool, if any, can help. It's tempting to just say what the tool does and not provide any other information. But a good description tells Claude three things:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"What it does:"})," the job the tool performs, such as finding available rooms."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"When to use it:"})," the situations where this tool is the right choice, and the ones where Claude should use another tool or none."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"What it can't do:"})," the limits Claude can't see for itself, such as information the tool doesn't return."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",children:"Anthropic's guide to defining tools"})," recommends at least three or four sentences per description."]}),`
`,(0,n.jsxs)(r.p,{children:["To find what your description is missing, try it against things people are likely to ask Claude. For example, here are three things a staff member might ask. Each one shows a sentence to add to the description of ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),":"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:'"Book me a room for six people."'}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Claude might call ",(0,n.jsx)(r.code,{children:"book_room"})," first, without the room ID that only ",(0,n.jsx)(r.code,{children:"find_available_rooms"})," provides."]}),`
`,(0,n.jsxs)(r.li,{children:["Add: ",(0,n.jsx)(r.code,{children:"Use this tool to get a valid room ID before calling book_room."})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:'"Who booked the boardroom at 2 p.m.?"'}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Claude might call ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),", which shows only rooms that nobody has booked."]}),`
`,(0,n.jsxs)(r.li,{children:["Add: ",(0,n.jsx)(r.code,{children:"Do not use this tool to see who booked a room."})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:'"Find me a room with a projector."'}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Claude might assume the rooms that come back have projectors."}),`
`,(0,n.jsxs)(r.li,{children:["Add: ",(0,n.jsx)(r.code,{children:"It returns each room's ID, name, and seat count but no equipment details."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"With those three sentences added, the docstring reads:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`"""Find rooms that are available for one hour and seat enough people.

Use this tool to get a valid room ID before calling book_room.
Do not use this tool to see who booked a room.
It returns each room's ID, name, and seat count but no equipment details.
"""
`})}),`
`,(0,n.jsx)(r.p,{children:"When a staff member asks for a room with a projector, Claude no longer has to guess. Claude can list the available rooms and explain that the tool doesn't show which ones have projectors."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"In a long description, put the most important facts first."})," Claude Code cuts off any tool description that exceeds a ",(0,n.jsx)(r.a,{href:"https://code.claude.com/docs/en/mcp#tool-search-for-mcp-server-authors",children:"length limit"}),", and Claude never sees the rest. A few sentences are well within the limit."]})}),`
`,(0,n.jsx)(o,{question:`An online store's MCP server has a tool with a one-line description: "Search a customer's orders." A customer asks Claude, "What did I order two years ago?" All three sentences below are true of the tool. Which one should you add to the description to help Claude respond?`,options:[{label:'"It looks through the orders a customer has placed."',feedback:"That sentence restates what the tool does. Claude would still have to guess whether the tool can find an order from two years ago."},{label:`"It runs a SQL query on the store's database."`,feedback:"That sentence explains how the tool works. Claude needs to know whether the tool can answer the customer's question."},{label:'"It does not return orders more than 90 days old."',correct:!0,feedback:"Right: Claude needs to know what the tool can't do. Without that sentence, an empty result would suggest that the customer had ordered nothing."}]}),`
`,(0,n.jsx)(r.h2,{id:"describe-each-input",children:"Describe each input"}),`
`,(0,n.jsxs)(r.p,{children:["A tool's inputs are the values Claude gives it on each call, such as ",(0,n.jsx)(r.code,{children:"day"}),", ",(0,n.jsx)(r.code,{children:"hour"}),", and ",(0,n.jsx)(r.code,{children:"people"})," for ",(0,n.jsx)(r.code,{children:"find_available_rooms"}),". Each input has a type, the kind of value it takes, such as a date or a whole number. But the type doesn't say how Claude should pick the value. The type hint ",(0,n.jsx)(r.code,{children:"hour: int"})," says only that the hour is a whole number. It doesn't say whether the hours run from 1 to 12 or from 0 to 23, so for 2 p.m. Claude could send 2 or 14."]}),`
`,(0,n.jsxs)(r.p,{children:["To fix that, give ",(0,n.jsx)(r.code,{children:"hour"})," a description that says which range it uses. Compare two possible descriptions:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:'"The hour."'})," This description repeats the input's name, so 2 p.m. could still be 2 or 14."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:'"Start hour on a 24-hour clock (2 p.m. is 14)."'})," A 24-hour clock runs from 0 to 23, and the example shows that 2 p.m. is 14, so Claude has only one choice."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Add the second description to the type hint for ",(0,n.jsx)(r.code,{children:"hour"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`from typing import Annotated
from pydantic import Field

@mcp.tool()
async def find_available_rooms(
    day: date,
    hour: Annotated[
        int, Field(description="Start hour on a 24-hour clock (2 p.m. is 14).")
    ],
    people: int = 1,
) -> dict[str, Any]:
    ...
`})}),`
`,(0,n.jsxs)(r.p,{children:["This is how the MCP Python SDK's docs describe an input: wrap the type in ",(0,n.jsx)(r.code,{children:"Annotated"})," and add a ",(0,n.jsx)(r.code,{children:"Field"}),", from the Pydantic library, with a description. The type stays ",(0,n.jsx)(r.code,{children:"int"}),", and Claude sees the description next to it in the tool definition:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`"hour": {
  "description": "Start hour on a 24-hour clock (2 p.m. is 14).",
  "type": "integer"
}
`})}),`
`,(0,n.jsxs)(r.p,{children:["You'd describe ",(0,n.jsx)(r.code,{children:"day"})," and ",(0,n.jsx)(r.code,{children:"people"})," the same way. In your own tools, take particular care with inputs that have a unit or a format:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["A ",(0,n.jsx)(r.code,{children:"duration"})," could be in minutes or hours."]}),`
`,(0,n.jsxs)(r.li,{children:["A ",(0,n.jsx)(r.code,{children:"price"})," could be in dollars or cents."]}),`
`,(0,n.jsxs)(r.li,{children:["A ",(0,n.jsx)(r.code,{children:"country"})," could be a name (Germany) or a code (DE)."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["You can also give an input a minimum (",(0,n.jsx)(r.code,{children:"ge"}),") and a maximum (",(0,n.jsx)(r.code,{children:"le"}),"), such as 0 and 23 for ",(0,n.jsx)(r.code,{children:"hour"}),". Put both limits in the same ",(0,n.jsx)(r.code,{children:"Field"})," as the description: ",(0,n.jsx)(r.code,{children:'Field(ge=0, le=23, description="...")'}),". Claude then sees the limits in the tool definition, and the SDK rejects any value outside those limits."]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Describe each tool in its docstring, because the docstring becomes the description Claude reads."}),`
`,(0,n.jsx)(r.li,{children:"Say what each tool does, when to use it, and what it can't do."}),`
`,(0,n.jsx)(r.li,{children:"Describe each input so Claude knows exactly which value to give it."}),`
`,(0,n.jsx)(r.li,{children:"Check your descriptions against what people really ask Claude, to find where Claude would have to guess."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck"];export{i as default};