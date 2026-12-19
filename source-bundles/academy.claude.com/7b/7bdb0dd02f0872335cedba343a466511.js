import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Blank:i,Callout:o,GenericPrompt:s,ResourceWidget:c}=r;return i||a("Blank",!0),o||a("Callout",!0),s||a("GenericPrompt",!0),c||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["When you face a choice, use AI to model the decision, not to make it. A ",(0,n.jsx)(r.strong,{children:"decision model"})," is a table that lists the criteria for the choice, how much each criterion counts (its weight), and a score for every option. This allows you to put the AI to work while staying in control of decisions."]}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will work on a real decision that you face now. You will ask Claude to build a decision model, then ask it for a briefing that helps you make the decision."}),`
`,(0,n.jsx)(r.h2,{id:"see-a-decision-model",children:"See a decision model"}),`
`,(0,n.jsx)(c,{name:"JournalChoice",title:"A decision model for three journals"}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Think of a decision you face in your work, with two to four options. For example: which instrument to buy, which method to use, or which journal to submit to. Pick one that your sharing rules allow you to discuss."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Go to your course chat and ask Claude to build a decision model. You should get a table with a row for each option, a column for each criterion, a total score, and a recommendation."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s,{children:[(0,n.jsxs)(r.p,{children:["I need to decide ",(0,n.jsx)(i,{id:"a-decision-you-face-in-your-work-and-the",children:"[a decision you face in your work, and the options]"}),"."]}),(0,n.jsx)(r.p,{children:"Build a decision model for this choice. Use your own judgment to pick the criteria and give each one a weight. Score every option, show me the table, and recommend one."})]}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Ask Claude for a briefing to help you make the decision. A decision model rests on assumptions. The briefing should tell you what they are and what would make them wrong."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(s,{children:(0,n.jsx)(r.p,{children:"Prepare a short briefing to help me make this decision. Include the assumptions your model relies on, and the circumstances that, if true, would undermine those assumptions."})}),`
`,(0,n.jsx)(o,{type:"note",title:"What to look for",children:(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Assumptions that are wrong for you."})," Claude has to guess at things only you know, such as how much time you have. If a guess is wrong, tell Claude and ask for new scores."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Circumstances that are already true."})," Go through the list and check each one against your own work. Each one that applies is a reason not to rely on the recommendation as it stands."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Weights you disagree with."})," If a criterion counts more or less for you than it does in the table, tell Claude what the weight should be and ask for new scores."]}),`
`]})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Make the decision. The model and the briefing inform that choice, but the choice is yours."}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Use AI to model a decision, not to make it. Ask for the criteria, the weights and the scores behind any recommendation, and for the circumstances that would undermine it. Then decide for yourself."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","Callout","GenericPrompt","ResourceWidget"];export{i as default};