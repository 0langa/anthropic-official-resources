Lesson 6 of 14 · The AI-native SDLC playbookSkills as institutional knowledge

# Skills as institutional knowledge

Lesson 65 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fai-native-sdlc-playbook%2Fskills-as-institutional-knowledge)

Skills are how an organization makes its institutional knowledge operational. The instructions are explicit, version controlled, applied broadly, and updated centrally when policy changes. The rule of thumb: write a skill for institutional knowledge that must be applied consistently; don't write a skill [for components that belong(opens in new tab)](https://claude.com/blog/steering-claude-code-skills-hooks-rules-subagents-and-more) in `CLAUDE.md` or a prompt.

## Getting started[](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)

- **Prerequisites**: None required. Having a `CLAUDE.md` helps, because it keeps the agent's working knowledge in the repo, but a skill does not depend on it.
- **Infrastructure**: One policy with a named owner and a written source of truth.

## How to execute it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)

1. Pick one piece of knowledge that is enforced inconsistently today. This could be a security standard, an API design convention, or a brand rule.
2. Write it as a skill, a folder containing a `SKILL.md` whose frontmatter says when it triggers and whose body says what to do. An engineer writes it from the policy owner's source of truth, using Claude to help.
3. Put the skill in the repo at `.claude/skills/<name>/` so it ships with the code, or distribute it organization-wide through a plugin.
4. Test that the skill triggers. Ask Claude to do the relevant task in different ways and confirm the skill loads each time.
5. When the policy changes, change the skill and have the policy owner sign off on the change.
6. Engineers get the new version when they pull the repo. For a plugin, release a new version and have an admin turn on [auto-update(opens in new tab)](https://code.claude.com/docs/en/plugins/host-marketplace). It is off by default for a marketplace you host.

## What it looks like[](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)

`.claude/skills/secure-api-review/SKILL.md`:

markdown

```
---
name: secure-api-review
description: Apply the API security standard. Use whenever creating or
  modifying an external-facing endpoint, reviewing API code, or
  generating an OpenAPI spec.
---
# Secure API review
When you create or change an API endpoint:
1. Authentication: every endpoint requires the gateway JWT;
   no anonymous routes outside /health.
2. Input validation: validate request bodies against the OpenAPI
   schema and reject unknown fields.
3. Audit: every state-changing endpoint emits an audit event with
   actor, action, entity and timestamp.
4. Data classification: fields tagged pii in the schema must never
   appear in logs or error messages.
Run scripts/check-endpoints.sh and include its output in your summary.
```

## Governance considerations[](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)

A skill is a control, though an advisory one. It makes Claude likely to apply the policy while the code is written, and nothing forces a session to comply with it. A policy that must always hold needs something deterministic behind the skill, such as a hook that blocks the action or a review pass that re-checks the policy at the PR. The skill makes violations rare and the hook makes them close to impossible. The hook catches a violation at the edit, and the same check on the pull request catches anything that reached the branch another way. Skill invocations are logged in session traces, and the policy owner reviews skill changes like code.

## How to measure it[](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)

- **Leading indicator**: Time from the policy owner approving a policy change to the updated skill merging, taken from the PR on the skill folder.
- **Lagging indicator**: PR review findings that cite the policy, which should fall toward zero once the skill is applying the policy while the code is written. Where the findings don't fall toward zero, either the skill isn't triggering or its text has drifted from the official policy.

## Hooks as build-time guardrails[](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)

A skill is an advisory control, while a hook is the deterministic layer behind it. Most of Claude's actions are file edits and shell commands during implementation, so the build phase is where hooks can end up firing most often.

Build-phase hooks can:

- Block edits to protected paths such as generated classes or a frozen package
- Run the formatter and linter after file edits so drift never accumulates
- Keep credentials out of the diff
- Back any skill whose policy has to hold without exception

A hook runs on each action that matches it, so build-phase hooks should be fast and scoped to the file that changed. Heavier checks such as the full test suite belong at the commit or the PR.

This is the hook behind rule 4 of the `secure-api-review` skill shown earlier on this page. The repo is an insurer's, and its endpoint files live in `claims-api/routes/`. After each edit to one of those files, the hook runs `scripts/check-endpoints.sh`, the script at the repo root that the skill already names. That script fails when a field tagged `pii` in the OpenAPI schema reaches a log call or a raised error.

The hook is registered in `.claude/settings.json`. The empty `args` list makes Claude Code run the script directly instead of through a shell:

json

```
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command",
            "command": "${CLAUDE_PROJECT_DIR}/.claude/hooks/api-policy.sh",
            "args": [] }
        ]
      }
    ]
  }
}
```

On Windows outside WSL, `api-policy.sh` can't start, so the hook checks no edits.

In the terminal, start Claude Code at the repo root. A session that [starts in a subfolder(opens in new tab)](https://code.claude.com/docs/en/permissions), or moves to one with `/cd`, can skip this hook with no warning.

The hook needs `jq`. If `jq` is missing or fails, it tells Claude that the edit was not checked. Save the script as `.claude/hooks/api-policy.sh` and make it executable with `chmod +x`:

bash

```
#!/bin/bash
# Backs rule 4 of the secure-api-review skill with the same script the skill runs.
file=$(jq -er '.tool_input.file_path') || {
  echo "API policy hook: jq is missing or failed, so this edit was not checked." >&2
  exit 2
}
case "$file" in
  */claims-api/routes/*.py) ;;                   # an endpoint, in the repo or a worktree
  *) exit 0 ;;                                   # not an endpoint
esac
cd "${file%/claims-api/routes/*}" || exit 2      # the checkout that holds the file
if ! found=$("$CLAUDE_PROJECT_DIR"/scripts/check-endpoints.sh "${file#"$PWD"/}"); then
  echo "secure-api-review rule 4: a pii field reaches a log or an error message." >&2
  echo "$found" >&2
  exit 2
fi
```

A hook that runs after an edit cannot undo it, so exit code 2 puts the script's message in front of Claude, which can then fix the line. After an edit that logs a customer's name, this is the message Claude sees from the script:

text

```
secure-api-review rule 4: a pii field reaches a log or an error message.
claims-api/routes/status.py:10: policy_holder_name
```

An `Edit|Write` hook does not fire when a shell command rewrites the file. For that reason, the same script also runs as a required check on every pull request:

yaml

```
name: API policy
on: pull_request
jobs:
  check-endpoints:          # a required check in branch protection
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: scripts/check-endpoints.sh claims-api/routes/*.py
```

A hook that asks a human for approval belongs with the gates in **Stage 5: Deploy**, because an approval prompt during the build puts a person back on the critical path of all the sessions running in parallel.

Was this helpful?
