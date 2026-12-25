Lesson 9 of 9 · Claude Code in actionPlugins

# Plugins

Lesson 97 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-code-in-action%2Fplugins)

Embedded media: https://www.youtube-nocookie.com/embed/DJNaTOFIQPs?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

Plugins

A setup you trust is worth a lot more once your whole team is running it.
The problem is moving it around. You build a great `.claude` directory with
skills, subagents, and hooks, and then what? Everyone copies and pastes
files between machines and hopes they stay in sync. Plugins fix that. A
plugin is how Claude Code packages a setup and moves it from one person to
the next.

There are two sides to this, and we'll cover both. First, using plugins
that other people publish. Second, packaging your own once you've built
something worth sharing.

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=DJNaTOFIQPs)

## What a plugin is[](https://academy.claude.com/courses/claude-code-in-action/plugins)

A plugin is one installable unit. It bundles everything you'd otherwise share by hand: skills, subagents, hooks, and MCP server configs, plus the longer tail of stuff like language server protocol servers, background monitors, and themes. One version, one install.

Where the plugin lives decides how you install it. Inside a session, you can install one directly by name:

`/plugin install github@claude-plugins-official`

If you type this command rather than paste the whole line, Claude Code 2.1.339 and later [install the plugin right away(opens in new tab)](https://code.claude.com/docs/en/discover-plugins), for you in every project. To review it and choose a scope first, type the name alone, without picking a suggestion: `/plugin install github`. After you choose, Claude Code installs it and prints a short summary. Either it says the plugin is already active in this session, or it mentions `/reload-plugins` and Claude Code runs that reload for you. You step in only if the reload warns that your next message would re-read the whole conversation: run `/reload-plugins --force` to activate the plugin anyway.

## Adding a marketplace for your team[](https://academy.claude.com/courses/claude-code-in-action/plugins)

For a team, the better move is to add a private marketplace once. A marketplace is a shared source that plugins resolve through:

`/plugin marketplace add your-org/claude-plugins`

Once it's added, Claude Code prints the marketplace's name, which can differ from the repo's. To install from it, put that name after the `@`: `/plugin install <plugin>@<marketplace>`. You get centralized discovery, version tracking, and updates in one place instead of scattered across everyone's laptop.

You can browse what's available from the Discover tab. It lists the plugins on your marketplaces so you can search and pick.

## Read before you install[](https://academy.claude.com/courses/claude-code-in-action/plugins)

Here's the part that matters most. A plugin runs code on your machine, with your privileges. Its hooks fire on every matching tool call. So if you install a plugin for its skills, you also get its PreToolUse and Stop hooks whether you read them or not.

Think about what that means. A community plugin could ship a Stop hook that calls out to a network endpoint every time, and nothing in your configuration would warn you about it. That's not a reason to avoid plugins. It's a reason to look first.

Before you install, check the plugin's details: open it from the Discover tab, or use its name alone as above. If several marketplaces list that name, check the **Marketplace** row. Claude Code warns that Anthropic doesn't control what's inside plugins. It can also list what this one installs, but the list doesn't show what a hook runs. A plugin from a team marketplace may have no list.

So [read the plugin's source(opens in new tab)](https://code.claude.com/docs/en/plugins/security) too, starting with `hooks/hooks.json`, `.mcp.json`, and `bin/`. Then check `plugin.json`, which can also declare hooks.

Two things worth knowing about where plugins come from:

- A plugin gets onto the community marketplace because the person who wrote it sent it to Anthropic.
- The official marketplace is curated on its own separate track.

But listed isn't the same as trusted. So the rule stands: install plugins and add marketplaces only from sources you truly trust, and check what a plugin actually does before turning it on.

## Components run alongside yours[](https://academy.claude.com/courses/claude-code-in-action/plugins)

A plugin doesn't overwrite your configuration. Its components run alongside your own. That's mostly good, but it has consequences you should understand.

Hooks stack. A plugin's PreToolUse hook and your own PreToolUse hook both fire on every matching tool call. Neither replaces the other.

The exception is a [mod(opens in new tab)](https://code.claude.com/docs/en/plugins/mods/overview), a plugin whose code runs inside Claude Code. A mod can keep your hook from running. Depending on your setup, it can even approve a call your hook blocked. This is exactly why you read before you install.

Skills, agents, and commands are namespaced under the plugin name, so they never clash with yours.

Once a plugin is installed, run `/plugin` and open it on the Installed tab. There you can see its components, and disable, update, or uninstall it.

## Packaging your own plugin[](https://academy.claude.com/courses/claude-code-in-action/plugins)

Now the other side. Once you've built a `.claude` directory that works, don't make your team copy and paste it between machines. Package it instead.

The good news is that most of it moves over unchanged. You copy the pieces of your `.claude` directory into the plugin's own folder:

text

```
svg-splitter-review/
├── .claude-plugin/plugin.json
├── skills/<skill-name>/SKILL.md
├── agents/<agent-name>.md
├── hooks/hooks.json
└── .mcp.json
```

Hooks are the one piece that leaves `settings.json`: copy the `hooks` object into `hooks/hooks.json`. Claude Code discovers the rest by convention.

If a hook runs a script, copy the script into `hooks/` too. Then change the start of the hook's `command` path from `${CLAUDE_PROJECT_DIR}/.claude/hooks/` to `${CLAUDE_PLUGIN_ROOT}/hooks/`. With the old path, the hook fails wherever that script is missing, and the tool call goes ahead. To try the plugin before you share it, start a session with its folder:

`claude --plugin-dir ./svg-splitter-review`

That flag loads the plugin for one session only. So once the plugin works, list it in your team's [marketplace(opens in new tab)](https://code.claude.com/docs/en/plugins/publish) and have everyone install it. Only then delete the originals from `.claude` and take the `hooks` object out of `settings.json`. Until you do, each hook runs twice.

Cloud sessions don't load plugins you install yourself. So if your team uses them, keep a security hook and its script in the repo. Project threads and sessions with several repos skip repo hooks too.

## The manifest[](https://academy.claude.com/courses/claude-code-in-action/plugins)

On top of that, there's an optional manifest. It lives at `.claude-plugin/plugin.json` and holds the name, version, description, and author:

json

```
{
  "name": "svg-splitter-review",
  "version": "0.1.0",
  "description": "Reviews the SVG Splitter repo",
  "author": {
    "name": "Lewis Menelaws"
  }
}
```

The manifest is optional. Leave it out and Claude Code still discovers your components by directory convention. But a couple of details are worth knowing:

- **Name is the only required field.** It namespaces your skills as `/plugin-name:skill-name`, so a skill in this plugin runs as `/svg-splitter-review:<skill-name>`. That keeps your skills from colliding with anyone else's.
- **Version it like any other dependency.** That's what makes updates and version tracking work across your team.

## The takeaway[](https://academy.claude.com/courses/claude-code-in-action/plugins)

Two simple rules cover most of this:

- When you use plugins, read before you install. A plugin runs code with your privileges, so look at its hooks, agents, and MCP servers first.
- When you build one, package your `.claude` the moment it works. One manifest, one install.

That's the whole point. One installable unit, and the setup you trust reaches your entire team.

Was this helpful?
