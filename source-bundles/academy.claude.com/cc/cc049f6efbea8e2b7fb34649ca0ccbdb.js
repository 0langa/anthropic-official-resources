import{n as e,r as t}from"../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={code:"code",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonDownloads:i,Video:o}=r;return i||a("LessonDownloads",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(o,{youtubeId:"1R75P_XZJRE",title:"Fine grained tool calling"}),`
`,(0,n.jsxs)(r.p,{children:["Download ",(0,n.jsx)(r.code,{children:"notebooks.zip"})," from the Downloads section at the end of this lesson, and unzip it. Put ",(0,n.jsx)(r.code,{children:"003_tool_streaming.ipynb"})," in the same folder as your ",(0,n.jsx)(r.code,{children:".env"})," file."]}),`
`,(0,n.jsxs)(r.p,{children:["The notebook needs an older version of the Anthropic Python SDK. To install that version, run ",(0,n.jsx)(r.code,{children:'%pip install "anthropic<1" python-dotenv'})," in a new cell, then restart the notebook's kernel."]}),`
`,(0,n.jsxs)(r.p,{children:["To try fine-grained tool calling, replace the ",(0,n.jsx)(r.code,{children:"run_conversation"})," call in the notebook's last cell with the one in this lesson."]}),`
`,(0,n.jsx)(r.p,{children:"When you combine tool use with streaming in Claude, you get real-time updates as the AI generates tool arguments. This creates a more responsive user experience, but there are some important details to understand about how it works behind the scenes."}),`
`,(0,n.jsx)(r.h2,{id:"basic-tool-streaming",children:"Basic Tool Streaming"}),`
`,(0,n.jsxs)(r.p,{children:["With streaming enabled, Claude sends back different types of events as it processes your request. You're already familiar with events like ",(0,n.jsx)(r.code,{children:"ContentBlockDelta"})," for regular text generation. For tool use, you'll also need to handle a new event type called ",(0,n.jsx)(r.code,{children:"InputJsonEvent"}),"."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./a523a8aa5dac.png",alt:"Claude's streaming events in order, MessageStart to MessageStop, with the ContentBlockDelta events holding the text."})}),`
`,(0,n.jsxs)(r.p,{children:["Each ",(0,n.jsx)(r.code,{children:"InputJsonEvent"})," contains two key properties:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"partial_json"})," - A chunk of JSON representing part of the tool arguments"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"snapshot"})," - The arguments received so far, already parsed into a Python dictionary"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Here's how you handle these events in your streaming pipeline:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`for chunk in stream:
    if chunk.type == "input_json":
        # Process the partial JSON chunk
        print(chunk.partial_json)
        # Or use the complete snapshot so far
        current_args = chunk.snapshot
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./9d672ffb05b9.png",alt:'With streaming turned on, three InputJsonEvent replies whose partial_json chunks build the snapshot title "Vector Storage".'})}),`
`,(0,n.jsx)(r.h2,{id:"how-json-validation-works",children:"How JSON Validation Works"}),`
`,(0,n.jsx)(r.p,{children:"Here's where things get interesting. The Anthropic API doesn't immediately send you every chunk as Claude generates it. Instead, it buffers chunks and validates them first."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./52f7af62354a.png",alt:'Our server sends save_article_schema and a user message; the Anthropic API shows chunks "abstract", "This paper" and "pre".'})}),`
`,(0,n.jsx)(r.p,{children:"The API waits for complete top-level key-value pairs before sending anything. For example, if your tool expects this structure:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`{
  "abstract": "This paper presents a novel...",
  "meta": {
    "word_count": 847,
    "review": "This paper introduces QuanNet..."
  }
}
`})}),`
`,(0,n.jsx)(r.p,{children:"The API will:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["Wait until the entire ",(0,n.jsx)(r.code,{children:"abstract"})," value is complete"]}),`
`,(0,n.jsx)(r.li,{children:"Validate that key-value pair against your schema"}),`
`,(0,n.jsxs)(r.li,{children:["Send all the buffered chunks for ",(0,n.jsx)(r.code,{children:"abstract"})," at once"]}),`
`,(0,n.jsxs)(r.li,{children:["Repeat the process for the ",(0,n.jsx)(r.code,{children:"meta"})," object"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./a60c092a4b7a.png",alt:'Four buffered chunks join into one "abstract" key and value, which the Anthropic API checks against save_article_schema.'})}),`
`,(0,n.jsx)(r.p,{children:"This validation process explains why you see delays followed by bursts of text, even with streaming enabled. The chunks are being held back until a complete, valid top-level key-value pair is ready."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./1a9a0fe5d50b.png",alt:'The API buffers four chunks until the top level "abstract" key-value pair is valid, then sends all four to our server.'})}),`
`,(0,n.jsx)(r.h2,{id:"fine-grained-tool-calling",children:"Fine-Grained Tool Calling"}),`
`,(0,n.jsx)(r.p,{children:"If you need faster, more granular streaming - perhaps to show users immediate updates or start processing partial results quickly - you can enable fine-grained tool calling."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./ac9598d42c5f.png",alt:"Diagram of the Anthropic API sending groups of partial JSON chunks to the server, each group ending mid value, not at a key."})}),`
`,(0,n.jsx)(r.p,{children:"Fine-grained tool calling does one main thing: it disables JSON validation on the API side. This means:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"You get chunks as soon as Claude generates them"}),`
`,(0,n.jsx)(r.li,{children:"No buffering delays between top-level keys"}),`
`,(0,n.jsx)(r.li,{children:"More traditional streaming behavior"}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Critical:"})," JSON validation is disabled - your code must handle invalid JSON"]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Enable it by setting ",(0,n.jsx)(r.code,{children:"eager_input_streaming"})," to ",(0,n.jsx)(r.code,{children:"True"})," on the tool:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`run_conversation(
    messages, 
    tools=[{**save_article_schema, "eager_input_streaming": True}]
)
`})}),`
`,(0,n.jsxs)(r.p,{children:["With fine-grained tool calling, you might receive a ",(0,n.jsx)(r.code,{children:"word_count"})," value much earlier in the stream, without waiting for the entire ",(0,n.jsx)(r.code,{children:"meta"})," object to be completed."]}),`
`,(0,n.jsx)(r.h2,{id:"handling-invalid-json",children:"Handling Invalid JSON"}),`
`,(0,n.jsxs)(r.p,{children:["When using fine-grained tool calling, Claude might generate invalid JSON like ",(0,n.jsx)(r.code,{children:'"word_count": undefined'})," instead of a proper number. Your application needs to handle these cases gracefully. With ",(0,n.jsx)(r.code,{children:"client.messages.stream"}),", the SDK parses the chunks as they arrive. It raises a ",(0,n.jsx)(r.code,{children:"ValueError"})," on JSON like the ",(0,n.jsx)(r.code,{children:"undefined"})," example, so wrap the whole loop in ",(0,n.jsx)(r.code,{children:"try"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`try:
    for chunk in stream:
        if chunk.type == "input_json":
            current_args = chunk.snapshot
except ValueError as error:
    # The arguments are incomplete, so don't run the tool with them
    print(error)
`})}),`
`,(0,n.jsx)(r.p,{children:"Without fine-grained tool calling, the API's validation would catch this error and potentially wrap problematic values in strings, which might not match your expected schema."}),`
`,(0,n.jsx)(r.h2,{id:"when-to-use-fine-grained-tool-calling",children:"When to Use Fine-Grained Tool Calling"}),`
`,(0,n.jsx)(r.p,{children:"Consider enabling fine-grained tool calling when:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"You need to show users real-time progress on tool argument generation"}),`
`,(0,n.jsx)(r.li,{children:"You want to start processing partial tool results as quickly as possible"}),`
`,(0,n.jsx)(r.li,{children:"The buffering delays negatively impact your user experience"}),`
`,(0,n.jsx)(r.li,{children:"You're comfortable implementing robust JSON error handling"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"For most applications, the default behavior with validation is perfectly adequate. But when you need that extra responsiveness, fine-grained tool calling gives you the control to get chunks as fast as Claude can generate them."}),`
`,(0,n.jsx)(i,{})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["LessonDownloads","Video"];export{i as default};