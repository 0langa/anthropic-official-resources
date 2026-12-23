import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# What are skills?

Correction: The video says slash commands require you to type them. Custom commands have been merged into skills, so Claude can run them on its own too. The words in brackets, at 2:17, correct what the video says.

Every time you explain your team's coding standards to Claude, you're repeating yourself. Every PR review, you re-describe how you want feedback structured. Every commit message, you remind Claude of your preferred format. And skills fix this.

A skill is a markdown file that teaches Claude how to do something once, and Claude applies that knowledge automatically whenever it's relevant. Agent skills are folders of instructions, scripts, and resources that agents can discover and use to do things more accurately and efficiently.

With Claude Code, we have the SKILL.md file. The description is how Claude decides whether to use the skill. When you ask Claude to review this PR, it matches your request against available skill descriptions and finds this one. Claude reads your request, compares it to all available skill descriptions, and activates the ones that match.

You can store skills in a few places depending on who needs them. Personal skills go in the home directory .claude/skills, and follow you across all your projects. These are your preferences, your commit message style, your documentation format, how you like code explained. Project skills go in the .claude/skills inside of the root directory of your repository. Anyone who clones the repository gets these skills automatically. This is where team standards live, like your company's brand guidelines, preferred fonts, and colors that you use for web design.

Claude Code has several ways to customize behavior. Skills are unique because they're automatic and task specific. CLAUDE.md files load into every conversation. If you want Claude to always use TypeScript strict mode, that goes in your CLAUDE.md file. Skills, on the other hand, load on demand when they match your request. It only loads in the name and description, so it doesn't fill up your entire context window. Your PR review checklist doesn't need to be in the context when you're debugging. It loads when you actually ask for a review.

[You can type /name to run a skill or a custom command, and Claude can also run either one] when it recognizes the situation. Skills work best for specialized knowledge that applies to specific tasks. Code review standards your team follows, commit message formats that you prefer, brand guidelines of your organization. If you find yourself explaining the same thing to Claude repeatedly, well, that's a skill waiting to be written.
`;function i(t){let i={a:"a",code:"code",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{LessonVideo:a}=i;return a||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i.h2,{id:"what-are-skills",children:"What are skills?"}),`
`,(0,n.jsx)(a,{youtubeId:"bjdBVZa66oU",title:"What are skills?",duration:"3 min",transcript:r,children:(0,n.jsx)(i.p,{children:`This video introduces skills — reusable markdown files that teach Claude
Code how to handle specific tasks automatically. Instead of repeating
instructions every time you ask Claude to review a PR or write a commit
message, you write a skill once and Claude applies it whenever the task
comes up. The video covers what skills are, where they live, and how they
compare to other Claude Code customization options.`})}),`
`,(0,n.jsx)(i.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Skills are folders of instructions"})," that Claude Code can discover and use to handle tasks more accurately. Each skill lives in a ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file with a name and description in its frontmatter"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Claude uses the description to match skills to requests."})," When you ask Claude to do something, it compares your request against available skill descriptions and activates the ones that match"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Personal skills"})," go in ",(0,n.jsx)(i.code,{children:"~/.claude/skills"})," and work in all your projects on this machine. ",(0,n.jsx)(i.strong,{children:"Project skills"})," go in ",(0,n.jsx)(i.code,{children:".claude/skills"})," inside a repository and are shared with anyone who clones it"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Skills load on demand"}),": unlike CLAUDE.md (which loads into every conversation), skills activate automatically when Claude recognizes the situation"]}),`
`,(0,n.jsxs)(i.li,{children:["If you find yourself ",(0,n.jsx)(i.strong,{children:"explaining the same thing to Claude repeatedly"}),", that's a skill waiting to be written"]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"Every time you explain your team's coding standards to Claude, you're repeating yourself. Every PR review, you re-describe how you want feedback structured. Every commit message, you remind Claude of your preferred format. Skills fix this."}),`
`,(0,n.jsx)(i.p,{children:"A skill is a markdown file that teaches Claude how to do something once. Claude then applies that knowledge automatically whenever it's relevant."}),`
`,(0,n.jsx)(i.h2,{id:"what-skills-are",children:"What Skills Are"}),`
`,(0,n.jsxs)(i.p,{children:["Skills are folders of instructions and resources that Claude Code can discover and use to handle tasks more accurately. Each skill lives in a ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file with a name and description in its frontmatter."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./8be14e8288bb.png",alt:"The pr-review SKILL.md open in a code editor, with review checks such as no hardcoded secrets and Pydantic schemas."})}),`
`,(0,n.jsx)(i.p,{children:"The description is how Claude decides whether to use the skill. When you ask Claude to review a PR, it matches your request against available skill descriptions and finds the relevant one. Claude reads your request, compares it to all available skill descriptions, and activates the ones that match."}),`
`,(0,n.jsx)(i.p,{children:"Here's what a skill's frontmatter looks like:"}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{className:"language-yaml",children:`---
name: pr-review
description: Reviews pull requests for code quality. Use when reviewing PRs or checking code changes.
---
`})}),`
`,(0,n.jsx)(i.p,{children:"Below the frontmatter, you write the actual instructions — your review checklist, formatting preferences, or whatever Claude needs to know for that task."}),`
`,(0,n.jsx)(i.h2,{id:"where-skills-live",children:"Where Skills Live"}),`
`,(0,n.jsx)(i.p,{children:"You can store skills in different places depending on who needs them:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Personal skills"})," go in ",(0,n.jsx)(i.code,{children:"~/.claude/skills"})," (your home directory). These work in all your projects on this machine — your commit message style, your documentation format, how you like code explained. Cowork and cloud sessions don't read this folder. To use a skill there, ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/skills#skills-in-cowork-and-cloud-sessions",children:"enable it for your claude.ai account"}),". For cloud sessions, you can commit it as a project skill instead."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Project skills"})," go in ",(0,n.jsx)(i.code,{children:".claude/skills"})," inside the root directory of your repository. Anyone who clones the repo gets these skills automatically. This is where team standards live, like your company's brand guidelines, preferred fonts, and colors for web design."]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["On Windows, personal skills live in ",(0,n.jsx)(i.code,{children:"C:/Users/<your-user>/.claude/skills"}),"."]}),`
`,(0,n.jsx)(i.p,{children:"Project skills get committed to version control alongside your code, so the whole team shares them."}),`
`,(0,n.jsx)(i.h2,{id:"skills-vs-claudemd-vs-slash-commands",children:"Skills vs. CLAUDE.md vs. Slash Commands"}),`
`,(0,n.jsx)(i.p,{children:"Claude Code has several ways to customize behavior. Skills load automatically and only for the task at hand. Here's how they compare:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"CLAUDE.md"})," files load into every conversation. If you want Claude to always use TypeScript's strict mode, that goes in CLAUDE.md."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Skills"})," load on demand when they match your request. Claude only loads the name and description initially, so they don't fill up your entire context window. Your PR review checklist doesn't need to be in context when you're debugging — it loads when you actually ask for a review."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Slash commands"})," are what you type to run something yourself. The video says they run only when you type them, but custom commands have been ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/skills",children:"merged into skills"}),": you can type ",(0,n.jsx)(i.code,{children:"/name"})," to run a skill or a custom command, and Claude can also run either one when it recognizes the situation. To stop Claude from running one on its own, add ",(0,n.jsx)(i.code,{children:"disable-model-invocation: true"})," to its frontmatter."]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"When Claude matches a skill to your request, you'll see it load in the terminal:"}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./40cd804fb581.png",alt:'After a request to review the pull request on branch sg-221, a Skill pr-review line reads "Successfully loaded skill".'})}),`
`,(0,n.jsx)(i.h2,{id:"when-to-use-skills",children:"When to Use Skills"}),`
`,(0,n.jsx)(i.p,{children:"Skills work best for specialized knowledge that applies to specific tasks:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Code review standards your team follows"}),`
`,(0,n.jsx)(i.li,{children:"Commit message formats you prefer"}),`
`,(0,n.jsx)(i.li,{children:"Brand guidelines for your organization"}),`
`,(0,n.jsx)(i.li,{children:"Documentation templates for specific types of docs"}),`
`,(0,n.jsx)(i.li,{children:"Debugging checklists for particular frameworks"}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"The rule of thumb is simple: if you find yourself explaining the same thing to Claude repeatedly, that's a skill waiting to be written."}),`
`,(0,n.jsx)(i.h2,{id:"lesson-reflection",children:"Lesson reflection"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Think about your most recent interactions with Claude Code. Which instructions did you find yourself repeating? How might a skill have saved you time?"}),`
`,(0,n.jsx)(i.li,{children:"Consider your team's workflow. Which standards or processes would benefit most from being encoded as skills?"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"whats-next",children:"What's next"}),`
`,(0,n.jsx)(i.p,{children:"In the next lesson, you'll create your first skill from scratch and learn how Claude Code discovers, matches, and loads skills behind the scenes."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["LessonVideo"];export{a as default};