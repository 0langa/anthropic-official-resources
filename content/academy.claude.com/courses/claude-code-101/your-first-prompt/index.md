Lesson 4 of 12 · Claude Code 101Your first prompt

# Your first prompt

Lesson 46 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-code-101%2Fyour-first-prompt)

Embedded media: https://www.youtube-nocookie.com/embed/gbetp6D7J\_Q?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

Your first prompt

SummaryTranscript

You talk to Claude Code like you would any AI assistant. When entering your
prompt, here are some things to consider that can both protect you and make
things easier.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=gbetp6D7J_Q)


Permission modes and plan mode have changed since this video was recorded.
Terminal sessions start in auto mode by default, so Claude edits files and
runs most commands without asking. To follow along in plan mode, run
`claude --permission-mode plan`. Commands that Claude runs while planning can
still change your files.

## Choosing a Permission Mode[](https://academy.claude.com/courses/claude-code-101/your-first-prompt)

You can choose how much oversight to keep while Claude works. Terminal sessions [start in auto mode(opens in new tab)](https://code.claude.com/docs/en/permission-modes) by default. Press `Shift + Tab` to cycle between modes.

- **Manual mode:** Claude asks permission before it edits a file or runs a command, apart from a built-in set of read-only commands like `ls` and `git status`.
- **Accept edits mode:** File edits and common filesystem commands like `mkdir`, `cp`, and `rm` are automatically approved. On your computer, other commands ask as they do in manual mode. In most cloud sessions, such as Claude Code on the web, [most commands run without asking(opens in new tab)](https://code.claude.com/docs/en/desktop).
- **Auto mode:** Claude works without routine permission prompts while a background safety check screens most actions; when something is blocked, Claude usually finds a safer approach or asks you for the go-ahead.

There's no right or wrong answer — it's whatever you're comfortable with.

![Claude Code in accept edits mode, reading files and working through a task](https://academy.claude.com/assets/media/03c5a203be29e0bc03bd7b3fd14794232c15a9a6e1ecf583dcf6372ead0afab5.jpg)

## Plan Mode[](https://academy.claude.com/courses/claude-code-101/your-first-prompt)

Within the `Shift + Tab` menu is **Plan Mode**. Plan mode takes your prompt, then reads files and runs shell commands to analyze your codebase and research your suggested implementation. Claude is told not to edit your source files. It will ask clarifying questions along the way, then return a detailed plan it can execute. By default, where auto mode is available, [shell commands(opens in new tab)](https://code.claude.com/docs/en/permission-modes) that pass its safety check run without asking.

Plan mode is great for planning complex changes or doing a safe code review. Many times you'll be asking Claude to handle multi-step implementations toward a feature, and this is exactly where Plan Mode excels.

![Claude Code with plan mode on, showing the status bar indicator](https://academy.claude.com/assets/media/35c731fbc7684c11b8586a029ca4424037845a4f9c37c5cbd5fdb23a088dd530.jpg)

## Example: Add a Dark Mode Toggle[](https://academy.claude.com/courses/claude-code-101/your-first-prompt)

Let's walk through an example. Say you have an application that needs a dark mode toggle. Open the root directory of your project and run `claude`. Press `Shift + Tab` until the status bar shows `plan mode on`, then write a prompt like:

My app needs a dark mode implemented across the entire app. Can you create a toggle switch on the header that allows a user to toggle between light mode and dark mode? I need you to find a good contrast color that works based on my existing light theme.



Open in Claude Code

![Entering the dark mode prompt in Claude Code with plan mode enabled](https://academy.claude.com/assets/media/1ce2a4dba2481bee8c10eab409ac797f7ac5df3a7a5fc75541fb25b564e18cb5.jpg)

Let Claude plan it out. After reviewing the plan, if it looks good, accept it and let Claude work through it — depending on your permission mode, it may check in with you along the way. At the end, you can see exactly what Claude did and how it reached its conclusions.

## Try it now[](https://academy.claude.com/courses/claude-code-101/your-first-prompt)

Open a project you know well and run `claude`. Press `Shift + Tab` until the status bar shows `plan mode on`, then ask for one small change you'd make anyway. Before you accept the plan, check it: does it name the files you expected? If not, tell Claude what it missed and read the new plan.

## Recap[](https://academy.claude.com/courses/claude-code-101/your-first-prompt)

When using Claude Code, try to be as descriptive as possible with your prompt. If you want to stay in the loop at every step, you can. Use Plan Mode to let Claude dig into the details of what you want to achieve before executing on any code.

Was this helpful?


## Video transcript

# Your first prompt

Correction: The video says Auto Accept mode asks before every command. It doesn't. The words in brackets, at 0:26, correct what the video says. At 0:43, the video also says plan mode uses read-only tools. Plan mode isn't limited to those. By default, other commands and some edits run without asking once auto mode's safety check approves them.

You talk to Claude Code like you would talk to any AI assistant. When entering your prompt, here are some things that you can consider that can both protect and make things easier for you.

You can choose whether Claude auto accepts every file change it suggests or require it to ask you for explicit permission each time. With Shift plus Tab, you can cycle between both modes. In Auto Accept mode, it will automatically approve an edit or creation of a file, [and common filesystem commands like mkdir, cp, and rm. On your computer, it still asks for other commands, apart from a built-in set of read-only ones like ls and git status]. There isn't a right or wrong way. It's just whatever you feel the most comfortable with.

Within this shift tab menu is the plan mode. Plan mode takes your prompt and uses read-only tools to analyze your code base and do research on your suggested implementation. [Correction: Plan mode isn't limited to read-only tools. By default, other commands and some edits run without asking once auto mode's safety check approves them.] It will also ask you questions on items that it wants clarification on. It then returns to you a long detailed plan that it can execute on in more detail. Plan mode works great for planning complex changes or doing a safe code review. A lot of the time, you're asking Claude to do multi-step implementations towards a feature, and this is exactly what plan mode excels at.

So, why don't we give it a try? I have an application here that desperately needs a dark mode toggle. So I'm going to use Claude Code to implement this for me. So I'm in the root directory of my project. I'm going to hit the shift tab a couple times to go into plan mode. Then let's write out the prompt. My app needs a dark mode implemented across the entire app. Can you create a toggle switch on the header that allows user to toggle between light mode and dark mode? I need you to find a good contrast color that works based on my existing light theme.

And, let's let Claude plan this out. And after reviewing, I think it looks pretty good. At the end of all this, we can see explicitly what Claude did and how it came to its conclusion. And, the dark mode is looking pretty good. Awesome.

When using Claude Code, try to be as descriptive as possible with your prompt. If you want to stay in the loop at every step, you can do that. Use plan mode to let Claude get a little bit more in the nitty gritty with what you want to achieve before executing on that plan.

