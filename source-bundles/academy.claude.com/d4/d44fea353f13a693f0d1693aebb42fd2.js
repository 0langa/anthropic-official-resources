import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",...e(),...t.components},{Blank:i,GenericPrompt:o}=r;return i||a("Blank",!0),o||a("GenericPrompt",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Public benchmarks say little about your own work. A small benchmark of your own lets you measure whether AI is getting better at the things you care about."}),`
`,(0,n.jsx)(r.p,{children:"In this exercise Claude will draft a five-item benchmark for your work, you will improve it, and you will save it so that you can run it at any time."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.p,{children:["Each ",(0,n.jsx)(r.strong,{children:"item"})," has two parts: an input, and what good looks like. The input is the actual material that Claude works on, such as a paragraph from a draft, written out in full. It has to be exactly the same every time you run the benchmark, or you can’t compare the results."]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat. Ask Claude for a first draft."}),`
`]}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsx)(r.p,{children:"Based on what you know about my work, draft a five-item benchmark that would show whether AI is getting better at the things I care about. Make at least two items hard enough that you would probably fail them today."}),(0,n.jsx)(r.p,{children:"For each item, write out a short made-up input in full, as text, and say what a passing answer looks like. Don't just describe the input, and don't rely on any file from me."})]}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Give Claude feedback. Imagine that someone you work with proposed these items. Which ones don’t matter? Which are too easy? Where is “what good looks like” wrong? Tell Claude, and see what it changes."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Replace the made-up inputs with real ones. This is optional. Real material from your own work makes the results mean more. Use only what your sharing rules allow, because it will be saved in the skill. You can replace one input or all five."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsxs)(o,{children:[(0,n.jsxs)(r.p,{children:["Replace the input for item ",(0,n.jsx)(i,{id:"the-item-number",children:"[the item number]"})," with this real one, and update what a passing answer looks like:"]}),(0,n.jsx)(i,{id:"your-real-input-pasted-as-text",children:(0,n.jsx)(r.p,{children:"[your real input, pasted as text]"})})]}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Save the benchmark as a skill. You can then run it in any chat by typing “run my benchmark.”"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Save this as a skill so that when I say “run my benchmark,” you answer all five items, grade each one, and give me a table of pass or fail with the reason. Put the five inputs and the passing criteria inside the skill, word for word, so that it runs without asking me anything. Then show me the skill."})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsx)(r.li,{children:"Check the skill. You should see all five inputs written out in full. If any input is only described, ask Claude to write it out and save the skill again."}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Build your benchmark from your own work, keep it small, and include items that Claude can’t do yet. The items Claude fails today are the ones that will show you progress."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","GenericPrompt"];export{i as default};