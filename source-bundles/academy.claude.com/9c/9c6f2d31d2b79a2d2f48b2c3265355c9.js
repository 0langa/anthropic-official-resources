import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t(),r=`# What We Mean by AI

Before we go anywhere, let's be clear about what we mean by AI, because it's actually a broad term that means many different things. The recommendation engine picking your next video, the spam filter in your inbox, the fraud model flagging a suspicious charge on your card, the system routing your customer service call, all of that is AI. None of it, however, is generative. These systems sort, rank, classify, and predict. They're enormously useful, and they're running in the background of your life constantly. They're also not what this series is about.

What's changed recently is the rise of generative AI. These are systems that produce new content rather than categorizing existing content: text, images, code, audio, video. Generative AI is created through two stages. First, it's trained on massive amounts of data to learn patterns, that's pre-training. Then it's refined to be broadly safe, ethical, and helpful. That's fine tuning. You'll learn more about these in the next lesson.

Generative AI at its core is a prediction system. AI isn't uniformly capable or uniformly unreliable. It's strong and weak along specific, predictable axes. And most of the time, the strength and weakness come from the same underlying property of the machine. An AI can write compellingly because it's a prediction engine. It also hallucinates because it's a prediction engine. On one end, a capability zone. On the other, a limitation zone. The mechanism itself is always operating the same way. What varies is where your specific task lands on that line. The skill you're building in this series is learning to feel out where those edges are.

Let's do a quick overview of the four properties of generative AI you'll learn in this course. "Next token prediction." Where do the answers actually come from? Unless you've enabled or directed it to use an external source, the model isn't looking things up. It's writing what comes next based on the content it's been trained on, one fragment at a time.

"Knowledge." What does the model actually know? Its knowledge is broad but uneven, frozen at a training cutoff, and shaped by whatever was in the data it learned from.

"Working memory." What is the model paying attention to right now? Just like humans, models don't have unlimited memories. What's in the context window is what's available to the AI.

"Steerability." How much are you in control? These systems are remarkably directable. But there can be a gap between what you intended and what actually landed.

We'll deep dive into each of these properties and how knowing about them can empower you to make good decisions when using AI. The goal here isn't to make you distrust AI. It's also not to make you fully delegate all your tasks. It's calibrated trust, neither granting it nor withholding it wholesale.

By the end of the course, you'll be able to ask, "Where does my task sit on the continuum for each property of generative AI?" "Is this well-trodden territory, or am I out near an edge?" "What are the stakes if I'm wrong?" With this model, the behavior of generative AI starts feeling predictable, and that puts you in control.
`;function i(t){let i={h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{Exercise:a,ExerciseDeck:s,LessonVideo:c,ResourceWidget:l}=i;return a||o("Exercise",!0),s||o("ExerciseDeck",!0),c||o("LessonVideo",!0),l||o("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(l,{name:"LessonFormats",flag:"academy_lesson_formats_main"}),`
`,(0,n.jsx)(i.h2,{id:"what-we-mean-by-generative-ai",children:"What we mean by generative AI"}),`
`,(0,n.jsx)(c,{youtubeId:"AiiiyYiEJa4",title:"What We Mean by AI",duration:"4 min",transcript:r,children:(0,n.jsx)(i.p,{children:`Most AI in the world (spam filters, recommendations, fraud detection) isn't
generative. This course is about the kind that is: transformer-based text
models that produce new content one token at a time.`})}),`
`,(0,n.jsx)(i.h2,{id:"building-a-mental-model-of-the-machine",children:"Building a mental model of the machine"}),`
`,(0,n.jsx)(l,{name:"CapabilitiesLimitationsFramework",title:"AI Capabilities and Limitations Framework"}),`
`,(0,n.jsx)(i.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Generative AI produces new content"})," rather than classifying existing content."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"AI isn't uniformly capable or uniformly unreliable."})," It's strong and weak along four predictable axes: Next Token Prediction, Knowledge, Working Memory, and Steerability."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Each property is a continuum."})," The same mechanism gives you both the capability and the limitation."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Calibrated trust"})," means locating your task on the continuum, not granting or withholding trust wholesale."]}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"exercises",children:"Exercises"}),`
`,(0,n.jsx)(s,{children:(0,n.jsxs)(a,{title:"Generative or Not?",note:"Why? You just learned that generative AI is fundamentally different from the AI that filters your spam and recommends your next video. Now you're going to use that distinction on your own experience.",children:[(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"List five AI-powered features you've interacted with this week."})," Cast a wide net: autocomplete, photo tagging, spam filtering, chatbot answers, translation, product recommendations, voice assistants."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"For each one, jot down your call:"})," is it producing new content, or is it sorting, ranking, and classifying existing content?"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Share your list with an AI and ask it to check your calls."}),` For any you got wrong (or weren't sure about), ask it to explain the distinction in one sentence. Then ask: "Which of these five is most likely to have a failure mode this course will help me understand?"`]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Go back to your Lesson 1 task list."})," For each task, tag it with the property question that feels most relevant right now:",`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Where do the answers come from? (Next Token Prediction)"}),`
`,(0,n.jsx)(i.li,{children:"What does it know? (Knowledge)"}),`
`,(0,n.jsx)(i.li,{children:"What's it paying attention to? (Working Memory)"}),`
`,(0,n.jsx)(i.li,{children:"How much am I in control? (Steerability)"}),`
`]}),`
`]}),`
`]}),(0,n.jsx)(i.p,{children:"You're not expected to get these right. You're creating predictions you'll test over the next four lessons."})]})}),`
`,(0,n.jsx)(i.h2,{id:"lesson-reflection",children:"Lesson reflection"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Did the generative/classification distinction with AI change how you think about any tool you use?"}),`
`,(0,n.jsx)(i.li,{children:"Look at how you tagged your task list. Did any task feel like it could belong under more than one property?"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"whats-next",children:"What's next"}),`
`,(0,n.jsx)(i.p,{children:"Before we dig into the four properties, we'll spend one lesson on how an AI system ends up with a personality at all. Why it's polite, helpful, honest, why it sometimes agrees too easily, why it declines certain things. That shaping process leaves fingerprints on everything that follows."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["Exercise","ExerciseDeck","LessonVideo","ResourceWidget"];export{a as default};