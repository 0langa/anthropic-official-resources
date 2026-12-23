import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# How Claude Code works

Correction: The video says every shell command asks for permission. Some don't. The video also says compaction starts once the context window is full. It starts before then. The words in brackets, at 1:12, 1:54 and 2:04, correct what the video says.

We know that Claude Code is different from usual chat applications, but how does it work? Claude Code is best explained through the agentic loop.

You enter a prompt into Claude Code. Claude Code will then gather context required to complete your prompt. It does so by interacting with the model which will return text or a tool call that Claude Code can execute. Then it takes action. For example, editing a file or running a command. Finally, it verifies those results and determines if they achieve what your prompt set out to do in the first place. If they do, then Claude finishes and waits for the next prompt. And if they don't, Claude goes back and runs the loop again until the results are complete and verifiable. Throughout this loop, you're able to add context, interrupt it, or steer the model to help guide it towards your end goal.

Claude has a context window, which determines how much of your conversation, file contents, command outputs, and more, it can store and look back on. [Before] you reach that limit, Claude Code compacts your conversation, which automatically determines what it can take out of the context window and what it can summarize in order to bring the context window back down.

Tools are the backbone of how agents work. Currently, most AI assistants are simply input text and output text. Nothing in between. Tools let Claude Code and other agents determine when to execute code to get closer to a task. This could be Read File Tool or Search Web Tool, for example. Claude Code uses semantic searching to determine when to call a tool and get the output of it.

Claude Code also has permission modes. [In manual mode,] it has to ask explicit permission before editing a file or running a shell command[, apart from a built-in set of read-only commands like ls and git status]. You can use Shift and Tab to toggle between different modes. Auto Accept edits files without asking [and runs common filesystem commands like mkdir, cp, and rm. On your computer, other commands ask as they do in manual mode]. Plan Mode uses read-only tools to help compile a plan of action before starting. [Correction: Plan mode isn't limited to read-only tools. By default, other commands and some edits run without asking once auto mode's safety check approves them.] It's worth being cautious when skipping permissions. Giving Claude Code free rein to run commands means a mistake could be harder to catch before it even happens.

Claude Code works by combining different agentic concepts, an agentic loop, a managed context window, tools, and configurable permissions into your terminal. It can read your code base, take action, and verify its own work, and that makes it fundamentally different from a chat window.
`;function i(t){let i={a:"a",code:"code",em:"em",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{LessonVideo:a}=i;return a||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(a,{youtubeId:"6bs5b4FltCU",title:"How Claude Code works",transcript:r,children:(0,n.jsxs)(i.p,{children:[`Claude Code is different from typical chat applications. Understanding how
it works under the hood will help you use it more effectively. The video's
part on permission modes is out of date. New terminal and VS Code sessions
`,(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/permission-modes#which-mode-a-session-starts-in",children:"start in auto mode"}),`
by default, and accept edits mode runs some file commands, such as `,(0,n.jsx)(i.code,{children:"rm"}),`,
without asking.`]})}),`
`,(0,n.jsx)(i.h2,{id:"the-agentic-loop",children:"The Agentic Loop"}),`
`,(0,n.jsxs)(i.p,{children:["Claude Code is best explained through the ",(0,n.jsx)(i.strong,{children:"agentic loop"}),":"]}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsx)(i.li,{children:"You enter a prompt into Claude Code."}),`
`,(0,n.jsx)(i.li,{children:"Claude gathers the context it needs by interacting with the model, which returns text or a tool call that Claude Code can execute."}),`
`,(0,n.jsx)(i.li,{children:"It takes action — for example, editing a file or running a command."}),`
`,(0,n.jsx)(i.li,{children:"It verifies the results and determines whether they achieve what your prompt set out to do."}),`
`,(0,n.jsx)(i.li,{children:"If they do, Claude finishes and waits for the next prompt. If they don't, it loops back and tries again until the results are complete and verifiable."}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"Throughout this loop, you can add context, interrupt, or steer the model to help guide it toward your goal."}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./141ad1329bac.jpg",alt:"Diagram of the agentic loop: Your prompt flows into the loop of Gather context, Take action, and Verify results, with the ability to interrupt, steer, or add context at any point"})}),`
`,(0,n.jsx)(i.h2,{id:"context",children:"Context"}),`
`,(0,n.jsxs)(i.p,{children:["Claude has a ",(0,n.jsx)(i.strong,{children:"context window"})," that determines how much of your conversation, file contents, command outputs, and more it can store and reference. Before you reach that limit, Claude Code compacts your conversation — automatically determining what it can remove or summarize to bring the context window back down to a usable size."]}),`
`,(0,n.jsx)(i.h2,{id:"tools",children:"Tools"}),`
`,(0,n.jsxs)(i.p,{children:["Tools are the backbone of how agents work. Most AI assistants simply take text in and return text out. Tools let Claude Code determine ",(0,n.jsx)(i.em,{children:"when"})," to execute code to get closer to completing a task. This could be a file-reading tool, a web search tool, or any number of other capabilities. Claude Code uses semantic understanding to determine when to call a tool and how to use the output."]}),`
`,(0,n.jsx)(i.h2,{id:"permissions",children:"Permissions"}),`
`,(0,n.jsx)(i.p,{children:"Claude Code has several permission modes:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Manual:"})," Claude asks for explicit permission before editing a file or running a shell command, apart from a built-in set of read-only commands like ",(0,n.jsx)(i.code,{children:"ls"})," and ",(0,n.jsx)(i.code,{children:"git status"}),"."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Accept edits:"})," Files are edited without asking, and common filesystem commands like ",(0,n.jsx)(i.code,{children:"mkdir"}),", ",(0,n.jsx)(i.code,{children:"cp"}),", and ",(0,n.jsx)(i.code,{children:"rm"})," run without asking too. On your computer, other commands ask as they do in manual mode. In most cloud sessions, such as Claude Code on the web, ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/desktop#choose-a-permission-mode",children:"most commands run without asking"}),"."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Plan mode:"})," Claude reads files and runs shell commands to explore, is told not to edit your source files, and compiles a plan of action before starting any work. By default, where auto mode is available, ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode",children:"shell commands"})," that its classifier approves run without asking."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Auto mode:"})," Claude works without routine permission prompts while a classifier checks most actions in the background, targeted at blocking actions that are irreversible, destructive, or aimed outside your environment. When something is blocked, Claude usually finds a safer approach or asks you for the go-ahead."]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["Terminal and VS Code sessions ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/permission-modes#which-mode-a-session-starts-in",children:"start in auto mode"})," by default. Your Claude Code version and settings can change that."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./8d2d1170d15c.jpg",alt:"Claude Code asking for permission before running a bash command"})}),`
`,(0,n.jsx)(i.p,{children:"You can configure all of this in your settings file. Be cautious when skipping permissions — giving Claude Code free rein to run commands means a mistake could be harder to catch before it happens."}),`
`,(0,n.jsx)(i.h2,{id:"recap",children:"Recap"}),`
`,(0,n.jsx)(i.p,{children:"Claude Code combines several agentic concepts: an agentic loop, a managed context window, tools, and configurable permissions — all inside your terminal. It can read your codebase, take action, and verify its own work. That's what makes it fundamentally different from a chat window."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["LessonVideo"];export{a as default};