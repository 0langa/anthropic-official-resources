import{n as e,r as t}from"../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("Callout",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When you ask for JSON in a prompt, Claude might use different field names from one reply to the next. But your app needs the same fields every time."}),`
`,(0,n.jsx)(r.p,{children:`For example, a company that manages apartments has an app where tenants report problems. A tenant writes, "I'm in apartment 4B, and the pipe under my kitchen sink is leaking." The app asks Claude to turn the tenant's message into a repair ticket:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-json",children:`{
  "unit": "4B",
  "trade": "plumbing",
  "urgent": true,
  "summary": "The pipe under the kitchen sink is leaking."
}
`})}),`
`,(0,n.jsx)(r.p,{children:"The app then reads the ticket and sends a plumber to apartment 4B. To help each tenant, the app needs these four fields in every ticket."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To get the same fields every time, list the fields in a JSON schema, and send the schema with your request. Then check that Claude finished the reply."})}),`
`,(0,n.jsx)(r.h2,{id:"write-a-json-schema",children:"Write a JSON schema"}),`
`,(0,n.jsxs)(r.p,{children:["A JSON schema lists the fields that you want from Claude and the type of value that goes in each field, such as text or a number. ",(0,n.jsx)(r.strong,{children:"Include only the fields that your app needs"}),", because extra fields make Claude's replies slower and more expensive."]}),`
`,(0,n.jsx)(r.p,{children:"For example, the repair app needs four fields in each ticket:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:"unit"}),":"]})," the apartment that needs a repair"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:"trade"}),":"]})," the kind of worker to send"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:"urgent"}),":"]})," whether the worker needs to come right away"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:"summary"}),":"]})," a short description of the problem"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Here's the JSON schema for a repair ticket:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`TICKET_SCHEMA = {
    "type": "object",
    "properties": {
        "unit": {"type": "string"},
        "trade": {
            "type": "string",
            "enum": ["plumbing", "electrical", "heating", "other"],
        },
        "urgent": {"type": "boolean"},
        "summary": {"type": "string"},
    },
    "required": ["unit", "trade", "urgent", "summary"],
    "additionalProperties": False,
}
`})}),`
`,(0,n.jsx)(r.p,{children:"The schema has three main parts:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"properties"})})," lists each field and its type. For example, ",(0,n.jsx)(r.code,{children:"urgent"})," is a Boolean, so the value is always true or false. For ",(0,n.jsx)(r.code,{children:"trade"}),", the ",(0,n.jsx)(r.code,{children:"enum"})," list gives the values that Claude can choose from. Claude might change a value's capitalization, so your app should ignore capitalization when it reads the value."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"required"})})," lists the fields that every ticket must include."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"additionalProperties"})})," is set to ",(0,n.jsx)(r.code,{children:"False"})," so that Claude doesn't add other fields. The API requires this setting."]}),`
`]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["If some information might be missing, let the field be ",(0,n.jsx)(r.code,{children:"null"}),"."]})," For example, a tenant might forget to give an apartment number. If you change ",(0,n.jsx)(r.code,{children:"unit"})," to ",(0,n.jsx)(r.code,{children:'{"type": ["string", "null"]}'}),", Claude can write ",(0,n.jsx)(r.code,{children:"null"}),", and then your app can ask the tenant for the number. Otherwise, Claude has to write something for ",(0,n.jsx)(r.code,{children:"unit"})," and might guess."]})}),`
`,(0,n.jsx)(r.h2,{id:"send-the-schema-with-your-request",children:"Send the schema with your request"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["To send your JSON schema to Claude, add the schema to ",(0,n.jsx)(r.code,{children:"output_config"})," in your request."]})," With Claude Opus 5, the finished reply then follows the schema. This feature of the Claude API is called ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/structured-outputs",children:"structured outputs"}),"."]}),`
`,(0,n.jsx)(r.p,{children:"For example, here's how the repair app sends Claude a tenant's message and the schema:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import anthropic

client = anthropic.Anthropic()


def ask_claude(message, max_tokens):
    return client.messages.create(
        model="claude-opus-5",
        max_tokens=max_tokens,
        messages=[{
            "role": "user",
            "content": f"Write a repair ticket for this message: {message}",
        }],
        output_config={  # send the schema
            "format": {"type": "json_schema", "schema": TICKET_SCHEMA}
        },
    )
`})}),`
`,(0,n.jsx)(r.p,{children:"The prompt doesn't need to list the fields, because the schema already does."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"If you've been using prefill to get JSON, use a JSON schema instead."})," With prefill, you write the start of Claude's reply, and Claude continues from there. Prefill doesn't work with structured outputs. On Claude 4.6 and later models, any request with prefill returns a 400 error."]})}),`
`,(0,n.jsx)(o,{question:"A calendar app asks Claude to find the name and date of an event in an email. The app needs fields called `name` and `date`, but Claude sometimes calls the first field `title`. How can the app's developers get the same fields every time?",options:[{label:"Add an example of the JSON to the prompt",feedback:"An example helps, but Claude might still use a different name in some replies."},{label:"Send Claude a JSON schema that requires both fields",correct:!0,feedback:"Right: Claude uses the field names in your schema."},{label:"Make the app look for `title`, too",feedback:"Claude might use another name next time."}]}),`
`,(0,n.jsx)(r.h2,{id:"check-that-claude-finished-the-reply",children:"Check that Claude finished the reply"}),`
`,(0,n.jsxs)(r.p,{children:["Even with a JSON schema, Claude might stop before the JSON is complete. And on ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/structured-outputs/later-models",children:"models later than Claude 5.5"}),", the reply might not follow the schema. ",(0,n.jsxs)(r.strong,{children:["Before your app uses the JSON, check ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons",children:(0,n.jsx)(r.code,{children:"stop_reason"})})," in the API response."]})," The ",(0,n.jsx)(r.code,{children:"stop_reason"})," value tells you why Claude stopped, so your app can catch both problems:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:(0,n.jsx)(r.code,{children:"stop_reason"})}),(0,n.jsx)(r.th,{children:"What it means"}),(0,n.jsx)(r.th,{children:"What to do"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"end_turn"})}),(0,n.jsx)(r.td,{children:"Claude finished the reply"}),(0,n.jsx)(r.td,{children:"Use the JSON"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"max_tokens"})}),(0,n.jsxs)(r.td,{children:["Claude reached the ",(0,n.jsx)(r.code,{children:"max_tokens"})," limit in your request"]}),(0,n.jsx)(r.td,{children:"Try again with a higher limit"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"refusal"})}),(0,n.jsx)(r.td,{children:"Claude declined to reply"}),(0,n.jsx)(r.td,{children:"Have a person handle the request"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsxs)("code",{className:"cds-inline-code",children:["schema_",(0,n.jsx)("wbr",{className:"sm:hidden"}),"enforcement_",(0,n.jsx)("wbr",{className:"sm:hidden"}),"failed"]})}),(0,n.jsx)(r.td,{children:"Claude's reply didn't follow the schema"}),(0,n.jsx)(r.td,{children:"Try again once, or have a person handle the request"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"Any other value"}),(0,n.jsx)(r.td,{children:"Claude stopped for another reason"}),(0,n.jsx)(r.td,{children:"Don't use the JSON"})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:["For example, the ",(0,n.jsx)(r.code,{children:"max_tokens"})," value in your request limits how much Claude can think and write. If Claude reaches the limit in the middle of a repair ticket, the ticket gets cut off:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-plaintext",children:`{
  "unit": "4B",
  "trade": "plumbing",
  "urgent": true,
  "summary": "The pipe under the
`})}),`
`,(0,n.jsxs)(r.p,{children:["The API doesn't return an error when a reply gets cut off, so your app needs to check ",(0,n.jsx)(r.code,{children:"stop_reason"})," every time. Here's how the repair app checks:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import json


def handle_message(message):
    response = ask_claude(message, max_tokens=4000)
    if response.stop_reason == "max_tokens":  # cut off, so try again
        response = ask_claude(message, max_tokens=16000)

    if response.stop_reason == "end_turn":  # finished, so use the JSON
        text = next(b.text for b in response.content if b.type == "text")
        send_worker(json.loads(text))
    else:  # anything else, so ask a person
        send_to_manager(message)
`})}),`
`,(0,n.jsx)(r.p,{children:"If Claude finished the ticket, the app sends a worker. If the ticket is cut off twice or Claude stops for any other reason, the app sends the tenant's message to the building's manager."}),`
`,(0,n.jsxs)(r.p,{children:["The code above doesn't handle API errors, such as a rate limit error. In your own app, ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/api/handle-errors",children:"handle those errors"})," too, so that no message gets lost."]}),`
`,(0,n.jsx)(r.p,{children:"A finished ticket can still have a wrong detail, such as the wrong apartment. So before the app sends a worker, it should check that the tenant lives in the apartment on the ticket."}),`
`,(0,n.jsx)(s,{name:"CheckStopReason",title:"See why your app should check stop_reason"}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-your-own-app",children:"Try it in your own app"}),`
`,(0,n.jsx)(r.p,{children:"Choose a request in your own app that needs JSON from Claude. Then follow these steps:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Write a JSON schema with the fields that your app needs."}),`
`,(0,n.jsxs)(r.li,{children:["Add the schema to ",(0,n.jsx)(r.code,{children:"output_config"})," in your request."]}),`
`,(0,n.jsxs)(r.li,{children:["Check ",(0,n.jsx)(r.code,{children:"stop_reason"})," before your app uses the JSON. If the reply was cut off, try again with a higher limit."]}),`
`,(0,n.jsxs)(r.li,{children:["Test your code by setting ",(0,n.jsx)(r.code,{children:"max_tokens"})," to 20 in your first request. Claude's reply should get cut off, and then your app should try again."]}),`
`,(0,n.jsxs)(r.li,{children:["Change ",(0,n.jsx)(r.code,{children:"max_tokens"})," back."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","QuickCheck","ResourceWidget"];export{i as default};