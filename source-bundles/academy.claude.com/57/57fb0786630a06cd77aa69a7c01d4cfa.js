import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# Creating your first skill

Correction: The video says you restart Claude Code after a skill changes, that Claude asks before loading a skill, and that plugin skills rank last when names conflict. Claude Code picks up skill changes in the current session, a skill like this one loads without asking, and plugin skills load alongside a skill with the same name. The words in brackets, at 0:52, 1:50, 2:24, 3:00, 3:13, 3:30, and 3:32, correct what the video says.

So let's create a skill. This skill will teach Claude how we would like it to explain code using visual diagrams and analogies. Then we'll look at what happens under the hood when Claude uses it.

First, let's create a directory for your skill. We're going to be making a personal skill so it'll live in many projects. So it will go in your home directory. Take into consideration that we're creating a directory with the skill name inside of the skills directory.

Now create the skill. The name identifies your skill. The description tells Claude when to use it. This is the matching criteria. And then everything after the second dashes is the instructions that Claude follows.

[Claude Code picks up a new skill in the current session, without a restart. If it doesn't show up, run /reload-skills.] Then verify it's available. You should see PR description in the list. Now test it. Make some changes on a branch and say, write a PR description for my changes. Claude will then show you that it's using the PR description skill. After that, it'll check your diff and write a description following your template. Same format every single time.

When Claude Code starts, it scans four locations for skills. Enterprise paths, your personal Claude skills, the project's Claude skills, and installed plugins. It loads only the name and description of each skill, not the full content. This is important later. When you send a request, Claude compares it to the descriptions of your skills. Explain what this function does matches a skill described as explain code with visual diagrams, because the intent overlaps. [A skill with only a name, description, and instructions loads without asking you. If a skill pre-approves tools or adds hooks, Claude Code may ask for your approval first. Then] Claude reads the complete file and follows its instructions.

Now let's say you clone a Git repository and have an overlapping skill name. Well, which one wins? Here's the priority list. The highest is Enterprise, which lives in the managed settings. Two is the personal, which lives in your root directory configuration like we're doing right now. Three is the project, which is the .claude directory inside of your repository. [Plugin skills sit outside this order. They're namespaced as /plugin-name:skill-name, so a plugin skill and another skill with the same name both load. The priority order] lets organizations enforce standards while allowing individual customization through differently named skills. If your company has an enterprise code review skill, and you create a personal code review skill, the enterprise version of that takes precedence. To avoid conflicts, use descriptive names. Instead of review, use frontend PR review or security review.

To update a skill, edit its SKILL.md file. Simple. To remove one, delete its directory. [Claude Code picks up the change in the current session, without a restart.]

Creating a skill means making a directory with a SKILL.md file containing metadata and instructions. Claude loads skill names and descriptions at startup, matches incoming requests against those descriptions, and [loads the full content on a match]. Priority rules handle name conflicts. Enterprise overrides personal. Personal overrides project. [Plugin skills load alongside a skill with the same name.] Edit the SKILL.md file to update a skill, [with no restart needed].
`;function i(t){let i={code:"code",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{CodeCommand:a,LessonVideo:s}=i;return a||o("CodeCommand",!0),s||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i.h2,{id:"creating-your-first-skill",children:"Creating your first skill"}),`
`,(0,n.jsx)(s,{youtubeId:"Wx6_vjFFyHM",title:"Creating your first skill",duration:"4 min",transcript:r,children:(0,n.jsx)(i.p,{children:`This video walks through building a skill from scratch — a personal PR
description skill that works in all your projects on this machine. You'll see exactly
how to structure the SKILL.md file, test it, and understand how Claude Code
discovers and matches skills to your requests. The video also covers the
priority hierarchy that determines which skill wins when names conflict.`})}),`
`,(0,n.jsx)(i.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["A skill is a ",(0,n.jsxs)(i.strong,{children:["directory containing a ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file"]})," with metadata (name, description) in frontmatter and instructions below"]}),`
`,(0,n.jsxs)(i.li,{children:["Claude loads ",(0,n.jsx)(i.strong,{children:"only skill names and descriptions at startup"}),", then matches incoming requests against those descriptions using semantic matching"]}),`
`,(0,n.jsxs)(i.li,{children:["On a match, a skill with only a name, description, and instructions ",(0,n.jsx)(i.strong,{children:"loads in full without asking you"}),". If a skill pre-approves tools or adds hooks, Claude Code may ask for your approval first"]}),`
`,(0,n.jsxs)(i.li,{children:["Priority for name conflicts: ",(0,n.jsx)(i.strong,{children:"Enterprise → Personal → Project"}),". Plugin skills are namespaced, so they load alongside a skill with the same name"]}),`
`,(0,n.jsxs)(i.li,{children:["To update a skill, edit its ",(0,n.jsx)(i.code,{children:"SKILL.md"}),". To remove one, delete its directory. Claude Code ",(0,n.jsx)(i.strong,{children:"picks up the change in the current session"}),", without a restart. If the change doesn't show up, run ",(0,n.jsx)(i.code,{children:"/reload-skills"})]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"Let's walk through creating a skill from scratch, then look at how Claude Code actually loads and matches skills behind the scenes."}),`
`,(0,n.jsx)(i.h2,{id:"creating-a-skill",children:"Creating a Skill"}),`
`,(0,n.jsx)(i.p,{children:"We'll build a personal skill that teaches Claude how to write PR descriptions in a consistent format. Since it's a personal skill, it lives in your home directory and works in all your projects on this machine."}),`
`,(0,n.jsx)(i.p,{children:"First, create a directory for your skill inside the skills folder. The directory name should match your skill name:"}),`
`,(0,n.jsx)(a,{children:"mkdir -p ~/.claude/skills/pr-description"}),`
`,(0,n.jsxs)(i.p,{children:["Then create a ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file inside that directory. The file has two parts separated by frontmatter dashes:"]}),`
`,(0,n.jsx)(i.pre,{children:(0,n.jsx)(i.code,{className:"language-markdown",children:`---
name: pr-description
description: Writes pull request descriptions. Use when creating a PR, writing a PR, or when the user asks to summarize changes for a pull request.
---

When writing a PR description:

1. Run \`git diff main...HEAD\` to see all changes on this branch
2. Write a description following this format:

## What
One sentence explaining what this PR does.

## Why
Brief context on why this change is needed

## Changes
- Bullet points of specific changes made
- Group related changes together
- Mention any files deleted or renamed
`})}),`
`,(0,n.jsxs)(i.p,{children:["The ",(0,n.jsx)(i.strong,{children:"name"})," identifies your skill. The ",(0,n.jsx)(i.strong,{children:"description"})," tells Claude when to use it — this is the matching criteria. Everything after the second set of dashes is the instructions Claude follows when the skill is activated."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./23910a9d33eb.png",alt:"SKILL.md for pr-description open in an editor, beside commit-message, debugging and documentation skill folders."})}),`
`,(0,n.jsx)(i.h2,{id:"testing-your-skill",children:"Testing Your Skill"}),`
`,(0,n.jsxs)(i.p,{children:["Claude Code watches your skills directories, so a new skill is available in the current session without a restart. If a new skill doesn't show up, run ",(0,n.jsx)(i.code,{children:"/reload-skills"}),". You can verify your skill is available by checking the available skills list."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./d0528266edd1.png",alt:'Claude Code Available Skills output, with skills such as "documentation", "debugging", pr-description and commit-message.'})}),`
`,(0,n.jsxs)(i.p,{children:["You should see your skill listed. To test it, commit some changes on a branch, because the skill's ",(0,n.jsx)(i.code,{children:"git diff"})," shows only committed work. If your default branch isn't ",(0,n.jsx)(i.code,{children:"main"}),`, update that command in the skill. Then say something like "write a PR description for my changes." Claude will indicate it's using the PR description skill, check your diff, and write a description following your template — same format every time.`]}),`
`,(0,n.jsx)(i.h2,{id:"how-skill-matching-works",children:"How Skill Matching Works"}),`
`,(0,n.jsxs)(i.p,{children:["When Claude Code starts, it scans several locations for skills but only loads the ",(0,n.jsx)(i.strong,{children:"name and description"}),", not the full content. This is an important detail."]}),`
`,(0,n.jsx)(i.p,{children:'When you send a request, Claude compares your message against the descriptions of all available skills. For example, "explain what this function does" would match a skill described as "explain code with visual diagrams" because the intent overlaps.'}),`
`,(0,n.jsxs)(i.p,{children:["Once a match is found, Claude reads the complete ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file and follows its instructions. A skill with only a name, description, and instructions (like ",(0,n.jsx)(i.code,{children:"pr-description"}),") loads without asking you. If a skill pre-approves tools or adds hooks, Claude Code may ask you to approve it first, depending on your permission mode. The video above and the image below show the approval step that Claude Code v2.1.19 removed for skills like ",(0,n.jsx)(i.code,{children:"pr-description"}),"."]}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./96c5355edb53.png",alt:'Frontmatter for a skill reviewing backend code for security issues and compliance mishaps, and "Use backend-review Skill?".'})}),`
`,(0,n.jsx)(i.h2,{id:"skill-priority",children:"Skill Priority"}),`
`,(0,n.jsx)(i.p,{children:"If you clone a repository that has a skill with the same name as one of your personal skills, which one wins? There's a clear priority order:"}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Enterprise"})," — managed settings, highest priority"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Personal"})," — your home directory (",(0,n.jsx)(i.code,{children:"~/.claude/skills"}),")"]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Project"})," — the ",(0,n.jsx)(i.code,{children:".claude/skills"})," directory inside a repository"]}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:[`This lets organizations enforce standards through enterprise skills while still allowing individual customization. If your company has an enterprise "code-review" skill and you create a personal "code-review" skill with the same name, the enterprise version takes precedence. Skills from installed plugins sit outside this order. They're namespaced as `,(0,n.jsx)(i.code,{children:"/plugin-name:skill-name"}),", so a plugin skill and another skill with the same name both load."]}),`
`,(0,n.jsx)(i.p,{children:'To avoid conflicts, use descriptive names. Instead of just "review," use something like "frontend-review" or "backend-review."'}),`
`,(0,n.jsx)(i.h2,{id:"updating-and-removing-skills",children:"Updating and Removing Skills"}),`
`,(0,n.jsxs)(i.p,{children:["To update a skill, edit its ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file. To remove one, delete its directory. Claude Code picks up the change in the current session, so you don't need to restart. If the change doesn't show up, run ",(0,n.jsx)(i.code,{children:"/reload-skills"}),"."]}),`
`,(0,n.jsx)(i.h2,{id:"lesson-reflection",children:"Lesson reflection"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"What's one task in your daily workflow that you could turn into a skill right now? What would the description look like?"}),`
`,(0,n.jsx)(i.li,{children:"How might the priority hierarchy affect your team's skill management strategy? Would you rely more on personal or project-level skills?"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"whats-next",children:"What's next"}),`
`,(0,n.jsxs)(i.p,{children:["In the next lesson, you'll learn about advanced configuration options including metadata fields, pre-approving tools with ",(0,n.jsx)(i.code,{children:"allowed-tools"}),", and how to structure larger skills using progressive disclosure and multi-file organization."]})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["CodeCommand","LessonVideo"];export{a as default};