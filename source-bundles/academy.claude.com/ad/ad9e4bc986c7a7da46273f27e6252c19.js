import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Blank:i,BlankField:o,Callout:s,GenericPrompt:c}=r;return i||a("Blank",!0),o||a("BlankField",!0),s||a("Callout",!0),c||a("GenericPrompt",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["One way to make a skill is to give Claude instructions upfront. Another approach is to do some work yourself, and then ask Claude to create a skill that outlines the workflow you just went through, so that you don’t have to do it all again the next time. A ",(0,n.jsx)(r.strong,{children:"skill"})," is a set of written instructions that Claude opens when a job matches it."]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will create a skill that edits a paragraph for clarity. You will rewrite a poorly written paragraph yourself, ask Claude to work out the rules you followed, turn those rules into a skill, and test the skill on a second paragraph."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsx)(s,{type:"note",title:"A poorly written paragraph",children:(0,n.jsx)(r.p,{children:"It has been widely observed by a number of investigators in the field that, with respect to the storage of samples, there are a variety of different factors, including but not limited to temperature, duration and the number of freeze-thaw cycles, which may potentially have an impact on the quality of the RNA that is subsequently extracted, and it was therefore decided that, for the purposes of the present study, an assessment of sample integrity would be performed prior to the utilization of any samples in downstream analyses, in order that samples of insufficient quality could be excluded."})}),`
`,(0,n.jsx)(o,{id:"your-rewrite",label:"First, on your own",rows:5,children:(0,n.jsx)(r.p,{children:"Rewrite the paragraph above for clarity."})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat and give Claude both versions."}),`
`]}),`
`,(0,n.jsxs)(c,{children:[(0,n.jsx)(r.p,{children:"Here is a poorly written paragraph:"}),(0,n.jsx)(r.p,{children:"It has been widely observed by a number of investigators in the field that, with respect to the storage of samples, there are a variety of different factors, including but not limited to temperature, duration and the number of freeze-thaw cycles, which may potentially have an impact on the quality of the RNA that is subsequently extracted, and it was therefore decided that, for the purposes of the present study, an assessment of sample integrity would be performed prior to the utilization of any samples in downstream analyses, in order that samples of insufficient quality could be excluded."}),(0,n.jsx)(r.p,{children:"Here is my better rewrite of it:"}),(0,n.jsx)(i,{id:"your-rewrite",children:"[your rewrite]"}),(0,n.jsx)(r.p,{children:"Can you extrapolate the implicit rules I followed when rewriting this paragraph?"})]}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Read the rules and decide whether you agree. Tell Claude which rules to change, drop or add."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Ask Claude to make the skill. If Claude can’t save skills for you, ask it for a step-by-step guide."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(c,{children:(0,n.jsx)(r.p,{children:"Make a skill so that when I say “edit for clarity” it follows those rules."})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Ask to see the skill. Then give Claude any feedback that would improve it."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(c,{children:(0,n.jsx)(r.p,{children:"Show me a diagram of the skill where I can see the instructions written as markdown."})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Start a new chat"}),", so that Claude can’t see your rewrite or the rules and only the skill carries over. Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". You should see an empty chat."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the new chat:"}),`
`,(0,n.jsxs)(c,{children:[(0,n.jsx)(r.p,{children:"Here is a poorly written paragraph. Edit it for clarity."}),(0,n.jsx)(r.p,{children:"In terms of the microscope booking situation, it should be noted that there has been a not insignificant increase in the level of demand for the confocal over the course of the last several months, which is due to the fact that a number of new projects have been initiated, and as a consequence of this it is being proposed that a modification be made to the existing booking system whereby the maximum duration of any individual session would be limited to three hours, with the implementation of this change being anticipated to take place at the beginning of next month, subject to the receipt of feedback from users."})]}),`
`,(0,n.jsx)(s,{type:"note",title:"What to look for",children:(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Your rules."})," Check the edit against the rules you agreed on. Each one should show in the result."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Anything you would still change."})," That is a rule you follow that the skill does not have yet. Ask Claude to add it to the skill, so that you don’t have to say it again."]}),`
`]})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"When you have done a piece of work well, ask Claude to work out the rules you followed and save them as a skill. Your own work shows Claude things you would not have thought to write down."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","BlankField","Callout","GenericPrompt"];export{i as default};