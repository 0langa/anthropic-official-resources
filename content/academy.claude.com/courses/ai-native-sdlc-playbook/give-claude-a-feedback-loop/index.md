Lesson 8 of 14 · The AI-native SDLC playbookGive Claude a feedback loop

# Give Claude a feedback loop

Lesson 84 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-native-sdlc-playbook%2Fgive-claude-a-feedback-loop)

Always give Claude a way to verify its own work, whether tests, a build, or a screenshot diff. A session checks its own work and fixes its own mistakes before an engineer sees them.

The feedback loop should not be confused with a verifier subagent (**Stage 3: Build**). The feedback loop runs through the whole task as many times as the work requires. The verifier subagent, on the other hand, is one way to package the final check by running a fresh context window once the session believes the work is done. This way the verdict is not colored by the assumptions that produced the code.

## What changes[](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium" style="text-align:left">Traditional</th><th class="border-b border-strong p-sm text-left font-medium" style="text-align:left">AI-native</th></tr></thead><tbody><tr><td class="border-b p-sm" style="text-align:left">The signal that code works arrives late. CI minutes later, a tester days later, production weeks later. With an agent producing the code, a late signal means a person has to check all of its output, and that person becomes the bottleneck.</td><td class="border-b p-sm" style="text-align:left">The session is given a way to check its own work before a person sees it. Run the tests, run the build, take the screenshot. Claude iterates until the check passes, so what reaches the engineer has already passed it. Setting the loop up falls to the engineer running the session, and the steps below are written for them.</td></tr></tbody></table>

## Getting started[](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)

- **Prerequisites**: None.
- **Infrastructure**: A test suite and a build that run locally with one command each. For the UI work, a way for Claude to see the result is crucial, either a browser tool or a screenshot utility wired in via MCP.

## How to execute it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)

1. If checking the work today takes a sequence of commands and some environment knowledge, wrap it in a single target such as `make test` or `npm test` that exits non-zero on failure.
2. In the `CLAUDE.md`'s Commands section, list each command with an example of a healthy output.
3. State a target and make it quantifiable so Claude can check the work without asking you, for example: "All tests in `test_status.py` pass," "the screenshot matches the attached mock," or "the endpoint returns 200 with the new field."
4. For bug fixes, write the failing test first. Ask Claude to reproduce the bug as a test, run it, and confirm it fails for the reason you expect. Commit that test. Only then ask Claude to make it pass without editing the test, with the checks from the final step backing the restriction. A test that existed before the fix, and that the agent didn't rewrite, is proof the bug is gone.
5. For UI work, close the loop with a visual check. Give Claude a browser or screenshot tool, give it the mock, and let it iterate. Implement, screenshot, compare, and adjust. Two or three rounds is normal, and the result should improve with each one.
6. Make verification part of "done." The instruction lives in `CLAUDE.md`: "Run the tests before reporting a task complete, and show the output."
7. Finally, the loop itself needs protecting, because an agent fixing code must not be able to weaken the check on that code. A hook that blocks edits to test files during a fix task covers Claude's edit tools, but [shell commands can still change the files(opens in new tab)](https://code.claude.com/docs/en/hooks-guide). So also check the diff in review and reject any change to a test after the commit in step 4.

## What it looks like[](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)

`CLAUDE.md` verification block:

markdown

```
## Verifying your work

- Build: make build (must finish with "Build succeeded")
- Test: make test (all green; never skip or delete a failing test)
- Lint: make lint (zero warnings)

Run all three before reporting any task complete, and paste the output.
If a test fails, fix the code, not the test.
```

## Governance considerations[](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)

- **What is enforced**: Verification before a task is reported done, and the block on the agent editing test files during a fix, both implemented as hooks where the organization wants more than an instruction. Review is the check for test changes that the hook doesn't see.
- **What the evidence is**: The literal output of `make test`, the build log, or the screenshot diff that Claude ran and pasted, so the evidence comes from the toolchain.
- **Where it is logged**: In the session transcript, and in the PR's check run, where the reviewer and any later auditor can both see it. The OpenTelemetry export leaves out prompts, responses, and tool output by default. If the organization's observability stack needs that evidence too, review the [content logging settings(opens in new tab)](https://code.claude.com/docs/en/monitoring-usage), which can capture sensitive data and truncate long output.
- **Who approves**: The code owner reviewing the PR, who can concentrate on intent and risk because the mechanical evidence is already attached.

## How to measure it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)

- **Leading indicator**: First-pass CI success rate for agent-written changes, which the CI system already supports.
- **Lagging indicator**: Review time per PR (from the PR metadata), which should fall once the tests catch what reviewers used to catch, and the change failure rate from an incident tracker.

Was this helpful?
