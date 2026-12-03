import{n as e,r as t}from"../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",h2:"h2",h4:"h4",li:"li",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{ExcelPrompt:i,Video:o}=r;return i||a("ExcelPrompt",!0),o||a("Video",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(o,{youtubeId:"Nr0PBtj2NS4",title:"How to use Claude in Excel for accounting: Revenue model validation"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/12650343-claude-in-excel",children:"Claude for Excel"})," works directly inside your spreadsheet through a sidebar, reading your data and making changes through conversation. In this tutorial, you'll see how an accountant uses Claude to validate an ASC 606 revenue recognition model—the kind of multi-tab workbook you might inherit during an audit or acquire in a transaction."]}),`
`,(0,n.jsx)(r.h2,{id:"what-youll-learn",children:"What you'll learn"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Understand workbooks you didn't build"})," — Ask Claude to explain how tabs connect. It reads every sheet first, then maps the structure—how schedules tie together, where data flows, what feeds into what."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Surface errors and inconsistencies"})," — Claude catches reconciliation gaps, duplicate entries, and missing data across multiple sheets. Instead of clicking through tabs yourself, you see everything it found upfront—and choose what to tackle first."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Fix issues with confirmation"})," — When Claude finds a problem, it shows you what's wrong, explains the recommended fix, and waits for your go-ahead. You stay in control of what changes."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Add columns and formatting through conversation"}),"  — Describe what you need—status indicators, legends, new calculations—and Claude builds it. It learns patterns from your existing data and applies them consistently."]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Create charts by describing them"})," — Tell Claude what visualization you need. It creates helper tables when necessary, builds the chart, and will rebuild if the first version isn't right."]}),`
`,(0,n.jsx)(r.h2,{id:"in-this-video",children:"In this video"}),`
`,(0,n.jsx)(r.p,{children:"Follow along with the video, or copy these prompts to try in your own workbook."}),`
`,(0,n.jsx)(r.h4,{children:"0:00 — Get oriented in an unfamiliar model"}),`
`,(0,n.jsx)(r.p,{children:"Ask Claude to explain a workbook you've inherited or need to audit. Claude reads every tab before responding, giving it full context for follow-up questions."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Walk me through this model. What's on each tab and how does everything tie together?"})}),`
`,(0,n.jsx)(r.h4,{children:"1:13 — Let Claude surface issues for you"}),`
`,(0,n.jsx)(r.p,{children:"After reading the workbook, Claude proactively identifies problems: reconciliation gaps, duplicate entries, missing data. You choose which to tackle first."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Yes, please look at the reconciliation issue first."})}),`
`,(0,n.jsx)(r.h4,{children:"2:17 — Fix data with confirmation"}),`
`,(0,n.jsx)(r.p,{children:"Claude shows you what it found and what it recommends. It won't make changes until you say so."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Yes, go ahead."})}),`
`,(0,n.jsx)(r.h4,{children:"3:09 — Add columns through conversation"}),`
`,(0,n.jsx)(r.p,{children:"Describe what you want—status indicators, legends, new calculations—and Claude adds them."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Add a check mark column showing testing status for each contract. Use ✓ for tested, IP for in progress, and NP for not yet started. Add a legend at the bottom."})}),`
`,(0,n.jsx)(r.h4,{children:"4:24 — Create charts by describing them"}),`
`,(0,n.jsx)(r.p,{children:"Tell Claude what visualization you need. It creates helper tables when necessary and will rebuild if the first version isn't right."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Create a waterfall chart showing the Q3 deferred revenue rollforward—beginning balance, bookings, revenue recognized, adjustments, and ending balance."})}),`
`,(0,n.jsx)(r.h4,{children:"6:11 — Return to earlier issues"}),`
`,(0,n.jsx)(r.p,{children:"Claude remembers your conversation, though it summarizes earlier messages in a long one. Circle back to issues it flagged earlier without re-explaining."}),`
`,(0,n.jsx)(i,{children:(0,n.jsx)(r.p,{children:"Let's go back to the issues you identified—a missing journal entry and one other I think?"})}),`
`,(0,n.jsx)(r.h2,{id:"what-to-notice",children:"What to notice"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Claude reads before it answers."}),`
When you ask about the model, Claude doesn't guess—it reads all six sheets first, then explains how they connect. This prevents errors from incomplete context and gives Claude the baseline it needs for follow-up questions.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Issues surface together."}),`
Instead of discovering problems one at a time as you click through tabs, Claude presents everything it found upfront: the reconciliation gap, the duplicate, the missing entry, the flagged items. You decide what to tackle first.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:'Changes wait for confirmation in "Ask before edits" mode.'}),`
In this mode, the default, Claude shows what it plans to change and waits for your approval before making edits, so you can check the logic first. If you switch to "Accept all edits", or choose "Always allow" on an approval prompt, Claude makes most edits without asking.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Context carries through the conversation."}),`
When you say "let's go back to the issues you identified," Claude remembers what it flagged earlier. You don't need to re-explain or re-read the model.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Claude learns patterns from your data."}),`
When adding September journal entries, Claude analyzed the existing July and August entries, identified that revenue splits 80% Platform / 12% Support / 8% Services, and applied that same logic. The new entries follow your established pattern.`]}),`
`,(0,n.jsx)(r.h2,{id:"next-steps",children:"Next steps"}),`
`,(0,n.jsx)(r.p,{children:"This tutorial shows one use case: validating an ASC 606 revenue model with reconciliation issues and missing entries. The same approach works for any multi-sheet model where you need to understand the structure, catch problems, or extend what's already built—budgets, forecasts, audit workpapers."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Get started:"})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Install Claude for Excel from the ",(0,n.jsx)(r.a,{href:"https://marketplace.microsoft.com/en-us/product/office/WA200010725?tab=Overview",children:"Claude for Microsoft 365 listing"})," on Microsoft AppSource"]}),`
`,(0,n.jsxs)(r.li,{children:["Open it with ",(0,n.jsx)(r.strong,{children:"Ctrl+Option+C"})," (Mac) or ",(0,n.jsx)(r.strong,{children:"Ctrl+Alt+C"})," (Windows)"]}),`
`,(0,n.jsx)(r.li,{children:`Start with "Walk me through this model" on any spreadsheet you've inherited`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Learn more:"})}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/12650343-claude-in-excel",children:"Claude for Excel documentation"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11049741-what-is-the-max-plan",children:"What is the Max plan?"})}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["ExcelPrompt","Video"];export{i as default};