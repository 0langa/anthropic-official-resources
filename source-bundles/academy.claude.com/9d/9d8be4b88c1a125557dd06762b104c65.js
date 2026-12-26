import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# Sharing skills

Correction: The video says built-in subagents can't use skills, and that custom subagents can use only the skills you list. A subagent that has the Skill tool can find and invoke skills. The video also says enterprise skills override plugin skills. Both skills load. The /agents wizard it uses was removed in Claude Code v2.1.198. The words in brackets, at 1:36, 1:56, 2:04, 2:37, 3:30, and 3:36, correct what the video says.

Skills become more valuable when shared. A PR review skill that only you use is helpful. The same skill shared across your team standardizes code review and provides a consistent experience amongst your organization, which is much better. Here are ways you can share your skills.

Now, the simplest sharing method is committing skills to your repository. Place them in .claude/skills. Anyone who clones a repository gets these skills automatically. No extra installation. It's just what you're doing already. When you push updates, everyone gets them on the next pull. This works well for team coding standards, project-specific workflows, skills that reference your codebase structure.

Another way you can distribute your skills is through plugins. Think of plugins as ways to extend Claude Code with custom functionality, but designed to be shared across teams and projects. In your plugin project, create a directory called skills. This will then follow a similar file structure to the .claude directory in our project with the name of the skill with a SKILL.md file. And after you distribute your plugin to a marketplace, other users can download it into Claude Code for themselves to use. This is best if your skills have functionality that isn't too project-specific and can be used by community members.

Administrators can deploy skills organization-wide through managed settings. Enterprise skills take highest priority. Like we discussed before, they override [personal and project skills] with the same name. This is for mandatory standards, security requirements, compliance workflows, coding practices that must be consistent across the organization. Keyword must.

Here's something that surprises people. [Subagents don't see the skills you've already invoked.] Yeah. When you delegate a task to a subagent, it starts with a fresh, clean context. [Built-in agents like Explore and Plan don't preload skills, but a subagent that has the Skill tool can still find and invoke them. Only custom subagents you define can preload skills, and only the ones you list.]

To create a custom subagent with skills, add an agent.md file in .claude/agents. The skills field lists which skills to load. These skills are loaded when the subagent starts, not on demand like in the main conversation. So take that into consideration. First ensure these skills exist. Okay, it exists. [Then write the subagent file yourself, or ask Claude to create it.] If you have a subagent that you want to add these skills to already, just go to the existing agent.md file. Then after that, create the skills field and add your skills. When you delegate to the subagent, it has both skills loaded and applies them to every single review.

Now, this pattern works really well when you want isolated task delegation with specific expertise. Different subagents need different skills, front-end reviewer versus back-end reviewer. You want to enforce standards in delegated work without relying on prompts. Only list skills that are always relevant to the subagent's purpose.

Share skills through project directories for team access, plugins for cross-repository distribution, or enterprise deployment for organization-wide standards. [To preload skills into a subagent], list them explicitly in the subagent's skills field. [Built-in agents don't preload skills.] Only custom subagents can in your .claude/agents. Skills load when the subagent starts, so only list skills that are always relevant to its purpose.
`;function i(t){let i={a:"a",code:"code",em:"em",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:a,LessonVideo:s}=i;return a||o("Callout",!0),s||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i.h2,{id:"sharing-skills",children:"Sharing skills"}),`
`,(0,n.jsx)(s,{youtubeId:"OCBi3eScNLk",title:"Sharing skills",duration:"4 min",transcript:r,children:(0,n.jsx)(i.p,{children:`Skills become much more valuable when they're shared across a team or
organization. This video covers the three main distribution methods —
repository commits, plugins, and enterprise managed settings — and explains
how to configure custom subagents to use skills. You'll learn which
approach fits which scenario and how to handle an important gotcha:
subagents don't see the skills you've already invoked.`})}),`
`,(0,n.jsx)(a,{type:"note",title:"Three corrections to the video",children:(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Enterprise skills (1:36):"})," They override personal and project skills, but not plugin skills. A plugin skill with the same name stays available as ",(0,n.jsx)(i.code,{children:"/plugin-name:skill-name"}),"."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Subagents (1:56):"})," By default, subagents can find and invoke your skills on their own. That includes built-in subagents like Explore and Plan. The ",(0,n.jsx)(i.code,{children:"skills"})," field sets which skills load when a custom subagent starts. It doesn't limit which skills the subagent can use."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Subagent creator (2:37):"})," This feature has been removed. Ask Claude to create the subagent, or write its file yourself in ",(0,n.jsx)(i.code,{children:".claude/agents"}),"."]}),`
`]})}),`
`,(0,n.jsx)(i.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Project skills"})," in ",(0,n.jsx)(i.code,{children:".claude/skills"})," are shared automatically through Git — anyone who clones the repo gets them"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Plugins"})," let you distribute skills across repositories via marketplaces for broader community use"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Enterprise managed settings"})," deploy skills organization-wide with the highest priority, ideal for mandatory standards and compliance"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Subagents don't see the skills you've already invoked"}),". If they have the Skill tool, they can still find and invoke skills"]}),`
`,(0,n.jsxs)(i.li,{children:["Built-in agents (like Explore and Plan) ",(0,n.jsx)(i.strong,{children:"don't preload skills"}),". Only custom subagents can list skills to load at startup, in their ",(0,n.jsx)(i.code,{children:"skills"})," field"]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"Skills become much more valuable when they're shared. A PR review skill that only you use is helpful, but that same skill shared across your entire team standardizes code review and creates a consistent experience across your organization. Let's look at the different ways you can distribute skills."}),`
`,(0,n.jsx)(i.h2,{id:"committing-skills-to-your-repository",children:"Committing Skills to Your Repository"}),`
`,(0,n.jsxs)(i.p,{children:["The simplest sharing method is committing skills directly to your repository. Place them in ",(0,n.jsx)(i.code,{children:".claude/skills"}),", and anyone who clones the repo gets those skills automatically — no extra installation needed."]}),`
`,(0,n.jsx)(i.p,{children:"When you push updates, everyone gets them on the next pull. This approach works well for:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Team coding standards"}),`
`,(0,n.jsx)(i.li,{children:"Project-specific workflows"}),`
`,(0,n.jsx)(i.li,{children:"Skills that reference your codebase structure"}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["The ",(0,n.jsx)(i.code,{children:".claude"})," directory contains your agents, hooks, skills, and settings — all version-controlled and shared with the team through normal Git workflows."]}),`
`,(0,n.jsx)(i.h2,{id:"distributing-skills-through-plugins",children:"Distributing Skills Through Plugins"}),`
`,(0,n.jsxs)(i.p,{children:["Plugins are a way to extend Claude Code with custom functionality designed to be shared across teams and projects. In your plugin project, create a ",(0,n.jsx)(i.code,{children:"skills"})," directory that follows a similar file structure to the ",(0,n.jsx)(i.code,{children:".claude"})," directory — each skill gets its own folder with a ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file inside."]}),`
`,(0,n.jsx)(i.p,{children:"After you distribute your plugin to a marketplace, other users can discover and install it into Claude Code for themselves."}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./de5659fdb867.png",alt:"Claude Code Discover plugins, a searchable list of plugins from claude-plugins-official with install counts."})}),`
`,(0,n.jsx)(i.p,{children:"This approach is best when your skills aren't too project-specific and can be useful to community members beyond your immediate team."}),`
`,(0,n.jsx)(i.h2,{id:"enterprise-deployment-through-managed-settings",children:"Enterprise Deployment Through Managed Settings"}),`
`,(0,n.jsxs)(i.p,{children:["Administrators can deploy skills organization-wide through managed settings. Each skill goes in ",(0,n.jsx)(i.code,{children:".claude/skills/"})," inside the managed settings directory on each machine, for example, ",(0,n.jsx)(i.code,{children:"/etc/claude-code/.claude/skills/"})," on Linux. Enterprise skills take the highest priority: they override personal and project skills with the same name."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./2373313fe9e5.png",alt:"managed-settings.json with telemetry environment variables, two company announcements, and a strictKnownMarketplaces list."})}),`
`,(0,n.jsxs)(i.p,{children:["Managed settings also control plugins. For example, ",(0,n.jsx)(i.code,{children:"strictKnownMarketplaces"})," limits which marketplaces people can add and install plugins from. The screenshot above includes an ",(0,n.jsx)(i.code,{children:"npm"})," entry, which matches nothing, so this example uses a ",(0,n.jsx)(i.code,{children:"url"})," entry instead:"]}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{className:"language-json",children:`"strictKnownMarketplaces": [
  {
    "source": "github",
    "repo": "acme-corp/approved-plugins"
  },
  {
    "source": "url",
    "url": "https://plugins.example.com/marketplace.json"
  }
]
`})}),`
`,(0,n.jsxs)(i.p,{children:["Enterprise deployment is the right choice for mandatory standards, security requirements, compliance workflows, and coding practices that ",(0,n.jsx)(i.em,{children:"must"}),' be consistent across the organization. The keyword here is "must."']}),`
`,(0,n.jsx)(i.h2,{id:"skills-and-subagents",children:"Skills and Subagents"}),`
`,(0,n.jsxs)(i.p,{children:["Here's something that surprises people: a subagent doesn't see the skills you've already invoked. When you delegate a task to a subagent, it starts with a fresh, clean context, unless it's a ",(0,n.jsx)(i.a,{href:"https://code.claude.com/docs/en/sub-agents#fork-the-current-conversation",children:"fork"}),", which starts with a copy of your conversation. A subagent that starts fresh can still find and invoke skills through the Skill tool, as long as it has that tool."]}),`
`,(0,n.jsx)(i.p,{children:"There are important distinctions to understand:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Built-in agents"})," (like Explore and Plan) don't preload skills"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Custom subagents"})," you define can preload the skills you list in their ",(0,n.jsx)(i.code,{children:"skills"})," field. If you give one a ",(0,n.jsx)(i.code,{children:"tools"})," list, keep ",(0,n.jsx)(i.code,{children:"Skill"})," in it so the subagent can still invoke unlisted skills"]}),`
`,(0,n.jsx)(i.li,{children:"Preloaded skills are loaded in full when the subagent starts, not on demand like in the main conversation"}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["To create a custom subagent with skills, add an agent markdown file in ",(0,n.jsx)(i.code,{children:".claude/agents"}),". You can write the file yourself or ask Claude to create it for you. If Claude can't find the new subagent, restart Claude Code and try again. The screenshot below shows the ",(0,n.jsx)(i.code,{children:"/agents"})," wizard, which was removed in Claude Code v2.1.198."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./dc6b8b0e1a60.png",alt:'Claude Code new agent prompt, typed text starting "I want you to review the frontend for any issues with accessibility".'})}),`
`,(0,n.jsxs)(i.p,{children:["The agent file's ",(0,n.jsx)(i.code,{children:"skills"})," field lists which skills to load. Here's what the frontmatter looks like:"]}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{className:"language-yaml",children:`---
name: frontend-security-accessibility-reviewer
description: "Use this agent when you need to review frontend code for accessibility..."
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch, Skill
model: sonnet
color: blue
skills: accessibility-audit, performance-check
---
`})}),`
`,(0,n.jsxs)(i.p,{children:["When you delegate to this subagent, it has both skills loaded and applies them to every review. First make sure the skills exist in your ",(0,n.jsx)(i.code,{children:".claude/skills"})," directory, then either create a new subagent or add the ",(0,n.jsx)(i.code,{children:"skills"})," field to an existing agent's markdown file."]}),`
`,(0,n.jsx)(i.p,{children:"This pattern works really well when:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"You want isolated task delegation with specific expertise"}),`
`,(0,n.jsx)(i.li,{children:"Different subagents need different skills (frontend reviewer vs. backend reviewer)"}),`
`,(0,n.jsx)(i.li,{children:"You want to enforce standards in delegated work without relying on prompts"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"lesson-reflection",children:"Lesson reflection"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Which sharing method (repository, plugin, enterprise) makes the most sense for the skills you've been thinking about building?"}),`
`,(0,n.jsx)(i.li,{children:"Do you have workflows where custom subagents with specific skills would improve consistency in delegated work?"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"whats-next",children:"What's next"}),`
`,(0,n.jsx)(i.p,{children:"In the final lesson, you'll learn how to troubleshoot common skill issues — from skills that don't trigger, to priority conflicts, to runtime errors — with a practical checklist you can reference anytime."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["Callout","LessonVideo"];export{a as default};