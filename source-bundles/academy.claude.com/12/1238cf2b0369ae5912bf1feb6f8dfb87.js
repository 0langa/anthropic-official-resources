import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{GenericPrompt:i,ResourceWidget:o}=r;return i||a("GenericPrompt",!0),o||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"In this module you will learn how to ask a question so that you can validate the AI’s answer."}),`
`,(0,n.jsx)(r.p,{children:"When you ask an AI a question, it returns an answer based on statistical probabilities. This is very powerful: the AI has to understand a lot to answer any question at all. But it has limits, too."}),`
`,(0,n.jsx)(r.p,{children:"For example, if you ask it to pick a random number between 1 and 10, it often picks 7. Why? Let's look at a random distribution compared to the distribution of how humans would answer that question."}),`
`,(0,n.jsx)(r.h2,{id:"why-7",children:"Why 7?"}),`
`,(0,n.jsx)(r.p,{children:"Each chart shows how often each number comes up when you ask, “Pick a random number between 1 and 10.”"}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./pick-a-number.png",alt:"Three bar charts of the numbers 1 to 10. A random number generator picks each about 10% of the time. People pick 7 about 28% of the time, more than any other number. An AI picks 7 most of the time."})}),`
`,(0,n.jsx)(r.p,{children:"With a random number generator, every number is equally likely. People have favorites, and 7 is the most common. AI learned from what people wrote, and it gives the most likely answer."}),`
`,(0,n.jsx)(r.p,{children:"The 28% is from Kubovy and Psotka (1976), who asked 558 people for the first digit that came to mind. The other bars for people and for the AI are drawn to show the idea, not measured."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["Go ahead and try it. Open ",(0,n.jsx)(r.a,{href:"https://claude.ai",children:"claude.ai"})," and paste this prompt. Try it as many times as you like, in a new chat each time. How often do you get the number 7?"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In a new chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Pick a random number between 1 and 10."})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"Now try this."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In another new chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Make a small random number generator and use it to pick a random number between 1 and 10."})}),`
`,(0,n.jsx)(o,{name:"AskFortyTimes",title:"Two ways to ask for a random number"}),`
`,(0,n.jsx)(r.p,{children:"If you ask the question this way, you will actually get a random number. Claude is no longer predicting the likeliest answer. It writes a short program, runs it, and reports the result."}),`
`,(0,n.jsx)(r.p,{children:"So the way you ask a question changes how the AI arrives at its answer. This is important when you want to validate an answer, because you can ask for it in a form that shows the underlying assumptions the AI is making."}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Try that on a question that matters to you. Go back to your course chat, where Claude gave you five experiments."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In your course chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Of the experiments we brainstormed, which is the best to start with?"})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Like the 7, that pick is the likeliest answer, and it rests on assumptions you can’t see yet. Now ask for a model that you can check and edit."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Build me a prioritization model for my five experiments that I can edit. List the assumptions you are making. Let me change any assumption to see how the ranking changes."})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsx)(r.li,{children:"Change one assumption that is wrong for you. See whether a different experiment comes out on top."}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsx)(r.p,{children:"The way you ask a question changes how the AI arrives at its answer. When an answer matters, ask in a way that lets you validate how it got there."}),`
`,(0,n.jsx)(r.h2,{id:"go-deeper",children:"Go deeper"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Coming soon: How can you tell what an AI is thinking?"})," Shows why an AI’s own account of its reasoning can be wrong, what researchers see when they look inside the model, and when to check the source yourself."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Coming soon: How does an AI learn right from wrong?"})," Explains how Claude’s character is shaped: learning from text, a written constitution, and feedback in training."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["GenericPrompt","ResourceWidget"];export{i as default};