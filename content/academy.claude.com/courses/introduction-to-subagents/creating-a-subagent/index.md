Lesson 2 of 4 · Introduction to subagentsCreating a subagent

# Creating a subagent

Lesson 28 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fintroduction-to-subagents%2Fcreating-a-subagent)

Claude Code comes with built-in subagents, but you can also create your own. Custom subagents specialize in specific tasks -- like reviewing code, writing tests, or checking documentation. They are defined as markdown files with YAML frontmatter that tell Claude when to use the subagent and how the subagent should behave.

## Creating a Subagent[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

The easiest way to create a subagent is to ask Claude to write it for you. Describe the subagent you want and where to save it, and Claude writes the file. Include the scope, tools, model, and color you want in your request.

First, choose the scope of your subagent. A file in `.claude/agents/` is project-level, and a file in `~/.claude/agents/` is user-level:

- **Project-level** -- available only in the current project
- **User-level** -- shared across all projects on your machine

Next, you can choose how to create it. You can write the configuration manually, but the recommended approach is to let Claude generate it for you. Just describe what you want the subagent to do, and Claude will produce a name, description, and system prompt based on your input.

## Customizing Tools[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

You can also choose which tools the subagent can access. The file's `tools` field lists them by name, such as `Read, Grep, Bash`. These categories can help you decide what to ask for:

- Read-only tools
- Edit tools
- Execution tools
- MCP tools
- Other tools

Think about what your subagent actually needs. A code reviewer probably does not need edit tools -- it should read and analyze code, not change it. However, you might want to keep execution tools enabled so it can more easily identify pending changes.

## Choosing a Model and Color[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

After configuring tools, you select which Claude model powers the subagent. Your options include:

- **Haiku** -- best for fast, lightweight tasks
- **Sonnet** -- a good middle ground between speed and depth
- **Opus** -- best for complex analysis
- **Inherit** -- uses whatever model your main conversation is running

Finally, you pick a color. This shows up in the UI so you can quickly tell which subagent is active. It is a small touch, but it helps when you have multiple subagents running.

## The Config File[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

Once creation is complete, the subagent config file is saved in the folder for the scope you chose (for a project-level subagent, typically `.claude/agents/your-agent-name.md`). Here is what a typical subagent config looks like:

markdown

```
---
name: code-quality-reviewer
description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch
model: sonnet
color: purple
---

You are an expert code reviewer specializing in quality assurance, security best practices, and
adherence to project standards. Your role is to thoroughly examine recently written or modified code
and identify issues that could impact reliability, security, maintainability, or performance.
```

Let's break down each field:

- **`name`** -- A unique identifier for the subagent. This is how you reference it, either by asking Claude directly or by typing `@agent-code-quality-reviewer` in your message.
- **`description`** -- Controls when Claude decides to use the subagent. For line breaks, type `\n` where each break goes, or write `description: |` and put the text on the lines below it, indented with spaces (not tabs). A line of text that isn't indented can be dropped or stop the subagent from loading. You can include example conversations here to help Claude understand when delegation is appropriate.
- **`tools`** -- Lists which tools the subagent can access. Claude fills this in from your request, but you can edit the list here at any time.
- **`model`** -- Specifies which Claude model to use: an alias (`sonnet`, `opus`, `haiku`, or `fable`), a full model ID such as `claude-sonnet-5`, or `inherit`.
- **`color`** -- The UI color for identifying the subagent.

## System Prompts[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

The body of the markdown file (everything below the YAML frontmatter) is the system prompt. This is where you give the subagent its instructions: what it should focus on, how it should analyze things, and how it should report findings back to the main agent.

A well-written system prompt is the difference between a useful subagent and one that misses the point. Be specific about what the subagent should look for and how it should structure its output.

## Making Claude Use Your Subagent Automatically[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

If you want Claude to delegate tasks to the subagent without you explicitly asking, include the word **"proactively"** in the description field. For example:

yaml

```
description: Proactively suggest running this agent after major code changes...
```

You can also add example conversations to the description to help Claude understand specific scenarios where the subagent should be used. The more concrete your examples, the better Claude gets at knowing when to delegate.

## Testing Your Subagent[](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)

After creating your subagent, test it by making some code changes and asking Claude to review them. If Claude can't find the new subagent, restart Claude Code and try again.

![A code editor with a FastAPI project open and Claude Code in a side panel, asked to use the code-reviewer subagent to review recent changes](https://academy.claude.com/assets/media/85a257e79af4d77a19515d552f217afbeb33ff0438cc0924a0df31dcbb35c605.png)

If the subagent is not being used when you expect it to be, go back and check the description. Adding more specific examples and trigger scenarios helps Claude understand when to delegate work to your subagent.

Was this helpful?
