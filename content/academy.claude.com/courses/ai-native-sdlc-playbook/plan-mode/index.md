Lesson 4 of 14 · The AI-native SDLC playbookClaude Code plan mode as the default starting point

# Claude Code plan mode as the default starting point

Lesson 46 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-native-sdlc-playbook%2Fplan-mode)

Engineers start Claude Code sessions in plan mode, give Claude the approved `spec.md` from **Stage 2: Design**, and let it interview them, iterating on the plan until they are happy with it.

## What changes[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium" style="text-align:left">Traditional</th><th class="border-b border-strong p-sm text-left font-medium" style="text-align:left">AI-native</th></tr></thead><tbody><tr><td class="border-b p-sm" style="text-align:left">An engineer reads the design and starts writing code. How the change will be made, down to which files and which tests, stays in the engineer's head or at best in a ticket comment. Nobody else can review it. The first thing a reviewer sees is the finished diff, and by then rework is slow.</td><td class="border-b p-sm" style="text-align:left">Work starts with a written plan that Claude produces in plan mode, where it reads the codebase and is told not to make changes. The engineer corrects the plan before code is written, and the approved version is committed as <code class="cds-inline-code">plan.md</code> for later stages to check against.</td></tr></tbody></table>

## Getting started[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

- **Prerequisites**: The intent artifact (`intent.md` or `spec.md`) if one exists, and the `CLAUDE.md` file helps.
- **Infrastructure**: Claude Code with access to the repository.

## How to execute it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

1. The engineer starts the session in plan mode with Claude.
2. The engineer gives Claude the `intent.md` and the `spec.md` and asks for an implementation plan that names the files that change, the order of the work, and the tests that prove it.
3. Interrogate the plan by asking what the change could break, which step is most risky, and what other options Claude chose not to do.
4. Iterate until an engineer who has never seen the conversation could implement the change from the plan alone.
5. Commit the approved plan as `plan.md`. The plan joins the audit trail, and the PR review play (**Stage 5: Deploy**) checks the eventual diff against it.
6. Accept the plan and let Claude implement. With a solid plan, the implementation is often a single pass.
7. When implementation departs from the plan, update `plan.md` in the same commit. Consider using a hook to enforce synchronization between the two.

## What it looks like[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

The plan below is for a change at an insurer: a panel in the customer portal that shows the status of a claim. The panel calls the portal's backend, `claims-api`, which reads from `claims-core`, an older internal system.

`plan.md`:

markdown

```
# Plan: claims status self-service (from intent.md and spec.md)

## Files that change

portal/src/claims/StatusPanel.tsx (new), claims-api/routes/status.py, claims-api/tests/test_status.py

## Order of work

1. Add the status endpoint behind existing auth (R1, R2, R3).
2. Panel against the endpoint, with the 60-second cache (R1, R4).
3. Wire into the portal nav.

## Risks

The claims-core API rate-limits at 50 rps; the panel must cache (spec concern 3).

## Proof

test_status.py covers the four claim states (R2) and fails on any extra field (R3); screenshot matches the approved mock.
```

R1 to R4 are the numbered requirements in `spec.md`, and concern 3 is a risk that `spec.md` flagged. Because the plan cites them, a reviewer can check the plan against the spec line by line.

## Governance considerations[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

Design review happens before any code is generated, when changing course is still a matter of editing a document. Plan mode supports this: Until the engineer accepts the plan, Claude usually needs approval to edit a file. [Shell commands can still change files(opens in new tab)](https://code.claude.com/docs/en/permission-modes) during planning, and where auto mode is available, a classifier reviews them by default instead of the engineer. Both checks can be skipped in terminal sessions where [bypass permissions mode(opens in new tab)](https://code.claude.com/docs/en/permission-modes) is available. If you rely on this control, turn that mode off and set [`useAutoModeDuringPlan`(opens in new tab)](https://code.claude.com/docs/en/settings-reference) to `false` in managed settings. The plan and its revisions are logged along with who accepted it. Routine changes are approved by the engineer, and anything the organization classes as higher risk goes to a tech lead or architect.

## How to measure it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

- **Leading indicator**: Share of changes that merge from the first implementation pass, and time from plan approval to merged PR with the required data within the PR metadata.
- **Lagging indicator**: Rework cycles per change, again from the PR metadata, and how often the merged diff still matches the committed `plan.md`.

## Claude Code in auto mode[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

Claude Code can also run in [auto mode(opens in new tab)](https://www.anthropic.com/engineering/claude-code-auto-mode), where the engineer iterates on and approves the plan, and Claude then applies each change without a per-edit prompt. As the guardrails from the later plays mature (a tuned `CLAUDE.md`, skills that encode policy, hooks that block unsafe actions, and a test suite Claude can run), auto mode becomes the right fit for routine work: a tight `spec.md`, a small blast radius, and code the tests already cover. Interactive terminal and VS Code sessions [start in auto mode(opens in new tab)](https://code.claude.com/docs/en/permission-modes) by default, so choose another mode until those guardrails are in place.

The shift is now away from the user watching the agent make the edits and reviewing actions, toward the review of artifacts after longer autonomous sessions. Auto mode further enables parallelism across individuals and the team when used with worktrees and is fundamental to running the SDLC autonomously and closing the loop as described in **Stage 6: Maintain**.

## Legacy systems and the source of truth[](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)

Existing SDLC processes likely already track artifacts, just not in Markdown files. Work items may be in Jira, requirements in a tool with regulatory traceability built in, designs in Figma, and change approvals with a change board. Those systems are hard to displace because auditors and regulators already accept them and other teams depend on them, so the AI-native SDLC has to fit around what exists. For each artifact the process produces, one system should be named the source of truth and the others hold a copy or a link.

You can set up the configurations below to have one source of truth with the choice differing per artifact:

- **The repo as the source of truth.** The Markdown artifacts are the authoritative record, and the legacy system references files within commits. This can be one of the cleanest configurations for engineering-led organizations as all records live in one tool with one timestamp authority.
- **The legacy system is the truth.** Jira, ServiceNow, or the requirements tool holds the authoritative record, and the Markdown artifacts are working copies. Claude reads the record at the start of the session and writes the outcome back through a Model Context Protocol (MCP) connector in the same session that produced the spec or the plan.
- **Linkage as the minimum bar.** All artifacts note the record ID, and all legacy records contain the commit SHA of the Markdown file. The linkage option is a good place to start when transitioning to the AI-native SDLC as there are two sources of truth.

Both the legacy system and the AI-native Markdown-first system can coexist so long as there is a link between the two or one is declared the source of truth.

Was this helpful?
