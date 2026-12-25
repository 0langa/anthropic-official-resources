Lesson 4 of 9 · Claude Code in actionPermission modes

# Permission modes

Lesson 45 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-code-in-action%2Fpermission-modes)

Embedded media: https://www.youtube-nocookie.com/embed/IS6larFJBK8?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

Permission modes

Permission modes let you decide once what Claude is allowed to run without
stopping to ask you. Instead of approving every action one prompt at a
time, you pick a mode that matches the job and let Claude work at the level
of trust you're comfortable with.

You've already met a few of these modes. Hit shift-tab to
cycle through them: manual, accept edits, plan, and auto. The first three
cover the
everyday, hands-on work. The rest of the modes are where hands-off Claude
Code really lives, and the one to reach for there is auto.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=IS6larFJBK8)

## The six permission modes[](https://academy.claude.com/courses/claude-code-in-action/permission-modes)

Here's the full set. Each mode draws a different line between what runs freely and what needs your sign-off.

- **Manual** runs file reads inside your working directories and [some other actions(opens in new tab)](https://code.claude.com/docs/en/tools-reference) without prompting. See [which actions need approval(opens in new tab)](https://code.claude.com/docs/en/permissions).
- **Accept edits** runs reads, file edits, and common file system bash commands without asking (in most cloud sessions, [most other shell commands too(opens in new tab)](https://code.claude.com/docs/en/desktop)). This is for iterating on code that you review after the fact.
- **Plan** tells Claude to research and propose changes without making them. Reads run freely, and when auto mode is available, auto's classifier reviews the commands Claude runs to explore and lets the approved ones run without a prompt.
- **Auto** accepts everything, with a separate classifier model reviewing most actions before they run.
- **Don't ask** allows file reads inside your working directories and pre-approved tools. Anything that would prompt is usually auto-denied, though what a session loads, such as a [mod(opens in new tab)](https://code.claude.com/docs/en/permissions), a [skill(opens in new tab)](https://code.claude.com/docs/en/skills), or a [subagent with its own mode(opens in new tab)](https://code.claude.com/docs/en/sub-agents), can still let some actions run.
- **Bypass permissions** skips permission prompts, apart from a few actions that no mode approves on its own. This is the equivalent of the dangerously-skip-permissions flag. Only run it inside an isolated container or virtual machine.

## Cycling with shift-tab[](https://academy.claude.com/courses/claude-code-in-action/permission-modes)

You don't need to memorize a command for each mode. Press shift-tab to cycle through the everyday ones: manual, accept edits, plan, and auto. An interactive terminal session starts in auto by default. The status bar at the bottom always shows which mode you're currently in, so you can glance down and check it. The mode sets the baseline, and [permission rules(opens in new tab)](https://code.claude.com/docs/en/permissions) in your settings still allow or block specific tools, even in manual.

## How auto mode works[](https://academy.claude.com/courses/claude-code-in-action/permission-modes)

Auto is the hands-off mode. Claude runs on its own, but before most actions execute, a separate classifier model reviews them. The classifier guards intent. It's watching for moves that escalate beyond what you actually asked for.

Here's the kind of thing it's designed to block:

- Production deploys and migrations
- Force pushing, or piping downloaded code straight into a shell
- Sending sensitive data to external endpoints
- Irreversibly destroying files that existed before the session

And it waves through the everyday work: local edits in your project, installing dependencies from your lock file, read-only requests, and pushing to any branch of the repository you're working in, including the default branch. The exception is any other branch whose name marks it as a deploy target, such as `production` or `gh-pages`. The classifier judges a push there on its own terms.

## What the classifier can't do[](https://academy.claude.com/courses/claude-code-in-action/permission-modes)

The classifier checks intent, not correctness. It won't catch whether the code actually works. So if you ask Claude to refactor authentication and it writes broken authentication, the classifier waves it through, because broken isn't dangerous.

That's why you pair auto mode with a stop hook that runs your tests. The two work together:

- Auto mode watches what Claude is *trying* to do while it runs.
- The stop hook confirms the code actually runs once Claude finishes.

One guards intent before most actions, the other guards correctness after. Auto mode's guardrails are still evolving, so check the docs for the current block and allow lists.

## Don't ask, for unattended runs[](https://academy.claude.com/courses/claude-code-in-action/permission-modes)

Don't ask is the right move when no human is around to approve prompts: CI pipelines, scheduled scripts, overnight batches. Claude still runs what needs no approval in Manual mode, such as file reads inside your working directories, plus the tools you pre-approved. Anything that would otherwise prompt is usually auto-denied. What a session loads, such as an [installed mod(opens in new tab)](https://code.claude.com/docs/en/permissions) or a [subagent with its own mode(opens in new tab)](https://code.claude.com/docs/en/sub-agents), can still let some actions run. Your pipeline keeps moving instead of hanging on an approval no one is there to give.

Don't ask isn't in the shift-tab cycle. Turn it on when you start Claude Code:

`claude --permission-mode dontAsk`

Cloud sessions ignore a `dontAsk` default in your settings files, so check [how cloud scheduled tasks handle permission prompts(opens in new tab)](https://code.claude.com/docs/en/routines) before you schedule one.

## Match the mode to the job[](https://academy.claude.com/courses/claude-code-in-action/permission-modes)

There are several permission modes, and you reach the everyday ones by cycling shift-tab. To sum it up:

- **Auto** is the hands-off mode. The classifier checks intent before most actions, and a stop hook checks correctness after.
- **Don't ask** covers unattended pipelines where no one is there to approve.
- **Bypass permissions** belongs only inside isolated containers and VMs.

Pick the mode that fits what you're doing, and let Claude run at that level.

Was this helpful?
