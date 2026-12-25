Lesson 6 of 9 · Claude Code in actionScheduled tasks and headless

# Scheduled tasks and headless

Lesson 67 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-code-in-action%2Froutines-and-headless)

Embedded media: https://www.youtube-nocookie.com/embed/7u366zBuUTM?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

Scheduled tasks and headless

Once you trust Claude to do a task, the next move is to stop doing it by
hand. If it's the same prompt on a recurring trigger, you shouldn't have to
sit there and kick it off yourself every time. This lesson covers two ways
to hand that work off: cloud scheduled tasks (formerly called routines),
where you build nothing, and headless mode, where you get full control from
your own scripts.

Think of it as a spectrum. On one end you have cloud scheduled tasks that
run on Anthropic's managed infrastructure. On the other end you have
headless mode and the Agent SDK, which run Claude Code from your own code.
Let's start with the end where you build the least.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=7u366zBuUTM)

## Scheduled tasks: a saved prompt that runs in the cloud[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

A cloud scheduled task is the most direct way to automate repeat work. There's no script and no server. It bundles three things: a prompt, the repository it works on, and any connectors it needs. Then it runs that bundle in the cloud whenever it's triggered.

The key part is that the infrastructure is Anthropic's. There's no machine of yours staying on overnight, and there's no workflow file for you to maintain. You describe the job once and it just runs.

A scheduled task doesn't need a schedule. It can fire on a few kinds of triggers:

- A cron schedule, like every morning at 9am.
- An HTTP POST to its API endpoint, so your own code can kick it off.
- A GitHub event, like a new pull request landing.

Anything that's the same prompt on a recurring trigger is a good fit. A morning dependency audit. A PR triager that fires when a new pull request comes in. A daily scan of your Sentry tickets to figure out what's most urgent.

Here's the mental model for what a scheduled task ties together: a prompt, the repo, connectors, and a trigger.

## Two ways to create one[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

You can create a scheduled task from the web at `claude.ai/code/routines`. You give it a name, write the instructions describing what Claude should do in each session, pick a repository, and choose a trigger.

You can also create one from inside Claude Code without leaving your terminal. Just run the `/schedule` command and describe what you want in plain language, for example:

`/schedule daily dependency audit at 9am`

Same idea, either entry point. Pick whichever fits your flow. Either way, check the connectors. A new task [includes all of your connected connectors by default(opens in new tab)](https://code.claude.com/docs/en/routines), and Claude can use them to write as well as read. Remove the ones the task doesn't need.

## Three things to know before you rely on cloud scheduled tasks[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

Before you lean on cloud scheduled tasks for anything important, keep these three limits in mind.

- **Cloud scheduled tasks are a research preview.** Behavior and limits will keep moving, so don't be surprised if things change.
- **A recurring schedule runs at most hourly.** If you need something more frequent, a cloud scheduled task isn't the tool.
- **Runs start from a fresh clone of your default branch and push to a `claude/` branch, unless your prompt names another branch.** When a GitHub pull request event triggers the run, the pull request's repository starts from the pull request's head commit instead, as long as it's the first repository in the scheduled task. To control which branches a run can push to, use branch protection rules or rulesets on GitHub. GitHub applies them to the GitHub access you connected, so a rule your access can bypass won't block the push.

## Headless mode: when you need your own environment[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

Cloud scheduled tasks are great when the work can run on Anthropic's infrastructure. But sometimes the job needs your environment, or logic wrapped around the run. That's when you drop to headless mode, which the docs now call non-interactive mode.

The core of headless mode is the `-p` flag (short for `--print`). It runs Claude Code as a one-shot command with no interactive UI. It reads standard in and writes standard out, so it pipes like any other shell tool:

`git diff | claude -p "summarize the changes in this diff"`

One thing worth knowing: on its own, `-p` loads the same context an interactive session would, including hooks, skills, plugins, MCP servers, and the CLAUDE.md file. To skip all of that, add `--bare`, covered below.

## Getting structured output back[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

Because headless mode pipes like any shell tool, you'll often want structured data back instead of prose. You can pair a JSON schema with the JSON output format, and Claude will constrain its output to match your schema.

The object that matches your schema lands in the `structured_output` field of the JSON response. So you can pull it out with a `jq` command and pipe it into a database or another script:

bash

```
claude -p "Extract the exported function names from src/core/style.js" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"functions":{"type":"array","items":{"type":"string"}}},"required":["functions"]}' \
  | jq '.structured_output.functions'
```

That gives you a clean array you can hand to whatever comes next.

## Multi-step automation with sessions[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

For work that happens across multiple steps, you don't have to cram everything into one command. Save the JSON output, then resume the session by its ID:

bash

```
claude -p "Plan how to add input validation to the signup form" \
  --output-format json > /tmp/plan.json

claude -p "Carry out the plan" \
  --resume "$(jq -r .session_id /tmp/plan.json)" \
  --permission-mode acceptEdits
```

One script kicks off the work. Another resumes it later with full context. This is handy when the first pass produces a plan and a second pass carries it out.

## Consistent runs for CI[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

When you want CI runs to depend less on each machine's setup, there's a mode built for that.

The `--bare` flag skips auto-discovery of hooks, skills, plugins, MCP servers, and the CLAUDE.md file. You get Claude with the Bash, file read, and file edit tools, plus what you pass in with a flag like `--settings` or `--mcp-config`. Hooks passed with `--settings` still don't run. Startup is faster, and less depends on the machine, but Claude Code still reads settings files such as `~/.claude/settings.json` for things like permission rules. Bare mode doesn't use your subscription login, so set `ANTHROPIC_API_KEY` first.

## The Agent SDK: Claude Code inside your own app[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

The last step on the spectrum is the Agent SDK. This gets you a library that embeds Claude Code inside your own TypeScript or Python applications.

Both languages expose a `query` function and the same primitives as the CLI. You pass a prompt plus options, like:

- `allowedTools` to list the tools Claude can use without asking,
- a system prompt,
- and a permission mode.

Then you iterate over the messages Claude streams back and handle them however your app needs. It's the same engine as the CLI, just callable from inside your product.

## Which one should you reach for?[](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)

Here's the quick decision guide:

- **Cloud scheduled tasks** are the default for repeat work. They run on Anthropic's infrastructure with nothing for you to host.
- **Headless mode with `-p`** is for when the job needs your pipeline and you want to pipe data through a script.
- **`--bare`** is for when you want CI runs to depend less on each machine's setup.
- **The Agent SDK** is for when the work belongs inside your own product.

Start with cloud scheduled tasks. Drop down the spectrum only when the job needs the extra control.

Was this helpful?
