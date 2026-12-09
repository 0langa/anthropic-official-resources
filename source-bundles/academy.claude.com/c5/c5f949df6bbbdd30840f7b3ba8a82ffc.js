import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...t.components},{Callout:i,GenericPrompt:o}=r;return i||a("Callout",!0),o||a("GenericPrompt",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Claude doesn’t give exactly the same answer twice, so one run of a benchmark is like a single measurement. You need a replicate."}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will run your benchmark twice and see how much the result varies when nothing has changed."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Start a new chat"}),", so that nothing you said earlier affects the result. Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". Run your benchmark. You should get a table of five items, each marked pass or fail, with no questions first."]}),`
`]}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Run my benchmark."})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsx)(r.p,{children:"If Claude asks where the inputs are, they were not saved in the skill. Go back to the chat where you built the benchmark, and ask Claude to put all five inputs in the skill, word for word."})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Start a second new chat"}),", so that Claude can’t reread its first answers. Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". Send the same prompt."]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["Compare the two tables. Nothing changed between the runs, so any item that changed is ",(0,n.jsx)(r.strong,{children:"noise"}),". Keep both tables. They are your ",(0,n.jsx)(r.strong,{children:"baseline"})," for the next time a new model comes out."]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Before you believe a change in any AI result, run the same test twice. A gain that is no bigger than the difference between those two runs is not a gain."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","GenericPrompt"];export{i as default};