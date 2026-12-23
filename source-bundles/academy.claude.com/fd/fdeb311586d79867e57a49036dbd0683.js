import{n as e,r as t}from"../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,ResourceWidget:o}=r;return i||a("Callout",!0),o||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When people chat with Claude in your app, they expect Claude to remember what they've said. But the Claude API doesn't remember earlier messages. So your app needs to send Claude the whole conversation with each new message."}),`
`,(0,n.jsx)(r.p,{children:"For example, an online clothing shop's app lets customers ask Claude about returns. Here's a chat with a customer named Leo, who wants to return a rain jacket:"}),`
`,(0,n.jsx)(o,{name:"ReturnsChat",title:"A chat between Leo and Claude in the shop's app"}),`
`,(0,n.jsx)(r.p,{children:`If the app sent only Leo's question, Claude wouldn't know what "it" means.`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To help Claude remember a conversation, save every message in a list. Send Claude the whole list with each new message, and don't change what's already in the list."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The shop and its app are made up for this tutorial."})," Before you run any code, follow the ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/get-started",children:"quickstart"})," to set up the Claude API."]})}),`
`,(0,n.jsx)(r.h2,{id:"save-the-conversation-in-a-list",children:"Save the conversation in a list"}),`
`,(0,n.jsx)(r.p,{children:`Your app keeps one list of messages for each conversation. When someone writes a new message, your app does two things. Here's what the shop's app does when Leo asks, "Can I still return it?"`}),`
`,(0,n.jsx)(o,{name:"TwoThings",title:"The two things the app does with the list of messages"}),`
`,(0,n.jsxs)(r.p,{children:["In the shop's app, the list is named ",(0,n.jsx)(r.code,{children:"history"}),", and a function named ",(0,n.jsx)(r.code,{children:"ask"})," does both things. Click any part of the code to see what that part does:"]}),`
`,(0,n.jsx)(o,{name:"AskFunction",title:"The ask function"}),`
`,(0,n.jsxs)(r.p,{children:["To try the ",(0,n.jsx)(r.code,{children:"ask"})," function, put these setup lines at the top of your file:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import anthropic

client = anthropic.Anthropic()
SYSTEM_PROMPT = ("You answer questions about returns for a clothing shop. "
                 "Unworn items can be returned within 30 days of delivery.")
`})}),`
`,(0,n.jsxs)(r.p,{children:["Leo's conversation starts with an empty list. Then the app calls ",(0,n.jsx)(r.code,{children:"ask"})," each time Leo writes:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`history = []

ask(history, "My rain jacket from order 4821 was delivered on November 2. "
             "It's unworn, but a size too small.")
response = ask(history, "Can I still return it?")
`})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Start a new list for each conversation."})," If two customers shared a list, Claude could tell one customer about the other customer's order."]})}),`
`,`
`,(0,n.jsxs)(r.p,{children:["If you don't want to send the whole conversation every time, try ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/message-threads",children:"message threads"}),", a beta feature."]}),`
`,(0,n.jsx)(r.h2,{id:"save-all-of-claudes-reply",children:"Save all of Claude's reply"}),`
`,(0,n.jsx)(r.p,{children:"Claude's reply can include more than the answer that people read. The reply comes in pieces called blocks, and two kinds are common:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Thinking blocks"})," contain Claude's thinking before the answer. With Claude Opus 5.6, the blocks look empty by default, but they still contain the full thinking in encrypted form."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Text blocks"})," contain the answer."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Save every block exactly as Claude sent it, even the blocks that look empty. When your app sends the thinking blocks back with the next message, Claude can build on that thinking."}),`
`,(0,n.jsxs)(r.p,{children:["The ",(0,n.jsx)(r.code,{children:"ask"})," function saves every block, because ",(0,n.jsx)(r.code,{children:"response.content"})," is Claude's whole reply. To show people only the answer, pick out the text blocks:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`for block in response.content:
    if block.type == "text":
        print(block.text)
`})}),`
`,(0,n.jsx)(r.h2,{id:"dont-change-what-youve-already-sent",children:"Don't change what you've already sent"}),`
`,(0,n.jsx)(r.p,{children:"During a conversation, keep three things the same:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Every message in the list, including Claude's replies"}),`
`,(0,n.jsx)(r.li,{children:"The system prompt"}),`
`,(0,n.jsx)(r.li,{children:"Any tools, which are functions that Claude can use"}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["If your app changes one of these, Claude's saved thinking no longer matches the conversation. On ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks#outcomes",children:"some models"}),", including Claude Opus 5.6, the API can then return a 400 error instead of a reply. If your app needs to change one of these, see ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/change-tools-or-instructions",children:"what to do instead"}),"."]}),`
`,(0,n.jsx)(r.p,{children:"If an earlier message is wrong, put the correction in the next message. For example, Leo might realize that he gave the wrong order number. The app keeps Leo's first message as it is, and Leo gives the right number in his next message."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Tell Claude today's date."}),` Claude doesn't know the date, which is why Claude told Leo, "Yes, as long as today is December 2 or earlier." If your app's answers depend on the date, start the person's next message with a sentence like "Today's date is November 19, 2026." Don't put the date in the system prompt, because the system prompt needs to stay the same during a conversation.`]})})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","ResourceWidget"];export{i as default};