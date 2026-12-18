import{n as e,r as t}from"../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",ul:"ul",...e(),...t.components},{Callout:i,Video:o}=r;return i||a("Callout",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["This lesson works with Claude Haiku 4.5, the model this course uses. Some newer models, including Claude Opus 5.5 and Claude Sonnet 5.5, return an error when you force a tool. See ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools#forcing-tool-use",children:"Forcing tool use"})," for what to use instead."]})}),`
`,(0,n.jsx)(o,{youtubeId:"kPRORJWzqvA",title:"Tools for structured data"}),`
`,(0,n.jsx)(r.p,{children:"The notebooks for this course aren't available here."}),`
`,(0,n.jsx)(r.p,{children:"When you need structured data from Claude, you have two main approaches: prompt-based techniques using message prefills and stop sequences, or a more robust method using tools. While the prompt-based approach is simpler to set up, tools provide more reliable output at the cost of additional complexity."}),`
`,(0,n.jsx)(r.h2,{id:"tools-for-structured-data",children:"Tools for Structured Data"}),`
`,(0,n.jsx)(r.p,{children:"The tool-based approach works by creating a JSON schema that defines the exact structure of data you want to extract. Instead of hoping Claude formats its response correctly, you're essentially giving Claude a function to call with specific parameters that match your desired output structure."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./5166b9bc46d0.png",alt:'The financial_analysis_schema tool definition, with an integer "balance" and a "key_insights" array of strings.'})}),`
`,(0,n.jsx)(r.p,{children:"Here's how the process works:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Write a schema that describes the structure of data you're looking for"}),`
`,(0,n.jsxs)(r.li,{children:["Force Claude to use a tool with the ",(0,n.jsx)(r.code,{children:"tool_choice"})," parameter"]}),`
`,(0,n.jsx)(r.li,{children:"Extract the structured data from the tool use response"}),`
`,(0,n.jsx)(r.li,{children:"No need to provide a follow-up response - you're done once you get the data"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"For example, if you want to extract a financial balance and key insights from a statement, your schema would define those as an integer and array of strings respectively."}),`
`,(0,n.jsx)(r.h2,{id:"controlling-tool-use",children:"Controlling Tool Use"}),`
`,(0,n.jsxs)(r.p,{children:["A critical part of this technique is ensuring Claude actually calls your tool. You can control this behavior using the ",(0,n.jsx)(r.code,{children:"tool_choice"})," parameter:"]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./3a49b253e89c.png",alt:'Three tool_choice options, "auto", "any" and "tool" with a tool name, and the effect of each on tool use, listed below.'})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:'{"type": "auto"}'})," - Model decides if it needs to use a tool (default)"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:'{"type": "any"}'})," - Model must use a tool, but can choose which one"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:'{"type": "tool", "name": "TOOL_NAME"}'})," - Model must use the specified tool"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"For structured data extraction, you'll typically want the third option to guarantee Claude calls your specific schema tool."}),`
`,(0,n.jsx)(r.h2,{id:"implementation-example",children:"Implementation Example"}),`
`,(0,n.jsx)(r.p,{children:"Let's say you want to extract a title, author, and key insights from an article. First, you'd create a tool schema:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`article_summary_schema = {
    "name": "article_summary",
    "description": "Extracts structured data from articles",
    "input_schema": {
        "type": "object",
        "properties": {
            "title": {"type": "string"},
            "author": {"type": "string"},
            "key_insights": {
                "type": "array",
                "items": {"type": "string"}
            }
        }
    }
}
`})}),`
`,(0,n.jsxs)(r.p,{children:["Next, give your ",(0,n.jsx)(r.code,{children:"chat"})," function a ",(0,n.jsx)(r.code,{children:"tool_choice=None"})," argument. Add this block inside the function, just before the ",(0,n.jsx)(r.code,{children:"client.messages.create"})," call:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`if tool_choice:
    params["tool_choice"] = tool_choice
`})}),`
`,(0,n.jsx)(r.p,{children:"Then call Claude with the tool and force its use:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`response = chat(
    messages,
    tools=[article_summary_schema],
    tool_choice={"type": "tool", "name": "article_summary"}
)
`})}),`
`,(0,n.jsxs)(r.p,{children:["The response will contain a tool use block with your structured data in the ",(0,n.jsx)(r.code,{children:"input"})," field. You can access it directly:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`structured_data = response.content[0].input
`})}),`
`,(0,n.jsx)(r.h2,{id:"when-to-use-each-approach",children:"When to Use Each Approach"}),`
`,(0,n.jsx)(r.p,{children:"Choose prompt-based structured output when you need something quick and simple. Use tools when you need guaranteed reliability and can handle the extra setup complexity. Both techniques are valuable depending on your specific use case and requirements."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","Video"];export{i as default};