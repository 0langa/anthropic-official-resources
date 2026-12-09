import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,GenericPrompt:o,Tab:s,Tabs:c}=r;return i||a("Callout",!0),o||a("GenericPrompt",!0),s||a("Tab",!0),c||a("Tabs",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"A skill is a folder that contains a set of written instructions that Claude can follow. Claude reads the full instructions only when a job calls for them. This solves a practical problem. If you reuse a long prompt, such as a funding search, you have to find it and paste it every time. You could add it to your instructions in Settings, but those are added to every chat, whether or not that chat needs them."}),`
`,(0,n.jsx)(r.p,{children:"In this exercise you will make a simple skill. To make it easy to test, it has one rule: any time you ask Claude for a description of a dog, every word starts with the letter A. You will read the instructions Claude writes, trim them, look at the parts of the skill, and then test it."}),`
`,(0,n.jsx)(r.h2,{id:"try-it-in-claude",children:"Try it in Claude"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Go to your course chat and ask Claude to make the skill. If Claude saves the skill right away, that is fine. The next steps will change it."}),`
`]}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"I want you to make a skill where every time I ask you to describe a dog, you write a description where every word starts with the letter A."})}),`
`,(0,n.jsxs)(r.ol,{start:"2",children:[`
`,(0,n.jsx)(r.li,{children:"Ask to see the instructions Claude wrote. A skill’s instructions are a plain text file, written in a simple format called markdown."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Show me the markdown instructions you wrote as they would appear if I opened the file. My goal is to understand the anatomy of a skill."})}),`
`,(0,n.jsx)(i,{type:"note",title:"What to look for",children:(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"How much text there is."})," There is likely a lot of it, probably far more than the job needs."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"The golden rule of prompting."})," “Key test: Show your prompt to a colleague with minimal context on the task and ask them to follow it. If they’d be confused, Claude will be too.”"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Your common sense."})," As you read through the skill, ask yourself whether Claude really needs all that instruction, or whether it only makes the skill more confusing."]}),`
`]})}),`
`,(0,n.jsxs)(r.ol,{start:"3",children:[`
`,(0,n.jsx)(r.li,{children:"Give Claude feedback about how to improve the skill."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Is all of this really necessary? What if we only kept the first rule and nothing else?"})}),`
`,(0,n.jsxs)(r.ol,{start:"4",children:[`
`,(0,n.jsx)(r.li,{children:"Ask for a diagram of the skill’s parts."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Now create a diagram to show me all the components of this skill: what each component is and does, and what it actually looks like."})}),`
`,(0,n.jsxs)(r.ol,{start:"5",children:[`
`,(0,n.jsx)(r.li,{children:"Ask Claude to create the skill. If it already saved one in step 1, it should replace it with the shorter version. If Claude can’t save skills for you, ask it for a step-by-step guide."}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the same chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Great, create the skill."})}),`
`,(0,n.jsxs)(r.ol,{start:"6",children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Start a new chat"}),", so that Claude can’t see this conversation and only the skill carries over. Before you send your first message, turn memory off for this chat only, if it’s on. ",(0,n.jsx)(r.a,{href:"https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context",children:"See how in the Help Center"}),". You should see an empty chat."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"In the new chat:"}),`
`,(0,n.jsx)(o,{children:(0,n.jsx)(r.p,{children:"Describe a dog."})}),`
`,(0,n.jsx)(i,{type:"note",title:"What to look for",children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The first letter of every word."})," Every word of the description should start with A. You did not mention the rule in this chat, so Claude can only have taken it from the skill. If the rule was not followed, ask Claude whether it can see the skill."]})}),`
`,(0,n.jsx)(r.p,{children:"The figure below shows a whole skill, taken apart: a folder with a name, and inside it a file of written instructions. Its three example skills are everyday ones, made up to show the idea."}),`
`,(0,n.jsx)(r.h2,{id:"what-is-inside-a-skill",children:"What is inside a skill?"}),`
`,(0,n.jsx)(r.p,{children:"A skill is an ordinary folder with a text file of instructions inside. The file tells the AI how you want the job done, in plain English. It is written in Markdown, which is ordinary text with a few symbols: # for a heading, - for a list item. The lines at the top say what the skill is called and when to use it."}),`
`,(0,n.jsxs)(c,{title:"Look inside three skills",caption:"These three skills are made up to show the idea.",children:[(0,n.jsxs)(s,{label:"Day planner",children:[(0,n.jsxs)(r.p,{children:["You type “Plan my day.” The AI opens ",(0,n.jsx)(r.code,{children:"day-planner/SKILL.md"})," and follows it."]}),(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-markdown",children:`---
name: day-planner
description: Use this when I ask you to plan my day.
---

# Day planner

## Steps

- Check my email for anything I need to do.
- Check my calendar for anything I need to do.
- Make one plan for the day, with a time for each thing.

## Keep in mind

- Put anything due today first.
- Say where each thing came from: email or calendar.
- Keep noon to 1:00 free for lunch.
- Don't reply to any email or change my calendar. Only make the plan.
`})})]}),(0,n.jsxs)(s,{label:"Proofreader",children:[(0,n.jsxs)(r.p,{children:["You type “Proofread this.” The AI opens ",(0,n.jsx)(r.code,{children:"proofreader/SKILL.md"})," and follows it."]}),(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-markdown",children:`---
name: proofreader
description: Use this when I ask you to proofread something.
---

# Proofreader

## Steps

- Fix spelling, grammar, and punctuation.
- Check that names, dates, and numbers stay the same all the way through.
- List every change, with the old words beside the new.

## Keep in mind

- Leave my wording alone. If a sentence is hard to follow, point it out, but don't rewrite it.
- Use American spelling, and a comma before the "and" in a list.
- Write numbers under 10 as words.
- Never change anything inside quotation marks.
`})})]}),(0,n.jsxs)(s,{label:"Plain English",children:[(0,n.jsxs)(r.p,{children:["You type “Put this in plain English.” The AI opens ",(0,n.jsx)(r.code,{children:"plain-english/SKILL.md"})," and follows it."]}),(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-markdown",children:`---
name: plain-english
description: Use this when I ask you to put something in plain English.
---

# Plain English

## Steps

- Say what it means in three short sentences.
- List anything I have to do, and by when.
- Point out anything that will cost me money, and how much.

## Keep in mind

- I'm not a lawyer or an accountant. Explain any term you can't avoid.
- Quote the exact words behind anything I have to do, so I can find them.
- If a part is unclear, say so. Don't guess.
- Tell me if I should get advice before I sign.
`})})]})]}),`
`,(0,n.jsx)(r.p,{children:"Read the files: every line is something you could have typed yourself."}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaway",children:"Key takeaway"}),`
`,(0,n.jsxs)(r.p,{children:["A ",(0,n.jsx)(r.strong,{children:"skill"})," is a set of written instructions that Claude opens when a job calls for it. You can read it, question it and trim it. Keep only what a colleague would need to do the job."]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","GenericPrompt","Tab","Tabs"];export{i as default};