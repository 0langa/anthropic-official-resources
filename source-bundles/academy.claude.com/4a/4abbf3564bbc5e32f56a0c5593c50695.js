import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...t.components},{BlankField:i,GenericPrompt:o}=r;return i||a("BlankField",!0),o||a("GenericPrompt",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"In this exercise you will give Claude an instruction, then see whether it carries over to a new chat. You will also practice “feeling around” the edge of Claude’s capabilities: you try something, see where it stops working, and ask Claude why. This is a helpful skill to build, because capabilities change all the time."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsx)(i,{id:"how-you-d-make-every-answer-a-table",label:"First, on your own",placeholder:"I’d…",children:(0,n.jsx)(r.p,{children:"Suppose you wanted every answer from Claude, in every chat from now on, to come as a table. What steps would you follow to ensure Claude always answers in table form?"})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Open your course chat."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Copy and paste this prompt:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"From now on, any answer you give me should be in the form of a table."})}),`
`,(0,n.jsx)(r.p,{children:"Then ask a question:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"I am experimenting with ways to work in a more AI-fluent way. What makes a good first experiment?"})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"You should get a table."}),`
`]}),`
`,(0,n.jsx)(i,{id:"will-the-new-chat-answer-in-a-table",label:"Before you go on",placeholder:"Yes or no, because…",children:(0,n.jsx)(r.p,{children:"Next, you will start a brand-new chat and ask the same question. Will the answer be a table? Say why."})}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Now start a new chat."})," Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". You should see an empty chat, with none of your earlier messages in it."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the new, empty chat, ask the same question:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"I am experimenting with ways to work in a more AI fluent way. What makes a good first experiment?"})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Claude likely did not answer in the form of a table, so now you need to troubleshoot. When troubleshooting with AI, the best first step is simply to tell it what problem you are having and ask it to help you solve it."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"In a different chat, I asked you to answer all my questions in the form of a table, but you did not do that here. What would I have to do for you to answer all my questions as tables in the future? Give me a step-by-step guide."})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["Claude probably told you to go to ",(0,n.jsx)(r.strong,{children:"Settings"})," and add this as a standing instruction. Follow those steps. If you get confused, ask Claude for help."]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Start another new chat."})," Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". Again, you should see an empty chat."]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the new, empty chat, ask the same question again:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"I am experimenting with ways to work in a more AI fluent way. What makes a good first experiment?"})}),`
`,(0,n.jsxs)(r.ol,{start:"7",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["This time you should get a table. The table instruction was only an illustration, so go back to ",(0,n.jsx)(r.strong,{children:"Settings"})," and delete the instruction now. If you need help, ask Claude."]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Go back to your course chat. It still holds the table instruction you typed there, so undo that too."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In your course chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"You can stop answering in tables now. Answer in whatever form suits the question."})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"As you work more with AI, you will start to build a system where the AI can access the information it needs to be most helpful to you, so you are not starting from scratch with every conversation. Instructions are one way."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["BlankField","GenericPrompt"];export{i as default};