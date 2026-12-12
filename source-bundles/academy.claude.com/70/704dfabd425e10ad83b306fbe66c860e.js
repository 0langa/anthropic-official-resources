import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...t.components},{GenericPrompt:i,ResourceWidget:o}=r;return i||a("GenericPrompt",!0),o||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["An ",(0,n.jsx)(r.strong,{children:"agent"})," is an AI that works toward a goal on its own. It takes a step, checks what came back, decides what to do next, and repeats until the job is done."]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will build an agent that sends you a weekly report on what is new in your field. You will do the work with Claude once, turn it into a skill, and then make it run on its own every Monday."}),`
`,(0,n.jsx)(r.h2,{id:"see-the-difference",children:"See the difference"}),`
`,(0,n.jsx)(o,{name:"ChatOrAgent",title:"One job in a chat and with an agent"}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat."}),`
`]}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"What are the most interesting things that have come out in the past week related to my line of work? Include news, new papers and preprints. Give me a link and a date for each one."})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"Give Claude feedback on what it found. For example, “I already knew about these,” or “this one is outside my area.” Then ask what you are missing."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"What else might I not think to look up, but would be helpful for me to keep tabs on? Pull those in too."})}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Ask for one idea. When you get it, tell Claude what would make it even more helpful."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Based on all of this, give me one idea for something I might do differently in my work."})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Turn the work you just did into a skill. You can then trigger the report at any time. If Claude can’t save skills for you, ask it for a step-by-step guide."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"I would love to get a report like this every week. Set up a skill so that when I say “give me my weekly news report,” you do all of this again, with my feedback built in."})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsx)(r.li,{children:"Ask Claude to compare a skill with an agent. Notice which pieces the agent has that your skill does not."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"I want to turn this skill into an agent. First I want to understand the difference. Make me a visualization that compares the anatomy of this skill with the anatomy of an agent that has the same objective, so I can see what additional pieces would turn this into an agent."})}),`
`,(0,n.jsxs)(r.ol,{start:"6",children:[`
`,(0,n.jsx)(r.li,{children:"Make it run on its own. Talk it through with Claude until everything is set up. If your plan can’t schedule work, trigger the skill yourself each Monday."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"I want this to run every Monday at 9 a.m. We will need to figure out the best way for me to receive these news briefings. Give me your top three recommendations and what, if true, would make each recommendation the best one. Then go ahead and build the agent."})}),`
`,(0,n.jsxs)(r.ol,{start:"7",children:[`
`,(0,n.jsx)(r.li,{children:"Ask for a diagram of the workflow."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Now make a diagram to help me understand the workflow that the agent will follow, broken down into granular steps, with an input and an output at every step."})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsxs)(r.p,{children:["An ",(0,n.jsx)(r.strong,{children:"agent"})," is an AI that works toward a goal on its own. One way to build one is to do the work with Claude once, save it as a skill, and then give the skill a schedule."]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["GenericPrompt","ResourceWidget"];export{i as default};