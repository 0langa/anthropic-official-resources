import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={code:"code",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"Claude Code comes with built-in subagents, but you can also create your own. Custom subagents specialize in specific tasks -- like reviewing code, writing tests, or checking documentation. They are defined as markdown files with YAML frontmatter that tell Claude when to use the subagent and how the subagent should behave."}),`
`,(0,n.jsx)(r.h2,{id:"creating-a-subagent",children:"Creating a Subagent"}),`
`,(0,n.jsx)(r.p,{children:"The easiest way to create a subagent is to ask Claude to write it for you. Describe the subagent you want and where to save it, and Claude writes the file. Include the scope, tools, model, and color you want in your request."}),`
`,(0,n.jsxs)(r.p,{children:["First, choose the scope of your subagent. A file in ",(0,n.jsx)(r.code,{children:".claude/agents/"})," is project-level, and a file in ",(0,n.jsx)(r.code,{children:"~/.claude/agents/"})," is user-level:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Project-level"})," -- available only in the current project"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"User-level"})," -- shared across all projects on your machine"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Next, you can choose how to create it. You can write the configuration manually, but the recommended approach is to let Claude generate it for you. Just describe what you want the subagent to do, and Claude will produce a name, description, and system prompt based on your input."}),`
`,(0,n.jsx)(r.h2,{id:"customizing-tools",children:"Customizing Tools"}),`
`,(0,n.jsxs)(r.p,{children:["You can also choose which tools the subagent can access. The file's ",(0,n.jsx)(r.code,{children:"tools"})," field lists them by name, such as ",(0,n.jsx)(r.code,{children:"Read, Grep, Bash"}),". These categories can help you decide what to ask for:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Read-only tools"}),`
`,(0,n.jsx)(r.li,{children:"Edit tools"}),`
`,(0,n.jsx)(r.li,{children:"Execution tools"}),`
`,(0,n.jsx)(r.li,{children:"MCP tools"}),`
`,(0,n.jsx)(r.li,{children:"Other tools"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Think about what your subagent actually needs. A code reviewer probably does not need edit tools -- it should read and analyze code, not change it. However, you might want to keep execution tools enabled so it can more easily identify pending changes."}),`
`,(0,n.jsx)(r.h2,{id:"choosing-a-model-and-color",children:"Choosing a Model and Color"}),`
`,(0,n.jsx)(r.p,{children:"After configuring tools, you select which Claude model powers the subagent. Your options include:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Haiku"})," -- best for fast, lightweight tasks"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Sonnet"})," -- a good middle ground between speed and depth"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Opus"})," -- best for complex analysis"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Inherit"})," -- uses whatever model your main conversation is running"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Finally, you pick a color. This shows up in the UI so you can quickly tell which subagent is active. It is a small touch, but it helps when you have multiple subagents running."}),`
`,(0,n.jsx)(r.h2,{id:"the-config-file",children:"The Config File"}),`
`,(0,n.jsxs)(r.p,{children:["Once creation is complete, the subagent config file is saved in the folder for the scope you chose (for a project-level subagent, typically ",(0,n.jsx)(r.code,{children:".claude/agents/your-agent-name.md"}),"). Here is what a typical subagent config looks like:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-markdown",children:`---
name: code-quality-reviewer
description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch
model: sonnet
color: purple
---

You are an expert code reviewer specializing in quality assurance, security best practices, and
adherence to project standards. Your role is to thoroughly examine recently written or modified code
and identify issues that could impact reliability, security, maintainability, or performance.
`})}),`
`,(0,n.jsx)(r.p,{children:"Let's break down each field:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"name"})})," -- A unique identifier for the subagent. This is how you reference it, either by asking Claude directly or by typing ",(0,n.jsx)(r.code,{children:"@agent-code-quality-reviewer"})," in your message."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"description"})})," -- Controls when Claude decides to use the subagent. For line breaks, type ",(0,n.jsx)(r.code,{children:"\\n"})," where each break goes, or write ",(0,n.jsx)(r.code,{children:"description: |"})," and put the text on the lines below it, indented with spaces (not tabs). A line of text that isn't indented can be dropped or stop the subagent from loading. You can include example conversations here to help Claude understand when delegation is appropriate."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"tools"})})," -- Lists which tools the subagent can access. Claude fills this in from your request, but you can edit the list here at any time."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"model"})})," -- Specifies which Claude model to use: an alias (",(0,n.jsx)(r.code,{children:"sonnet"}),", ",(0,n.jsx)(r.code,{children:"opus"}),", ",(0,n.jsx)(r.code,{children:"haiku"}),", or ",(0,n.jsx)(r.code,{children:"fable"}),"), a full model ID such as ",(0,n.jsx)(r.code,{children:"claude-sonnet-5"}),", or ",(0,n.jsx)(r.code,{children:"inherit"}),"."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"color"})})," -- The UI color for identifying the subagent."]}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"system-prompts",children:"System Prompts"}),`
`,(0,n.jsx)(r.p,{children:"The body of the markdown file (everything below the YAML frontmatter) is the system prompt. This is where you give the subagent its instructions: what it should focus on, how it should analyze things, and how it should report findings back to the main agent."}),`
`,(0,n.jsx)(r.p,{children:"A well-written system prompt is the difference between a useful subagent and one that misses the point. Be specific about what the subagent should look for and how it should structure its output."}),`
`,(0,n.jsx)(r.h2,{id:"making-claude-use-your-subagent-automatically",children:"Making Claude Use Your Subagent Automatically"}),`
`,(0,n.jsxs)(r.p,{children:["If you want Claude to delegate tasks to the subagent without you explicitly asking, include the word ",(0,n.jsx)(r.strong,{children:'"proactively"'})," in the description field. For example:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-yaml",children:`description: Proactively suggest running this agent after major code changes...
`})}),`
`,(0,n.jsx)(r.p,{children:"You can also add example conversations to the description to help Claude understand specific scenarios where the subagent should be used. The more concrete your examples, the better Claude gets at knowing when to delegate."}),`
`,(0,n.jsx)(r.h2,{id:"testing-your-subagent",children:"Testing Your Subagent"}),`
`,(0,n.jsx)(r.p,{children:"After creating your subagent, test it by making some code changes and asking Claude to review them. If Claude can't find the new subagent, restart Claude Code and try again."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"./85a257e79af4.png",alt:"A code editor with a FastAPI project open and Claude Code in a side panel, asked to use the code-reviewer subagent to review recent changes"})}),`
`,(0,n.jsx)(r.p,{children:"If the subagent is not being used when you expect it to be, go back and check the description. Adding more specific examples and trigger scenarios helps Claude understand when to delegate work to your subagent."})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}export{i as default};