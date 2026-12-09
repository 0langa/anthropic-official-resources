import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...t.components},{Blank:i,GenericPrompt:o,Tab:s,Tabs:c}=r;return i||a("Blank",!0),o||a("GenericPrompt",!0),s||a("Tab",!0),c||a("Tabs",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["A skill is rarely right the first time. To improve it, run it, judge the output yourself, and show Claude what better looks like. A ",(0,n.jsx)(r.strong,{children:"skill"})," is a set of written instructions that Claude opens when a job matches it."]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will run your skill, improve the output yourself, and ask Claude to change the skill’s instructions so that it does better next time."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Start a new chat"}),", so that Claude has only the skill to go on. Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". Run your skill on a made-up example, or on something of your own."]}),`
`]}),`
`,(0,n.jsxs)(c,{title:"Pick one",children:[(0,n.jsxs)(s,{label:"A made-up example",children:[(0,n.jsx)(r.p,{children:"Nothing to share."}),(0,n.jsx)(o,{children:(0,n.jsxs)(r.p,{children:["Make up a realistic input for my ",(0,n.jsx)(i,{id:"name-of-your-skill",children:"[name of your skill]"})," skill and show it to me. Then use the skill on it."]})})]}),(0,n.jsxs)(s,{label:"Something of your own",children:[(0,n.jsx)(r.p,{children:"Within your sharing rules."}),(0,n.jsx)(o,{children:(0,n.jsxs)(r.p,{children:["Use my ",(0,n.jsx)(i,{id:"name-of-your-skill",children:"[name of your skill]"})," skill on this: ",(0,n.jsx)(i,{id:"something-real",children:"[something real]"})]})})]})]}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Improve the output yourself. Copy it into a document and edit it until it is the version you wanted. If it is already that good, run the skill on something harder."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Give your version back to Claude, and ask what it would change in the skill."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(r.p,{children:"This is a better version of it:"}),(0,n.jsx)(i,{id:"your-improved-version",children:"[your improved version]"}),(0,n.jsx)(r.p,{children:"What would you change about the instructions in the skill in order to do this more reliably?"})]}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Ask Claude to make the changes, then read the instructions again. Tell Claude about anything you would still make better. If Claude can’t change the skill itself, ask it for a step-by-step guide."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Make those changes to the skill. Then show me the instructions."})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"To improve a skill, run it, improve the output yourself, and show Claude your better version. Then ask what it would change in the instructions."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","GenericPrompt","Tab","Tabs"];export{i as default};