Lesson 7 of 14 · The AI-native SDLC playbookParallel sessions and subagents

# Parallel sessions and subagents

Lesson 74 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-native-sdlc-playbook%2Fparallel-sessions-and-subagents)

One engineer can drive several streams of work at once.

A **parallel session** is another full Claude Code instance, working a separate task in its own Git worktree. Each session has its own conversation and context window. Claude can [message another session(opens in new tab)](https://code.claude.com/docs/en/cross-session-messaging), for example when a change affects that session's work. A message carries only the text Claude writes, not the conversation history or files.

**A [subagent(opens in new tab)](https://code.claude.com/docs/en/sub-agents)** runs inside a single session as a scoped helper with its own context window and tool limits and suits jobs that recur in multiple tasks, such as verifying the app runs as expected.

Parallel sessions raise the number of tasks an engineer can have in flight, while subagents keep each session focused on its own task. The engineer's job is steering and reviewing all of them.

## What changes[](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium" style="text-align:left">Traditional</th><th class="border-b border-strong p-sm text-left font-medium" style="text-align:left">AI-native</th></tr></thead><tbody><tr><td class="border-b p-sm" style="text-align:left">One engineer works one task at a time and spends a significant portion of their day/week on builds, tests, and reviews. Switching between tasks while waiting is possible, but the context switch is tiring enough that few people choose to.</td><td class="border-b p-sm" style="text-align:left">One engineer runs several Claude sessions at once, each in its own worktree on its own task. Repeated jobs become subagents with their own context and tool limits. The engineer's job shifts to orchestrating and, eventually, to building and monitoring loops.</td></tr></tbody></table>

## Getting started[](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)

- **Prerequisites**: The `CLAUDE.md`, since all sessions read the file. The feedback loop (**Stage 4: Test**) also helps here, because less supervision from the engineer is needed when a session can verify its own work.
- **Infrastructure**: A Git repository, since isolation comes from worktrees, and permission settings tuned so sessions are not waiting on approval prompts for commands the organization considers safe.

## How to execute it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)

1. The engineer splits the work into tasks that touch different files, using the plan from the plan mode play (**Stage 3: Build**) to see where the work is independent. Tasks that share files run in a single session, one after another.
2. Each parallel task gets its own worktree, for example `claude --worktree feature-auth` in one terminal and `claude --worktree fix-rate-limit` in another. A worktree is a separate checkout on its own branch, which stops sessions colliding on files. By default, `--worktree` starts from the remote's default branch, so a `plan.md` that isn't merged there will be missing. To start new worktrees from the current commit instead, [set `worktree.baseRef`(opens in new tab)](https://code.claude.com/docs/en/worktrees) to `"head"` in `.claude/settings.local.json`. Add that file to `.gitignore` so the setting stays personal. Then commit the plan and run the `--worktree` command from the repo's top folder.
3. Two or three sessions is a sensible starting point. The practical ceiling is how many streams one person can review properly, so add sessions only while review is keeping up.
4. Turn repeated jobs into subagents, as defined in Markdown files in `.claude/agents/`, each with a name, a description of when to use it, and the tools it may touch. Examples include a code simplifier that strips needless complexity after the main agent finishes, a verifier that runs the app and checks behavior, and a researcher that explores the codebase and reports back without flooding the main context. Check the definitions into Git so the whole team shares them.

## What it looks like[](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)

`.claude/agents/verifier.md`:

markdown

```
---

name: verifier
description: Runs the app and checks the change works before the session reports done
tools: Bash, Read

---
Start the app with make run. Exercise the changed behavior and the two
nearest neighboring flows. Report what you ran, what you saw, and any
behavior that does not match plan.md. Do not fix anything; report only.
```

## Governance considerations[](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)

More sessions means more output, so the controls have to come from configuration in the repo. Hooks and permission settings there apply to each `--worktree` session whose branch includes them. But a terminal session [started in a subfolder(opens in new tab)](https://code.claude.com/docs/en/permissions) can skip them. What a session does can be [logged and attributed(opens in new tab)](https://code.claude.com/docs/en/monitoring-usage) to the engineer who ran it.

## How to measure it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)

- **Leading indicator**: Concurrent sessions per engineer while review quality holds, counted from the OpenTelemetry export, and the share of the day spent steering rather than waiting.
- **Lagging indicator**: Changes merged per engineer per week read alongside the rework rate as determined per the PR history.

Was this helpful?
