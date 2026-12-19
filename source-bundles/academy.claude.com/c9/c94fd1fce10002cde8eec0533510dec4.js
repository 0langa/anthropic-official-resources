import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Blank:i,BlankField:o,Callout:s,GenericPrompt:c,ResourceWidget:l}=r;return i||a("Blank",!0),o||a("BlankField",!0),s||a("Callout",!0),c||a("GenericPrompt",!0),l||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Iteration is a key AI fluency skill. Assume the first output an AI gives you is a draft. You can give it feedback to make it better, as you would with a colleague."}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will give Claude feedback on your list of five experiments in three ways: vague feedback, specific feedback, and feedback from the perspective of an expert in another field."}),`
`,(0,n.jsx)(r.h2,{id:"see-what-feedback-changes",children:"See what feedback changes"}),`
`,(0,n.jsx)(l,{name:"KindsOfFeedback",title:"One draft with three kinds of feedback"}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat. We are going to iterate on the five experiments in your experiments file. First, we are going to give Claude vague feedback to see how it responds."}),`
`]}),`
`,(0,n.jsx)(c,{children:(0,n.jsx)(r.p,{children:"Show me the five experiments in my experiments file. Then tell me how you would improve these experiments."})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"Read through Claude's suggestions. The recommended improvements are probably fine, but generic. Remember, these are statistically the most likely improvements, which does not make them the best."}),`
`]}),`
`,(0,n.jsx)(o,{id:"the-weakest-experiment-and-what-s-wrong",label:"Think on your own",placeholder:"Number 3. “List new papers on endocrine resistance every Monday” is too vague. It doesn’t say which papers count, so I couldn’t tell whether it had worked.",children:(0,n.jsx)(r.p,{children:"Ask yourself: Which of the five experiments is the weakest, and what is wrong with it? How would you make it better? Would you improve the specific experiment, or come up with an entirely different one?"})}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Now give Claude that specific feedback."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsxs)(c,{children:[(0,n.jsxs)(r.p,{children:["I have feedback on these experiments. The weakest experiment is this: ",(0,n.jsx)(i,{id:"the-weakest-experiment-and-what-s-wrong",children:"[the weakest experiment, and what's wrong with it]"})]}),(0,n.jsx)(r.p,{children:"Based on this feedback, give me some recommended improvements to all the experiments."})]}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Notice that Claude improved several experiments, not only the one you gave feedback on. It probably tried to generalize your feedback so it could apply it to other experiments, too."}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"Extend the feedback beyond your own expertise. You can guide an AI to improve its own work by having it assess that work through different lenses. Here, you will ask it to approach the feedback from the perspective of an expert in behavior change."}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(c,{children:(0,n.jsx)(r.p,{children:"If you were a world-class expert in behavior change, focused on helping scientists change how they work by using AI, what recommendations would you give me that would help make these experiments more effective? Remember, my goal is to transform how I work to take advantage of the power of AI."})}),`
`,(0,n.jsxs)(r.ol,{start:"6",children:[`
`,(0,n.jsx)(r.li,{children:"Now we will synthesize the conversation and update the experiments. Start by asking Claude to show you the changes so you can decide if you agree."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat, paste:"}),`
`,(0,n.jsx)(c,{children:(0,n.jsx)(r.p,{children:"Let's actually change these experiments based on the most useful insights from this conversation. Recommend specific changes to the experiments based on that approach. Show me a table: the old experiment, the new experiment, and why you would change it."})}),`
`,(0,n.jsx)(r.p,{children:"Then, tell Claude to update the file:"}),`
`,(0,n.jsx)(c,{children:(0,n.jsx)(r.p,{children:"I agree with your changes. Go ahead and update the file."})}),`
`,(0,n.jsx)(s,{type:"note",title:"What to look out for",children:(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The way you give feedback matters."})," The wording you use, how clear it is, and how much of it comes from your own point of view all change what you get back."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Overcorrection."})," Sometimes Claude takes feedback too literally and applies it too widely. You can prevent this by softening your language, or by saying “use your judgment when deciding where to apply this.”"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Diminishing returns."})," When a round changes little that matters to you, stop."]}),`
`]})}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"Assume the first output is a draft. The more specific your feedback, the better the next draft. You can also ask the AI to assess its work from the perspective of an expert in a field you don’t know, and then decide which of its recommendations to keep."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Blank","BlankField","Callout","GenericPrompt","ResourceWidget"];export{i as default};