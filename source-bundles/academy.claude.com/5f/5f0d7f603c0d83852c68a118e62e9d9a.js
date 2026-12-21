import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{ImageFigure:i,QuickCheck:o}=r;return i||a("ImageFigure",!0),o||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When you add Claude to your app, you choose which Claude model to use. For most tasks, start with Claude Opus, which does well even on complex tasks. For some tasks, start with a faster, less expensive model or a more capable model."}),`
`,(0,n.jsx)(r.p,{children:"For example, a software company has a help desk app, where customers ask for help with the company's software. Each customer's message is called a ticket. The company wants Claude to do two tasks in the app:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Find the cause of each bug"})," that a customer reports. Claude has to read the ticket and then find the problem in the software's code. The task is complex, so the company starts with Opus."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Label each ticket"})," as billing, bug, or how-to. The task is simple, and the app gets thousands of tickets a day, so the company starts with Haiku."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Here's a ticket in the app, after Claude has done both tasks:"}),`
`,(0,n.jsx)(i,{src:"./help-desk-ticket.png",alt:"A ticket in a help desk app. Hana, in Tokyo, writes that the dates in an exported report are all one day early. Below the message is the likely cause, which Opus found: the export changes each date to UTC, so customers in Tokyo see the day before. At the bottom is the ticket's label, Bug, which Haiku chose."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"If you're not sure which Claude model to use, start with Opus."})}),`
`,(0,n.jsx)(r.h2,{id:"compare-the-claude-models",children:"Compare the Claude models"}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"Model"}),(0,n.jsx)(r.th,{children:"Description"}),(0,n.jsx)(r.th,{children:"Comparative latency"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"Claude Fable"}),(0,n.jsx)(r.td,{children:"For demanding reasoning and long-horizon agentic work"}),(0,n.jsx)(r.td,{children:"Moderate"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.strong,{children:"Claude Opus"})}),(0,n.jsx)(r.td,{children:"For long-running agentic coding and knowledge work"}),(0,n.jsx)(r.td,{children:"Moderate"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"Claude Sonnet"}),(0,n.jsx)(r.td,{children:"The best combination of speed and intelligence"}),(0,n.jsx)(r.td,{children:"Fast"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"Claude Haiku"}),(0,n.jsx)(r.td,{children:"For high-volume, latency-sensitive tasks such as classification, extraction, and routing"}),(0,n.jsx)(r.td,{children:"Fastest"})]})]})]}),`
`,(0,n.jsx)(r.p,{children:"Latency is how long you wait for an answer."}),`
`,(0,n.jsx)(r.h2,{id:"start-with-opus-for-most-tasks",children:"Start with Opus for most tasks"}),`
`,(0,n.jsx)(r.p,{children:"Opus makes fewer mistakes on complex tasks than faster, less expensive models do. For example, to find the cause of a bug, Claude has to understand what went wrong for the customer and then find the problem in the software's code. If Claude finds the wrong cause, a developer might spend hours changing the wrong code. So on a complex task, a less expensive model might end up costing you more."}),`
`,(0,n.jsx)(r.p,{children:"Starting with Opus also shows you what good answers look like. Later, you can try a less expensive model and see whether the answers are just as good."}),`
`,(0,n.jsx)(r.h2,{id:"start-with-a-different-model-for-some-tasks",children:"Start with a different model for some tasks"}),`
`,(0,n.jsx)(r.p,{children:"Some tasks are a better fit for one of the other models:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Haiku, for simple tasks that your app does often or needs done quickly."})," Simple tasks include classification (such as labeling a ticket), extraction (such as finding a date in an email), and routing (such as sending a question to the right team). Haiku costs less than Opus for each task, so the savings add up when your app does a task thousands of times a day."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Sonnet, for well-scoped tasks."})," A well-scoped task is small and clearly defined. For example, after Opus finds the cause of a bug, the company starts with Sonnet to fix the bug. Sonnet is faster and less expensive than Opus."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Fable, for the most demanding tasks."})," These tasks need a lot of reasoning, and Claude might work on them for hours. For example, the company starts with Fable to study a year of tickets and write a report on which problems to fix first."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"If you're not sure which model fits your task, start with Opus."}),`
`,(0,n.jsx)(o,{question:"In a travel app, customers describe the vacation they want. Claude then plans each trip, including flights, hotels, and activities that fit the customer's dates and budget. The app plans thousands of trips a day. Which model should the app's developers start with?",options:[{label:"Haiku, because the app plans so many trips",feedback:"Planning a whole trip is complex, so start with Opus, even for thousands of trips a day."},{label:"Opus, because the task is complex",correct:!0,feedback:"Right: a person would need to think through how all the parts of a trip fit together."},{label:"Fable, because Fable is the most capable model",feedback:"Start with Opus. Then try Fable if you need a more capable model."}]}),`
`,(0,n.jsx)(r.h2,{id:"try-the-model-on-real-examples",children:"Try the model on real examples"}),`
`,(0,n.jsx)(r.p,{children:"After you choose a model, try the model on real examples from your app, and check Claude's answers. For example, the company asks Opus to find the cause of some bugs that the company has already fixed. Then a developer checks whether Claude found the right cause."}),`
`,(0,n.jsx)(r.p,{children:"If you want Claude's answers to be more accurate, faster, or less expensive, make changes in this order. After each change, try the same examples again."}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Change the effort."})," ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/effort",children:"Effort"})," is a setting that controls how much work Claude does on each answer. More effort can make Claude's answers more accurate, and less effort usually makes the answers faster and less expensive."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Change the model."})," If changing the effort isn't enough, try a different model. For example, if you started with Opus, try Fable for more accurate answers, or try Sonnet for faster, less expensive answers."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"You change the effort and the model in your request. For example, here's how the help desk app asks Opus to find the cause of a bug:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-typescript",children:`const response = await client.messages.create({
  model: "claude-opus-5-5", // change the model here
  output_config: { effort: "medium" }, // try "low" or "high"
  max_tokens: 16000,
  system: "Find the most likely cause of the bug in the customer's ticket.",
  messages: [{ role: "user", content: ticket + "\\n\\n" + code }],
});
`})}),`
`,(0,n.jsxs)(r.p,{children:["Copy each model's ID from the ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/models/overview",children:"models overview"}),", which lists the current models."]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Start with Opus for most tasks, or whenever you're not sure which model to use."}),`
`,(0,n.jsx)(r.li,{children:"Start with Haiku for simple tasks that your app does often, Sonnet for well-scoped tasks, and Fable for the most demanding tasks."}),`
`,(0,n.jsx)(r.li,{children:"Try the model on real examples. If you need to make a change, change the effort before the model."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["ImageFigure","QuickCheck"];export{i as default};