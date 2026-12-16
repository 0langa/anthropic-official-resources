---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Meet your buddy in Claude Code

> Hatch your buddy with the `/buddy` command, turn it off, and find out what Claude Code sends for it.

A buddy is a virtual pet in Claude Code. It sits beside the message box and sometimes comments on what you're working on. You can hatch one from December 15 through January 3 UTC. After that, your buddy leaves the message box.

> [!NOTE]
>
> What your buddy says doesn't count toward your usage limits.

## Buddy requirements

Check these requirements before you hatch a buddy:

* **Plan**: Pro, Max, or Ultra
* **Where**: the terminal, the [Code tab of the desktop app](https://code.claude.com/docs/en/desktop.md), or [claude.ai/code](https://claude.ai/code)
* **Terminal version**: use Claude Code v2.1.347 or later, from the latest [release channel](https://code.claude.com/docs/en/setup.md#configure-release-channel)
* **Terminal display**: use [fullscreen mode](https://code.claude.com/docs/en/fullscreen.md), which you turn on by running `/tui fullscreen` at the Claude Code prompt

## Hatch your buddy

To hatch your buddy, type `/buddy` in the message box and press `Enter` to open the buddy picker. Your unhatched buddy is already selected, so press `Enter` again to hatch it. On desktop and web, you can click it instead.

Your account gets one buddy, and it's the same in the terminal, the desktop app, and the browser. You can't hatch a different one. Repeat these steps in each place you want it, on each computer.

## Interact with your buddy

After your buddy hatches, you can interact with it in these ways:

* **Pet it**: click your buddy
* **See its name**: type `/buddy` to open the buddy picker
* **Turn it off**: select "no buddy" in the picker, in each place you hatched it
* **Turn it back on**: select your buddy in the picker

To select an option in the picker, click it or use the arrow keys.

Your buddy speaks only on some turns and sometimes takes a break. The sessions it comments on depend on where you use it:

* **On desktop and web**: it doesn't comment on [shared sessions](https://code.claude.com/docs/en/share-sessions.md) or sessions in [Projects](https://code.claude.com/docs/en/claude-projects.md)
* **In the terminal**: it stays quiet in [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md) that aren't your own

## Where `/buddy` is unavailable in the terminal

In the terminal, you won't see the `/buddy` command in any of these cases:

* You use an API key or a [cloud provider](https://code.claude.com/docs/en/third-party-integrations.md) such as Amazon Bedrock
* You set the [`ANTHROPIC_BASE_URL`](https://code.claude.com/docs/en/env-vars) environment variable to a non-Anthropic address
* You use [screen reader mode](https://code.claude.com/docs/en/accessibility.md#turn-on-screen-reader-mode)
* You set a variable that [turns off feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching), such as `DISABLE_TELEMETRY` or `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`

## What Claude Code sends for your buddy

To decide what to say, if anything, Claude Code sends Anthropic a short excerpt of your session: parts of your last three messages, Claude's replies and recent tool output. When it hatches, it sends your folder name and, in the terminal, recent commit titles. Nothing from your session is sent until you hatch or pick a buddy.

## Related resources

* [Fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md): mouse, scrolling, and search in fullscreen mode
* [Commands](https://code.claude.com/docs/en/commands.md): other commands you can run in a session
