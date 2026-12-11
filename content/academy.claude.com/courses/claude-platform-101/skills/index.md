Lesson 8 of 13 · Claude Platform 101Skills

# Skills

Lesson 86 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-platform-101%2Fskills)

Embedded media: https://www.youtube-nocookie.com/embed/3fGaS8mcD9Q?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

Skills

**Skills** are folders of instructions, scripts, and resources that Claude
loads dynamically to improve performance on specialized tasks. At the core
of every Skill is a `SKILL.md` file — a packaged set of instructions you
upload once and then attach to any `messages.create` call. You're teaching
Claude how *you* do something: your status report format, your review
checklist, your release notes. Claude reads the Skill, follows the
procedure, and produces output in your shape.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=3fGaS8mcD9Q)

## Skills vs. tools[](https://academy.claude.com/courses/claude-platform-101/skills)

It's worth being clear on the difference, because the two solve different problems:

- **Tools** connect Claude to data and actions. "Look up this code section," "send this email" — Claude calls the tool, and something else runs.
- **Skills** teach Claude a procedure. "Generate the daily status report following this template" — it's a playbook Claude reads and follows, which sometimes means running bundled scripts itself.

A simple way to remember it: tools are about **what** Claude can do, while Skills are about **how** you want it done.

![Side-by-side comparison. Tools are what Claude can do: they connect to data, take actions, and run code. Skills are how you want it done: they teach a procedure, give Claude instructions, and can include scripts that Claude runs.](https://academy.claude.com/assets/v1/9920e549358c-dmnz72x6.png)

One more thing worth knowing: Skills don't load fully into context on startup. Only the name and description load at first. When your agent decides a Skill is relevant, it then loads the full Skill into context. That keeps your context lean even when many Skills are available.

## Uploading a Skill[](https://academy.claude.com/courses/claude-platform-101/skills)

Skills are uploaded once to your workspace, then referenced by ID. You can upload directly on the Claude Platform, or do it programmatically.

To follow along, create a folder named `status-report-skill` beside your `.env.local` file. Save this text in that folder as `SKILL.md`:

markdown

```
---
name: status-report-skill
description: Turns an activity log into a daily status report. Use it when asked for a status report.
---

Reply with three sections: Done, Blockers, and a two-sentence Summary. List each log entry with its time. Keep the tone short and factual.
```

Then upload the folder with this script:

python

```
import anthropic
from anthropic.lib import files_from_dir
from dotenv import load_dotenv

load_dotenv(".env.local")  # loads ANTHROPIC_API_KEY
client = anthropic.Anthropic()

skill = client.skills.create(
    display_name="Status Report Generator",
    files=files_from_dir("status-report-skill"),  # folder containing SKILL.md
)

print(skill.id)  # reference this ID in future requests
```

For this example, I want a **status report generator**. All the rules for what makes a good status report — sections, tone, how to summarize, how to handle blockers — live in a Skill packaged ahead of time. The activity log itself is just a string passed in at request time.

## Attaching a Skill to a request[](https://academy.claude.com/courses/claude-platform-101/skills)

Skills attach to a request through the container configuration — a `skills` array inside the container, where each entry names a `skill_id` and `version`. Here's the full call for the status report generator. Add it to the same script, below the upload:

python

```
activity_log = """09:12 Refactored proposal sidebar
10:45 Kickoff meeting with Riverside Pavilion stakeholders
14:02 Added fact-check route
15:30 Waiting on legal review of MSA"""

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=4096,
    container={
        "skills": [
            {
                "type": "custom",
                "skill_id": skill.id,
                "version": "latest",
            }
        ]
    },
    tools=[
        {
            "type": "code_execution_20250825",
            "name": "code_execution",
        }
    ],
    messages=[
        {
            "role": "user",
            "content": f"Generate the daily status report from this activity log:\n\n{activity_log}",
        }
    ],
)

for block in response.content:
    if block.type == "text":
        print(block.text)

print(f"Stop reason: {response.stop_reason}")
```

A few things worth pointing out:

- We're calling the standard `client.messages.create`, with no beta header. Skills are generally available on the Claude API, so the `skills-2025-10-02` **beta header** is no longer required; requests that still send it continue to work unchanged.
- `container.skills` is where the Skill attaches. It's a **list**, so you can layer multiple Skills onto one call.
- **Code execution** is turned on here too. It's required: on the API, Skills run inside the code execution tool's container, which is what lets Skill procedures do real work — like running scripts in a terminal.

## Running it[](https://academy.claude.com/courses/claude-platform-101/skills)

Save the script as `status_report.py` beside your `.env.local` file. Run `python status_report.py` in the virtual environment from "The agent loop explained."

The output is a status report formatted exactly the way the Skill says to format it. Sections, tone, blocker handling — all of it comes from the `SKILL.md` file you uploaded. The user prompt is one line; the procedure lives in the Skill.

![Terminal output of the generated daily status report, with Done and Blockers sections and a summary formatted by the Skill](https://academy.claude.com/assets/media/5c1e886ab00552e07e934c958bbd602d6064d8e85fe68d5e2f889f6475936085.png)

You need to upload the Skill only once. So after the first run, remove the `skill = client.skills.create(...)` block and the `print(skill.id)` line. Then replace `skill.id` in the request with the printed ID, in quotes.

In a production app, this is how a team standardizes output across an entire feature. With this daily status report endpoint, every PM gets the same structure, the same tone, the same sections, in the same order — without anyone copy-pasting a template into a prompt.

![A project management app with a Daily reports page, where each project's activity log has a one-click Generate report button backed by the Skill](https://academy.claude.com/assets/media/4478cdfddef8b5db5e3feed935cb6d163dcefd01f337a9425d0fd447b62b31b2.png)

## Recap[](https://academy.claude.com/courses/claude-platform-101/skills)

- **Skills package your procedures.** A `SKILL.md` file (plus any scripts and resources) teaches Claude how you want something done.
- **Tools vs. Skills:** tools are about what Claude can do; Skills are about how you want it done.
- **Skills load progressively.** Only the name and description load at startup; the full Skill loads into context when the agent decides to use it.
- **Upload once** with `client.skills.create`, then **attach** with `container.skills` on any `messages.create` call — a list, so you can layer multiple Skills.
- **Turn on code execution** in every request that attaches a Skill, because Skills run inside that tool's container.
- Reach for a Skill when the **how** matters as much as the **what**.

Was this helpful?
