import{n as e,r as t}from"../../../../../react-ml7fx0sn.js";var n=t(),r=`# Configuration and multi-file skills

Correction: The video says allowed-tools restricts which tools Claude can use. It doesn't. The words in brackets, at 0:40, 1:20, and 3:35, correct what the video says.

A basic skill works with just a name and description, but here are some other advanced tips that can make your skills really effective in Claude Code. The agentskills.io open standard has many available fields. We already went over the name, which identifies your skill, uses lowercase letters, numbers, and hyphens only, a maximum of 64 characters and should match your directory name, a description, which is also required, which tells Claude when to use the skill. This is a maximum of 1,024 characters and is the most important field. Claude uses this for matching, but we can also add other optional fields. One of them is the allowed tools field, [which pre-approves tools so Claude can use them without asking during the turn that invokes the skill]. The model field, which specifies which Claude model to use for the skill.

Try to be explicit with your instructions. For example, if someone told me my job was to help with docs, I wouldn't know what to do. So we have to assume Claude would think the same way. A good description answers two questions. What does this skill do? And when should Claude use it? Now, if this job description was given to me, I'd feel a little bit more confident that I could get the job done. If your skill isn't triggering, add more keywords that match how you phrase requests.

[Some skills use the same few tools every run, and you don't want to approve each call. The allowed-tools field pre-approves them. Claude can still use other tools, and those follow your normal permission settings. To take a tool away, use a different field, disallowed-tools. If you omit allowed-tools,] Claude uses its normal permission model.

Skills share Claude's context window with your conversation. When Claude wants to use a skill, it will decide to load the contents of that skill into context. However, sometimes you'll need some references, examples, or some utility scripts that are required by the skill. But cramming it all into one 2000 line text file means you take up a lot of space in the context window. And let's be real here, it's just not a lot of fun to maintain that. This is where progressive disclosure comes in. Put your essential instructions in SKILL.md and detailed reference material in separate files that Claude reads only when needed.

The open standard also suggests having a scripts folder for executable code, references for additional documentation, and assets for images, templates, or other data files that would be relevant for that skill. Then, in SKILL.md, link to the supporting files. Here, Claude reads architecture.md only when someone asks about system design. If they're asking where to add a component, let's say, it just never loads. It's like having a table of contents in the context window rather than fitting the whole entire document in there. Keep SKILL.md under 500 lines. If you're exceeding that, then maybe consider, should this be split up into different content?

Scripts in your skill directory can run without loading their contents into context. The script executes and only the output consumes tokens. Tell Claude to run the script, not read it. This is very useful for environment validation, data transformations that need to be consistent, operations that are more reliable as tested code than generated code.

Skills support metadata fields. Name and description, which are required. [Allowed tools pre-approves tools.] And model specifies which Claude model to use. Descriptions need specific actions and trigger phrases to match for reliability. For larger skills, use progressive disclosure. Keep your SKILL.md file under 500 lines and link to the supporting files that load only when needed. Scripts can execute without loading their contents, keeping context efficient.
`;function i(t){let i={a:"a",code:"code",em:"em",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonVideo:a}=i;return a||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i.h2,{id:"configuration-and-multi-file-skills",children:"Configuration and multi-file skills"}),`
`,(0,n.jsx)(a,{youtubeId:"98KaK_rn5rQ",title:"Configuration and multi-file skills",duration:"4 min",transcript:r,children:(0,n.jsx)(i.p,{children:`This video covers the advanced techniques that make skills more powerful:
the key metadata fields, how to write descriptions that trigger
reliably, pre-approving the tools a skill needs, and
organizing larger skills across multiple files using progressive
disclosure. You'll learn how to keep your skills efficient while still
supporting complex use cases.`})}),`
`,(0,n.jsx)(i.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Every frontmatter field is optional in Claude Code"}),", and only ",(0,n.jsx)(i.code,{children:"description"})," is recommended. ",(0,n.jsx)(i.code,{children:"allowed-tools"})," and ",(0,n.jsx)(i.code,{children:"model"})," are two of the most useful additions"]}),`
`,(0,n.jsxs)(i.li,{children:["A good description ",(0,n.jsx)(i.strong,{children:"answers two questions"}),": What does the skill do? When should Claude use it?"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:(0,n.jsx)(i.code,{children:"allowed-tools"})})," pre-approves the listed tools while the skill is active, so Claude can use them without asking, and it doesn't limit Claude to those tools"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Progressive disclosure"}),": keep SKILL.md under 500 lines and link to supporting files (references, scripts, assets) that Claude reads only when needed"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Scripts execute without loading their contents into context"})," — only the output consumes tokens, keeping context efficient"]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"A basic skill works with just a name and description, but there are several advanced techniques that can make your skills much more effective in Claude Code. Let's walk through the key fields, best practices for descriptions, tool permissions, and how to structure larger skills."}),`
`,(0,n.jsx)(i.h2,{id:"skill-metadata-fields",children:"Skill Metadata Fields"}),`
`,(0,n.jsxs)(i.p,{children:["The agent skills open standard defines the core fields in the SKILL.md frontmatter, and Claude Code adds many of its own, such as ",(0,n.jsx)(i.code,{children:"model"}),". In Claude Code, all fields are optional, and only ",(0,n.jsx)(i.code,{children:"description"})," is recommended. These four are a good place to start (the ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/skills#frontmatter-reference",children:"frontmatter reference"})," lists the rest):"]}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"name"})," (optional) — Identifies your skill. Defaults to the directory name. If you upload the skill to Claude.ai or the Claude API, it's required and limited to lowercase letters, numbers, and hyphens, up to 64 characters."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"description"})," (recommended) — Tells Claude when to use the skill. If you upload the skill to Claude.ai or the Claude API, it's required and capped at 1,024 characters. This is the most important field because Claude uses it for matching."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"allowed-tools"})," (optional) — Pre-approves the listed tools, so Claude can use them without asking permission while the skill is active."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"model"})," (optional) — Sets the Claude model for one turn, when you start a message with ",(0,n.jsx)(i.code,{children:"/skill-name"}),". When Claude runs the skill on its own, the session keeps its model. Even when you type the name, the session can keep its model. That can happen in plan mode, in auto mode, or when your organization or settings restrict models."]}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"writing-effective-descriptions",children:"Writing Effective Descriptions"}),`
`,(0,n.jsx)(i.p,{children:`Be explicit with your instructions. If someone told you "your job is to help with docs," you wouldn't know what to do — and Claude thinks the same way.`}),`
`,(0,n.jsx)(i.p,{children:"A good description answers two questions:"}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsx)(i.li,{children:"What does the skill do?"}),`
`,(0,n.jsx)(i.li,{children:"When should Claude use it?"}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"If your skill isn't triggering when you expect it to, try adding more keywords that match how you actually phrase your requests. The description is what Claude uses to decide whether a skill is relevant, so the language matters."}),`
`,(0,n.jsx)(i.h2,{id:"pre-approving-tools-with-allowed-tools",children:"Pre-approving tools with allowed-tools"}),`
`,(0,n.jsxs)(i.p,{children:["Sometimes a skill relies on the same handful of tools every time it runs, and you don't want to approve each call by hand. The ",(0,n.jsx)(i.code,{children:"allowed-tools"})," field pre-approves the tools you list, so Claude can use them without a permission prompt for the rest of the turn that invoked the skill. The grant clears when you send your next message."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./621465b21ab0.png",alt:"The codebase-onboarding SKILL.md in an editor with the allowed-tools line highlighted, shown in the code block below."})}),`
`,(0,n.jsxs)(i.p,{children:["In this example, the ",(0,n.jsx)(i.code,{children:"allowed-tools"})," field is set to ",(0,n.jsx)(i.code,{children:"Read, Grep, Glob, Bash"}),". When this skill is active, Claude can use those four tools without asking permission. It doesn't lose access to anything else: if the skill's instructions lead Claude to edit or write a file, that goes through your normal permission settings like any other tool call. One caution: listing ",(0,n.jsx)(i.code,{children:"Bash"})," on its own pre-approves shell commands in general, so reserve that for skills you trust, or narrow it to a pattern such as ",(0,n.jsx)(i.code,{children:"Bash(git status *)"}),"."]}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{className:"language-yaml",children:`---
name: codebase-onboarding
description: Helps new developers understand how the system works.
allowed-tools: Read, Grep, Glob, Bash
model: sonnet
---
`})}),`
`,(0,n.jsxs)(i.p,{children:["If you omit ",(0,n.jsx)(i.code,{children:"allowed-tools"})," entirely, nothing is pre-approved and Claude uses its normal permission model for every tool. To go the other way and take tools away while a skill is active, use a separate Claude Code frontmatter field, ",(0,n.jsx)(i.code,{children:"disallowed-tools"}),", which removes the tools you list from the set Claude can use."]}),`
`,(0,n.jsx)(i.h2,{id:"progressive-disclosure",children:"Progressive Disclosure"}),`
`,(0,n.jsx)(i.p,{children:"Skills share Claude's context window with your conversation. When Claude activates a skill, it loads the contents of that SKILL.md into context. But sometimes you need references, examples, or utility scripts that the skill depends on."}),`
`,(0,n.jsx)(i.p,{children:"Cramming everything into one 2,000-line file has two problems: it takes up a lot of context window space, and it's not fun to maintain."}),`
`,(0,n.jsx)(i.p,{children:"Progressive disclosure solves this. Keep essential instructions in SKILL.md and put detailed reference material in separate files that Claude reads only when needed."}),`
`,(0,n.jsx)(i.p,{children:"The open standard suggests organizing your skill directory with:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"scripts/"})," — Executable code"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"references/"})," — Additional documentation"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"assets/"})," — Images, templates, or other data files"]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"Then in SKILL.md, link to the supporting files with clear instructions about when to load them:"}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./eb7c2e2da1af.png",alt:"SKILL.md Level 2 and Level 3 sections link to architecture-guide.md and deep-dive-guide.md, to load only when requested."})}),`
`,(0,n.jsxs)(i.p,{children:["In this example, Claude reads ",(0,n.jsx)(i.code,{children:"architecture-guide.md"})," only when someone asks about system design. If they're asking where to add a component, it never loads that file. It's like having a table of contents in the context window rather than the entire document."]}),`
`,(0,n.jsxs)(i.p,{children:["A good rule of thumb: ",(0,n.jsx)(i.strong,{children:"keep SKILL.md under 500 lines"}),". If you're exceeding that, consider whether the content should be split into separate reference files."]}),`
`,(0,n.jsx)(i.h2,{id:"using-scripts-efficiently",children:"Using Scripts Efficiently"}),`
`,(0,n.jsxs)(i.p,{children:["Scripts in your skill directory can run without loading their contents into context. The script executes and only the output consumes tokens. The key instruction to include in your SKILL.md is to tell Claude to ",(0,n.jsx)(i.em,{children:"run"})," the script, not ",(0,n.jsx)(i.em,{children:"read"})," it."]}),`
`,(0,n.jsx)(i.p,{children:"This is particularly useful for:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Environment validation"}),`
`,(0,n.jsx)(i.li,{children:"Data transformations that need to be consistent"}),`
`,(0,n.jsx)(i.li,{children:"Operations that are more reliable as tested code than generated code"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"lesson-reflection",children:"Lesson reflection"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Think about a skill you'd like to build that involves multiple files. How would you structure the SKILL.md versus supporting reference files?"}),`
`,(0,n.jsxs)(i.li,{children:["For a skill your team shares, which tools would you pre-approve with ",(0,n.jsx)(i.code,{children:"allowed-tools"}),", and which would you rather Claude keep asking about?"]}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"whats-next",children:"What's next"}),`
`,(0,n.jsx)(i.p,{children:"In the next lesson, we'll compare skills to the other ways you can customize Claude Code — CLAUDE.md, subagents, hooks, and MCP servers — so you can choose the right tool for each situation."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["LessonVideo"];export{a as default};