# What are skills?

Spot instructions worth turning into skills, so Claude Code can handle those tasks more accurately.

3 minClaude Code

Watch

![](https://academy.claude.com/assets/v1/thumbnail.light-lzqcyhxd.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-f2wg51kz.png)

Embedded media: https://www.youtube-nocookie.com/embed/bjdBVZa66oU?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

What are skills? · 3 min

Correction: The video says slash commands require you to type them. Custom commands have been merged into skills, so Claude can run them on its own too. The words in brackets, at 2:17, correct what the video says.

Every time you explain your team's coding standards to Claude, you're repeating yourself. Every PR review, you re-describe how you want feedback structured. Every commit message, you remind Claude of your preferred format. And skills fix this.

A skill is a markdown file that teaches Claude how to do something once, and Claude applies that knowledge automatically whenever it's relevant. Agent skills are folders of instructions, scripts, and resources that agents can discover and use to do things more accurately and efficiently.

With Claude Code, we have the SKILL.md file. The description is how Claude decides whether to use the skill. When you ask Claude to review this PR, it matches your request against available skill descriptions and finds this one. Claude reads your request, compares it to all available skill descriptions, and activates the ones that match.

You can store skills in a few places depending on who needs them. Personal skills go in the home directory .claude/skills, and follow you across all your projects. These are your preferences, your commit message style, your documentation format, how you like code explained. Project skills go in the .claude/skills inside of the root directory of your repository. Anyone who clones the repository gets these skills automatically. This is where team standards live, like your company's brand guidelines, preferred fonts, and colors that you use for web design.

Claude Code has several ways to customize behavior. Skills are unique because they're automatic and task specific. CLAUDE.md files load into every conversation. If you want Claude to always use TypeScript strict mode, that goes in your CLAUDE.md file. Skills, on the other hand, load on demand when they match your request. It only loads in the name and description, so it doesn't fill up your entire context window. Your PR review checklist doesn't need to be in the context when you're debugging. It loads when you actually ask for a review.

[You can type /name to run a skill or a custom command, and Claude can also run either one] when it recognizes the situation. Skills work best for specialized knowledge that applies to specific tasks. Code review standards your team follows, commit message formats that you prefer, brand guidelines of your organization. If you find yourself explaining the same thing to Claude repeatedly, well, that's a skill waiting to be written.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=bjdBVZa66oU)

Was this helpful?

## Up next

- [![](https://academy.claude.com/assets/v1/thumbnail.light-os6jojba.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-o6rqr00h.png)

  Creating your first skill

  ·Tutorial·4 min

  ·Tutorial](https://academy.claude.com/tutorials/creating-your-first-skill)[Start Creating your first skill](https://academy.claude.com/tutorials/creating-your-first-skill)


## Video transcript

# What are skills?

Correction: The video says slash commands require you to type them. Custom commands have been merged into skills, so Claude can run them on its own too. The words in brackets, at 2:17, correct what the video says.

Every time you explain your team's coding standards to Claude, you're repeating yourself. Every PR review, you re-describe how you want feedback structured. Every commit message, you remind Claude of your preferred format. And skills fix this.

A skill is a markdown file that teaches Claude how to do something once, and Claude applies that knowledge automatically whenever it's relevant. Agent skills are folders of instructions, scripts, and resources that agents can discover and use to do things more accurately and efficiently.

With Claude Code, we have the SKILL.md file. The description is how Claude decides whether to use the skill. When you ask Claude to review this PR, it matches your request against available skill descriptions and finds this one. Claude reads your request, compares it to all available skill descriptions, and activates the ones that match.

You can store skills in a few places depending on who needs them. Personal skills go in the home directory .claude/skills, and follow you across all your projects. These are your preferences, your commit message style, your documentation format, how you like code explained. Project skills go in the .claude/skills inside of the root directory of your repository. Anyone who clones the repository gets these skills automatically. This is where team standards live, like your company's brand guidelines, preferred fonts, and colors that you use for web design.

Claude Code has several ways to customize behavior. Skills are unique because they're automatic and task specific. CLAUDE.md files load into every conversation. If you want Claude to always use TypeScript strict mode, that goes in your CLAUDE.md file. Skills, on the other hand, load on demand when they match your request. It only loads in the name and description, so it doesn't fill up your entire context window. Your PR review checklist doesn't need to be in the context when you're debugging. It loads when you actually ask for a review.

[You can type /name to run a skill or a custom command, and Claude can also run either one] when it recognizes the situation. Skills work best for specialized knowledge that applies to specific tasks. Code review standards your team follows, commit message formats that you prefer, brand guidelines of your organization. If you find yourself explaining the same thing to Claude repeatedly, well, that's a skill waiting to be written.

