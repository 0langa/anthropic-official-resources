Lesson 8 of 9 · Claude Code in actionTrust it: Verifying unsupervised runs

# Trust it: Verifying unsupervised runs

Lesson 85 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-code-in-action%2Ftrust-it-verifying-unsupervised-runs)

Embedded media: https://www.youtube-nocookie.com/embed/sXonYL7kAoc?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

Trust it: Verifying unsupervised runs

You handed Claude a task and let it run without watching every step. Now it
says it's done. Before you ship that work, you need a way to check
something you didn't even supervise. That check is what makes hands-off
Claude Code safe to rely on.

The idea here is simple: verify in proportion to how much rope you gave the
run. If you watched the messages scroll by in a short session, a quick
glance is enough. But an unattended run, or a job that fired in continuous
integration with nobody in the loop, needs a real check. No one saw what
happened, so you have to reconstruct it after the fact.

Here's a way to picture it. The less you watched, the more you verify.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=sXonYL7kAoc)

## Keep unattended runs in auto mode[](https://academy.claude.com/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs)

When a run goes unattended at work, keep it in auto mode rather than bypass permissions. In auto mode, the classifier still reviews most actions for danger. That's a safety net worth keeping, and it needs a [recent Claude Code version(opens in new tab)](https://code.claude.com/docs/en/auto-mode-classifier-billing) wherever the run happens.

But be clear about what that net does and doesn't do. The classifier never judges whether the code is actually correct. It only flags dangerous actions. So your verification bar stays exactly where it was. Set that bar based on how unsupervised the run was.

## Start with the diff, not the summary[](https://academy.claude.com/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs)

Don't start with Claude's summary of what it did. Start with the diff itself.

1. Run `/code-review` to walk the changes and flag issues.
2. Then put your own eyes on the diff. Plain `git diff` skips new files and anything already staged or committed. So run `git diff <commit>` with the commit Claude started from. Next, run `git status` and open any new files it lists.

The trap is a tidy summary that reads perfectly fine, while the actual diff touched a file you honestly didn't expect it to touch. The summary won't tell you that. The diff will.

So read what changed. Read the files that were part of the plan first, then look for anything outside it. A clean write-up is not proof of clean code.

## Turn tests into a gate, not a promise[](https://academy.claude.com/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs)

The real gate on an unsupervised run is whether the tests passed, and whether Claude actually ran them or only claimed that it did. Don't leave that to trust. Wire it as a hook so Claude can't skip it.

A couple of hooks do the job:

- A **stop hook** that runs your tests and refuses to end the turn on a failure.
- A **post-tool-use hook** that lints and type checks after every edit.

The key detail is the exit code. A hook that exits with `exit 2` feeds the failure straight back to Claude. Claude reads that failure and fixes it without you asking. Best of all, the check fires whether or not you remember to ask for it.

Watch for two common gaps. The `--bare` flag skips your hooks, so leave it off these runs. And `exit 2` can let Claude stop when a test reports a missing file. So have the stop hook [block with JSON(opens in new tab)](https://code.claude.com/docs/en/hooks) instead, print nothing else, and exit 0.

## Get a cold second opinion[](https://academy.claude.com/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs)

The sub-agent code review you'd run before a pull request works here too. Point it at an unsupervised run.

Open a fresh session or sub-agent and have it review the changed code with no memory of how the code was built. Because it has no stake in the approach, it catches the things the original run talked itself past. A second reviewer with fresh eyes finds what the author rationalized away.

## Putting it together[](https://academy.claude.com/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs)

Make the check as serious as the run was unsupervised:

- Read the diff yourself.
- Turn the tests into a hook that gates the turn.
- Verify headless runs by their JSON result and exit code.
- Get a cold second opinion on anything that matters.

Do that, and "Claude did it while I wasn't looking" no longer takes faith.

Was this helpful?
