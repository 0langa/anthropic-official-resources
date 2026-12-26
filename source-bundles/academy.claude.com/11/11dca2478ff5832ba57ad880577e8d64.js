import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t(),r=`# Troubleshooting skills

Correction: The video doesn't say that claude --debug writes to a log file, or that a clashing skill needs a new directory name. The words in brackets, at 1:40 and 2:23, correct what the video says.

When skills don't work, the problem usually falls into one of a few categories. The skill doesn't trigger, doesn't load, has conflicts, or fails at runtime. But, good news, most fixes are pretty straightforward. Here's some of them.

First thing we can do is try the AgentSkillsVerifier command. Depending on your operating system, installation steps will differ, but we recommend using uv as it's the easiest way to get it installed fast. Once installed, either navigate to your skill directory or run this command from anywhere.

Your skill exists, it passes the validator, but Claude isn't using it when expected. Hmm. Well, the cause is almost always the description. Claude uses semantic matching, so your request needs to overlap with the description's meaning. If there's not enough overlap... No match. Check your description against how you're phrasing requests. Add trigger phrases users would actually say. Test with variations. Help me profile this. Why is this slow? Make this faster. If any failed to trigger, add those keywords to your description.

If your skill doesn't appear when you ask Claude what skills are available, well, check these things. Skills must be in the right location with the right structure. The SKILL.md file must be inside of a named directory, not at a skills root. The file name must be exactly SKILL.md, all caps on the skill, lowercase md. Just crossing things off the list here, okay? Just crossing them off. Run claude --debug, [then open the newest log in ~/.claude/debug/ to see loading errors. Search it for your skill's directory name. The log doesn't list a file in the wrong place or with the wrong name]. Sometimes this will just solve the problem for you.

If Claude uses the wrong skill or seems confused, your descriptions are probably too similar. Make them distinct. Remember, being as specific as possible doesn't just help with Claude deciding when to use your skill, but not conflicting with other similar sounding skills.

If your personal skill is being ignored, an enterprise or higher priority skill might have the same name. So investigate that. If you see an enterprise code review and you also have a personal code review, well, the enterprise one will win every time. So your solution is to rename [your skill's directory] to something a little bit more distinct, [then update the name field to match]. Talk to your admin about the enterprise skill, but you'll have a better chance with number one probably.

Install the plugin but can't see its skills? Well, clear the cache. Restart Claude Code and reinstall. If skills still don't appear, the plugin structure just might be wrong. This is when the validator tool makes sense.

The skill loads but fails during execution. If your skill uses external packages, they must be installed. Add this info to your description. Scripts need execute permission. Use forward slashes everywhere, even on Windows.

So here's a quick checklist. Not triggering? Well, improve your description and trigger phrases. Not loading? Check your path, file name, YAML syntax. Wrong skill used? Make your descriptions a little bit more distinct. Are you being shadowed? Check the priority and rename if needed. Plugins are missing? Clear your cache and reinstall. Runtime failure? Check dependencies, permissions, and paths.
`;function i(t){let i={code:"code",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...e(),...t.components},{LessonVideo:a}=i;return a||o("LessonVideo",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(i.h2,{id:"troubleshooting-skills",children:"Troubleshooting skills"}),`
`,(0,n.jsx)(a,{youtubeId:"YBa1cwaG7is",title:"Troubleshooting skills",duration:"4 min",transcript:r,children:(0,n.jsxs)(i.p,{children:[`When skills don't work as expected, the problem usually falls into a few
predictable categories. This video walks through each one — from skills
that don't trigger to priority conflicts to runtime failures — and gives
you a systematic troubleshooting approach. You'll also learn about the
skills validator tool and how to use `,(0,n.jsx)(i.code,{children:"claude --debug"}),` to diagnose loading
issues.`]})}),`
`,(0,n.jsx)(i.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["Start with the ",(0,n.jsx)(i.strong,{children:"skills validator tool"})," — it catches structural problems before you spend time debugging other things"]}),`
`,(0,n.jsxs)(i.li,{children:["If a skill ",(0,n.jsx)(i.strong,{children:"doesn't trigger"}),", the cause is almost always the description — add trigger phrases that match how you actually phrase requests"]}),`
`,(0,n.jsxs)(i.li,{children:["If a skill ",(0,n.jsx)(i.strong,{children:"doesn't load"}),", check that ",(0,n.jsx)(i.code,{children:"SKILL.md"})," is inside a named directory (not at the skills root) and the file name is exactly ",(0,n.jsx)(i.code,{children:"SKILL.md"})]}),`
`,(0,n.jsxs)(i.li,{children:["If the ",(0,n.jsx)(i.strong,{children:"wrong skill gets used"}),", your descriptions are too similar — make them more distinct"]}),`
`,(0,n.jsxs)(i.li,{children:["For ",(0,n.jsx)(i.strong,{children:"runtime errors"}),", check dependencies, file permissions (",(0,n.jsx)(i.code,{children:"chmod +x"}),"), and path separators (use forward slashes everywhere)"]}),`
`]}),`
`,(0,n.jsx)(i.p,{children:"When skills don't work, the problem usually falls into one of a few categories: the skill doesn't trigger, doesn't load, has conflicts, or fails at runtime. The good news is that most fixes are pretty straightforward."}),`
`,(0,n.jsx)(i.h2,{id:"use-the-skills-validator",children:"Use the Skills Validator"}),`
`,(0,n.jsxs)(i.p,{children:["The first thing to try is the ",(0,n.jsx)(i.code,{children:"claude plugin validate"})," command. In your shell, run ",(0,n.jsx)(i.code,{children:"claude plugin validate ~/.claude/skills"})," for personal skills or ",(0,n.jsx)(i.code,{children:"claude plugin validate .claude/skills"})," for project skills. It requires Claude Code v2.1.233 or later."]}),`
`,(0,n.jsxs)(i.p,{children:["The validator finds ",(0,n.jsx)(i.code,{children:"SKILL.md"})," files whose frontmatter doesn't parse, so you catch that problem before you spend time debugging other things. The video above shows a separate verifier that you install with ",(0,n.jsx)(i.code,{children:"uv"}),"."]}),`
`,(0,n.jsx)(i.h2,{id:"skill-doesnt-trigger",children:"Skill Doesn't Trigger"}),`
`,(0,n.jsx)(i.p,{children:"Your skill exists and passes validation, but Claude isn't using it when you expect. The cause is almost always the description."}),`
`,(0,n.jsx)(i.p,{children:"Claude uses semantic matching, so your request needs to overlap with the description's meaning. If there's not enough overlap, no match. Here's what to do:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Check your description against how you're actually phrasing requests"}),`
`,(0,n.jsx)(i.li,{children:"Add trigger phrases users would actually say"}),`
`,(0,n.jsx)(i.li,{children:'Test with variations like "help me profile this," "why is this slow?", "make this faster"'}),`
`,(0,n.jsx)(i.li,{children:"If any variation fails to trigger, add those keywords to your description"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"skill-doesnt-load",children:"Skill Doesn't Load"}),`
`,(0,n.jsx)(i.p,{children:`If your skill doesn't appear when you ask Claude "what skills are available," check these structural requirements:`}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:["The ",(0,n.jsx)(i.code,{children:"SKILL.md"})," file must be inside a named directory, not at the skills root"]}),`
`,(0,n.jsxs)(i.li,{children:["The file name must be exactly ",(0,n.jsx)(i.code,{children:"SKILL.md"}),' — all caps on "SKILL", lowercase "md"']}),`
`]}),`
`,(0,n.jsxs)(i.p,{children:["Run ",(0,n.jsx)(i.code,{children:"claude --debug"}),", then open the newest log in ",(0,n.jsx)(i.code,{children:"~/.claude/debug/"})," to see loading errors. Search it for your skill's directory name. Sometimes this alone will point you straight to the problem. The log doesn't list a file that breaks either requirement above, so check both yourself."]}),`
`,(0,n.jsx)(i.h2,{id:"wrong-skill-gets-used",children:"Wrong Skill Gets Used"}),`
`,(0,n.jsx)(i.p,{children:"If Claude uses the wrong skill or seems confused between skills, your descriptions are probably too similar. Make them distinct. Being as specific as possible doesn't just help Claude decide when to use your skill — it also prevents conflicts with other similar-sounding skills."}),`
`,(0,n.jsx)(i.h2,{id:"skill-priority-conflicts",children:"Skill Priority Conflicts"}),`
`,(0,n.jsx)(i.p,{children:"If your personal skill is being ignored, an enterprise or higher-priority skill might have the same name. The image below ranks plugins last, but plugin skills are namespaced, so they load alongside a skill with the same name."}),`
`,(0,n.jsx)(i.p,{children:(0,n.jsx)(i.img,{src:"./75bd17ace918.png",alt:"The skill priority hierarchy — Enterprise highlighted above Personal, Project, and Plugins — alongside the managed-settings.json file name"})}),`
`,(0,n.jsx)(i.p,{children:`For example, if there's an enterprise "code-review" skill and you also have a personal "code-review" skill, the enterprise one wins every time. Your options:`}),`
`,(0,n.jsxs)(i.ol,{children:[`
`,(0,n.jsxs)(i.li,{children:["Rename your skill's directory to something more distinct, because skills with the same directory name conflict. Then update ",(0,n.jsx)(i.code,{children:"name"})," to match. Renaming is usually the easier path."]}),`
`,(0,n.jsx)(i.li,{children:"Talk to your admin about the enterprise skill"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"plugin-skills-not-appearing",children:"Plugin Skills Not Appearing"}),`
`,(0,n.jsxs)(i.p,{children:["Installed a plugin but can't see its skills? Run ",(0,n.jsx)(i.code,{children:"/plugin"})," and check that the plugin is listed and enabled under ",(0,n.jsx)(i.strong,{children:"Installed"}),", then read the ",(0,n.jsx)(i.strong,{children:"Errors"})," tab. If you installed it during this session, run ",(0,n.jsx)(i.code,{children:"/reload-plugins"}),"."]}),`
`,(0,n.jsxs)(i.p,{children:["If skills still don't appear after that, the plugin structure might be wrong. Skills load from a ",(0,n.jsx)(i.code,{children:"skills/"})," directory at the plugin root, not from inside ",(0,n.jsx)(i.code,{children:".claude-plugin/"}),". In your shell, run ",(0,n.jsx)(i.code,{children:"claude plugin validate"})," on the plugin's directory to check its manifest and the frontmatter of each skill."]}),`
`,(0,n.jsx)(i.h2,{id:"runtime-errors",children:"Runtime Errors"}),`
`,(0,n.jsx)(i.p,{children:"The skill loads but fails during execution. A few common causes:"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Missing dependencies:"})," If your skill uses external packages, they must be installed. Add dependency info to your skill description so Claude knows what's needed."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Permission issues:"})," Scripts need execute permission. Run ",(0,n.jsx)(i.code,{children:"chmod +x"})," on any scripts your skill references."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Path separators:"})," Use forward slashes everywhere, even on Windows."]}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"quick-troubleshooting-checklist",children:"Quick Troubleshooting Checklist"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Not triggering?"})," Check your YAML syntax, then improve your description and add trigger phrases."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Not loading?"})," Check your path and file name."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Wrong skill used?"})," Make descriptions more distinct from each other."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Being shadowed?"})," Check the priority hierarchy and rename if needed."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Plugin skills missing?"})," Check ",(0,n.jsx)(i.code,{children:"/plugin"})," for errors, then run ",(0,n.jsx)(i.code,{children:"/reload-plugins"}),"."]}),`
`,(0,n.jsxs)(i.li,{children:[(0,n.jsx)(i.strong,{children:"Runtime failure?"})," Check dependencies, permissions, and paths."]}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"lesson-reflection",children:"Lesson reflection"}),`
`,(0,n.jsxs)(i.ul,{children:[`
`,(0,n.jsx)(i.li,{children:"Have you encountered any of these troubleshooting scenarios in your own work? Which fix would have saved you the most time?"}),`
`,(0,n.jsx)(i.li,{children:"How would you set up a process to validate skills before sharing them with your team?"}),`
`]}),`
`,(0,n.jsx)(i.h2,{id:"course-wrap-up",children:"Course wrap-up"}),`
`,(0,n.jsx)(i.p,{children:"Congratulations on completing Introduction to Agent Skills! You've learned how to create, configure, share, and troubleshoot skills in Claude Code. As you start building skills for your own workflows, remember that the best skills come from real pain points — start with the instructions you find yourself repeating most often."})]})}function a(t={}){let{wrapper:r}={...e(),...t.components};return r?(0,n.jsx)(r,{...t,children:(0,n.jsx)(i,{...t})}):i(t)}function o(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}a.uses=["LessonVideo"];export{a as default};