import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...e(),...t.components},{Blank:i,BlankField:o,GenericPrompt:s}=r;return i||a("Blank",!0),o||a("BlankField",!0),s||a("GenericPrompt",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["An ",(0,n.jsx)(r.strong,{children:"eval"})," is a reusable way to tell whether your skill did a good job. It names the attributes of a good output, and says what passing looks like for each one. You know what good looks like in your work, so write the first version yourself."]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will write an eval for your skill, ask Claude to help you improve it, and use it to grade a result."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"A real eval"})}),`
`,(0,n.jsx)(r.p,{children:"This eval is for an AI that reviews clinical trial documents and flags possible errors. Each error it flagged was graded against seven criteria. Here are three of them."}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"What it checks"}),(0,n.jsx)(r.th,{children:"Passes when"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:"Is the error real?"})}),(0,n.jsx)(r.td,{children:"The document’s own text proves the error. For example, two sections give different sample sizes."})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:"Does it affect the results?"})}),(0,n.jsx)(r.td,{children:"Correcting it would change the trial’s rule for declaring success, its stated statistical power, or the width of its confidence intervals."})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:"Is it a mistake, not a choice?"})}),(0,n.jsx)(r.td,{children:"It looks like an oversight. If the document explains the choice, or a careful author could reasonably have made it on purpose, it fails."})]})]})]}),`
`,(0,n.jsx)(o,{id:"your-eval",label:"Write your eval",placeholder:`1. Attribute: what passing looks like
2. Attribute: what passing looks like
3. Attribute: what passing looks like`,rows:5,children:(0,n.jsx)(r.p,{children:"Write three attributes of a good output from your skill. After each one, write a line that says what passing looks like."})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat. Ask Claude to help you improve what you wrote."}),`
`]}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsxs)(r.p,{children:["Here is an eval I wrote for my ",(0,n.jsx)(i,{id:"name-of-your-skill",children:"[name of your skill]"})," skill:"]}),(0,n.jsx)(i,{id:"your-eval",children:"[your eval]"}),(0,n.jsx)(r.p,{children:"How would you improve it? Point out any line that two people could grade differently, and anything important I left out. Suggest changes, but don't rewrite it for me."})]}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Decide which suggestions to take. Edit your eval in the box above. Claude’s suggestions are advice, and you decide what counts as good."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Start a new chat"}),", so that Claude has only the skill to go on. Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". Run the skill."]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the new chat:"}),`
`,(0,n.jsx)(s,{children:(0,n.jsxs)(r.p,{children:["Make up a realistic input for my ",(0,n.jsx)(i,{id:"name-of-your-skill",children:"[name of your skill]"})," skill and show it to me. Then use the skill on it."]})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Grade the result yourself, then ask Claude to grade it. Where the two of you disagree, the line is too vague, so rewrite it."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsx)(r.p,{children:"Grade that result against this eval:"}),(0,n.jsx)(i,{id:"your-eval",children:"[your eval]"}),(0,n.jsx)(r.p,{children:"Give me pass or fail for each line, with the evidence."})]}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsx)(r.li,{children:"Save the eval with the skill."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(s,{children:(0,n.jsxs)(r.p,{children:["Add the final eval to the end of my ",(0,n.jsx)(i,{id:"name-of-your-skill",children:"[name of your skill]"})," skill, under the heading “How to check the result.” Then show me the instructions."]})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"An eval is a reusable way to tell whether a result is good. Write it yourself first, because you know what good looks like. Then use AI to make it sharper."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","BlankField","GenericPrompt"];export{i as default};