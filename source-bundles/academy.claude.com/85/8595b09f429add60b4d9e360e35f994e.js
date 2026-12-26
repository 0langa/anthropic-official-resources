import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# Using subagents effectively

Correction: The video says files that a subagent @mentions load into its context automatically. They don't. It says the default system prompt asks for concise replies, which isn't always so. It also mentions the /agents wizard, which was removed in Claude Code v2.1.198. The words in brackets, at 2:00, 2:19, 2:34, 2:43, and 4:13, correct what the video says.

You know how to create subagents and design them well. Now, let's cover when they actually help and when they get in the way.

Simply put, the difference comes down to whether the intermediate work matters to your main thread. When exploration is separate from execution, subagents shine. When each step depends on what the previous step discovered, well, information gets lost in the handoff process.

Subagents excel at research tasks where you just need an answer, not the journey. Consider investigating how authentication works in an unfamiliar codebase. Well, the main thread might need to know where is the JWT validated, but doesn't need to see every file that was searched. A research subagent can read dozens of files, trace through function calls, and explore different code paths. All that exploration stays in the subagent's context. Your main thread receives "JWT validation happens in middleware/auth.js at line 42, called from the Express router and routes/api.js," or something like that.

Code reviews work more effectively when the code is presented as being authored by someone else. If you build a feature over many turns with your main thread, asking the main thread to then review it often doesn't give the best feedback. Claude was involved in creating it, so it has trouble seeing it with fresh eyes. A reviewer subagent sees the changes in a separate context. It runs git diff, reads the modified files, and applies its specialized review criteria without the history of how the code was written. And this separation also lets you encode project-specific review standards in the subagent system prompt, ensuring consistent review criteria across the team.

Claude Code's default system prompt [is written for software engineering tasks]. And this works great for coding, but not for everything. So run a copywriting subagent with instructions about tone, audience, and style. This will produce better marketing text than the main thread would. Claude Code's default prompt [is built for coding], which really isn't what you want for a landing page or email campaign, unless you want to put your customers to sleep. A copywriting subagent can have completely different instructions about voice and structure.

A styling subagent that [reads] your design system files will apply consistent CSS patterns. [Tell it in its system prompt to read those files first], so it knows your color variables, spacing conventions, and component patterns before it even starts writing any CSS.

Subagents that claim expertise rarely help. Prompts like "you are a Python expert" or "you are a Kubernetes specialist" add no value because Claude already has that knowledge. The overhead of launching a subagent, losing visibility into its work, and compressing its findings into a summary only makes sense when the subagent does something that the main thread can't—like applying a custom system prompt or keeping exploratory work isolated.

Sequential subagent pipelines create problems. Consider a three-agent flow: one to reproduce a bug, one to debug it, and one to fix it. Pipelines work when tasks are truly independent. They fail when each step depends on discoveries from the previous step.

Test-runner subagents tend to hide information you need. When tests fail, you want the full output to diagnose issues. A subagent that returns "tests failed" forces you to create additional debug scripts to get details that would have been visible in direct output. Testing has shown that the test-runner pattern performed worst among all configurations.

Across the series, we covered how subagents work as isolated threads that return summaries, how to create them [by asking Claude to write the file], and how to design them with structured outputs and specific descriptions. Use them for research, reviews, and tasks needing custom system prompts. But avoid them for expert claims, multi-step pipelines, and test runners.

The key question: does the intermediate work matter? If not, then delegate it.
`;function i(t){let i={code:"code",em:"em",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonVideo:a}=i;return a||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(a,{youtubeId:"n5LoKZ8Oa-A",title:"Using subagents effectively",transcript:r,children:(0,n.jsx)(i.p,{children:`You know how to create subagents and design them well. Now the question is:
when do they actually help, and when do they get in the way? The difference
comes down to one thing -- whether the intermediate work matters to your
main thread.`})}),`
`,(0,n.jsx)(i.h2,{id:"when-subagents-shine",children:"When subagents shine"}),`
`,(0,n.jsx)(i.p,{children:"Subagents work best when the exploration is separate from the execution. If each step in a task depends on what the previous step discovered, you want that work in your main thread. But if you just need an answer and don't care about the journey, delegate it."}),`
`,(0,n.jsx)(i.p,{children:"Subagents excel at tasks where:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"You need a result, not a play-by-play of how it was found"}),`
`,(0,n.jsx)(i.li,{children:"The exploratory work would clutter your main thread's context"}),`
`,(0,n.jsx)(i.li,{children:"The task benefits from a fresh perspective or a custom system prompt"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"research-tasks",children:"Research tasks"}),`
`,(0,n.jsxs)(i.p,{children:["Research is the classic subagent use case. Consider investigating how authentication works in an unfamiliar codebase. Your main thread needs to know ",(0,n.jsx)(i.em,{children:"where"})," the JWT is validated, but it doesn't need to see every file that was searched along the way."]}),`
`,(0,n.jsx)(i.p,{children:"A research subagent can read dozens of files, trace through function calls, and explore different code paths. All that exploration stays in the subagent's context. Your main thread receives a clean summary like:"}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{children:`JWT validation happens in middleware/auth.js line 42,
called from the Express router in route/api.js
`})}),`
`,(0,n.jsx)(i.p,{children:"The subagent did the heavy lifting. Your main thread gets exactly what it needs to move forward."}),`
`,(0,n.jsx)(i.h2,{id:"code-reviews",children:"Code Reviews"}),`
`,(0,n.jsx)(i.p,{children:"Claude reviews code more effectively when the code is presented as being authored by someone else. If you built a feature over many turns with your main thread, asking that same thread to review it often produces weak feedback. Claude was involved in creating it, so it has trouble seeing it with fresh eyes."}),`
`,(0,n.jsxs)(i.p,{children:["A reviewer subagent sees the changes in a separate context. It runs ",(0,n.jsx)(i.code,{children:"git diff"}),", reads the modified files, and applies its specialized review criteria without the history of how the code was written. This separation also lets you encode project-specific review standards in the subagent's system prompt, ensuring consistent review criteria across the team."]}),`
`,(0,n.jsx)(i.h2,{id:"custom-system-prompts",children:"Custom System Prompts"}),`
`,(0,n.jsx)(i.p,{children:"Claude Code's default system prompt is written for software engineering tasks. That works great for coding, but not for everything."}),`
`,(0,n.jsx)(i.p,{children:"Here are two cases where a custom system prompt makes the subagent genuinely better than the main thread:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Copywriting subagent"})," -- Give it instructions about tone, audience, and style. Claude Code's default prompt doesn't know your brand's voice, which a landing page or email campaign needs. A copywriting subagent can have completely different instructions about voice and structure."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Styling subagent"})," -- Tell it in its system prompt to read your design system files first, so it knows your color variables, spacing conventions, and component patterns before it starts writing any CSS."]}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"when-subagents-hurt",children:"When Subagents Hurt"}),`
`,(0,n.jsx)(i.p,{children:"The overhead of launching a subagent -- hiding its work from the main thread and compressing its findings into a summary -- only makes sense when the subagent does something the main thread can't. There are three common anti-patterns to watch out for."}),`
`,(0,n.jsx)(i.h3,{id:"expert-claims",children:"Expert Claims"}),`
`,(0,n.jsx)(i.p,{children:`Subagents that claim expertise rarely help. Prompts like "you are a Python expert" or "you are a Kubernetes specialist" add no value because Claude already has that knowledge. There's nothing a so-called expert subagent can do that your main thread can't do directly.`}),`
`,(0,n.jsx)(i.h3,{id:"sequential-pipelines",children:"Sequential Pipelines"}),`
`,(0,n.jsx)(i.p,{children:"Sequential subagent pipelines create problems. Consider a three-agent flow: one to reproduce a bug, one to debug it, and one to fix it. Pipelines work when tasks are truly independent. They fail when each step depends on discoveries from the previous step -- and bug fixing almost always does. Information gets lost in the handoff between agents."}),`
`,(0,n.jsx)(i.h3,{id:"test-runners",children:"Test Runners"}),`
`,(0,n.jsx)(i.p,{children:'Test runner subagents tend to hide information you need. When tests fail, you want the full output to diagnose issues. A subagent that returns "tests failed" forces you to create additional debug scripts to get details that would have been visible in direct output. Testing has shown that the test runner pattern performed worst among all configurations.'}),`
`,(0,n.jsx)(i.h2,{id:"the-decision-rule",children:"The Decision Rule"}),`
`,(0,n.jsxs)(i.p,{children:["When you're deciding whether to use a subagent, ask yourself one question: ",(0,n.jsx)(i.strong,{children:"does the intermediate work matter?"})]}),`
`,(0,n.jsx)(i.p,{children:"If the answer is no -- you just need the final result -- delegate it to a subagent. If the answer is yes -- you need to see and react to what's happening along the way -- keep it in your main thread."}),`
`,(0,n.jsx)(i.p,{children:"Use subagents for:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Research and exploration"}),`
`,(0,n.jsx)(i.li,{children:"Code reviews"}),`
`,(0,n.jsx)(i.li,{children:"Tasks that need a custom system prompt"}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"Avoid subagents for:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:`"Expert" personas that don't add real capability`}),`
`,(0,n.jsx)(i.li,{children:"Multi-step pipelines where each step depends on the last"}),`
`,(0,n.jsx)(i.li,{children:"Running tests where you need full output for debugging"}),`
`]})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["LessonVideo"];export{a as default};