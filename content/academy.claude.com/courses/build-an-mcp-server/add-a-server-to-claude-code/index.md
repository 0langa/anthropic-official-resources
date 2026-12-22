Lesson 4 of 13 · Build an MCP serverAdd an MCP server to Claude Code

# Add an MCP server to Claude Code

Lesson 415 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuild-an-mcp-server%2Fadd-a-server-to-claude-code)

The room booking MCP server now passes every test in the MCP Inspector. Next, the developers give Claude Code the MCP server's tools, so Claude can find and book rooms. One developer wants the tools in every project. The whole team wants the tools in the room booking repository, where the MCP server's code lives.



**The room booking API and its MCP server are made up for this course.** There's no code to download or run. The commands and files on this page show what each step looks like, so you can take the same steps with your own MCP server.

Adding an MCP server to Claude Code takes one command, `claude mcp add`. By default, that command saves the MCP server only for you, and only in the project you're in. Claude doesn't have the tools in your other projects, or in a teammate's clone of the repository.

The `--scope` option of `claude mcp add` picks where Claude Code saves the MCP server:

- The file `~/.claude.json` in your home folder, for you alone
- The file `.mcp.json` in the project's root folder, for everyone who clones the repository

What Claude Code saves in either file is the command that starts the MCP server. Claude Code runs that command on your computer each time you start a session in a project where the MCP server is set up. The MCP server runs until you exit Claude Code. If the MCP server needs an API key, `claude mcp add --env` saves the key in the file too. Anyone who has the file can read that key.

**Add an MCP server with `--scope user` to use it in all your projects, and with `--scope project` to share it with your team.**

## Choose who can use the MCP server[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

Before you add an MCP server, decide who should use it and in which projects. Then pass the matching scope to `--scope`:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Scope</th><th class="border-b border-strong p-sm text-left font-medium">Who can use the MCP server?</th><th class="border-b border-strong p-sm text-left font-medium">Where is it saved?</th></tr></thead><tbody><tr><td class="border-b p-sm">local (the default)</td><td class="border-b p-sm">You, in one project</td><td class="border-b p-sm"><code class="cds-inline-code">~/.claude.json</code>, under that project's path</td></tr><tr><td class="border-b p-sm">user</td><td class="border-b p-sm">You, in all your projects</td><td class="border-b p-sm"><code class="cds-inline-code">~/.claude.json</code></td></tr><tr><td class="border-b p-sm">project</td><td class="border-b p-sm">Everyone who clones the project</td><td class="border-b p-sm"><code class="cds-inline-code">.mcp.json</code>, in the project's root folder</td></tr></tbody></table>

For the room booking MCP server, the developer who wants the tools in every project picks user scope. The team picks project scope, so everyone who clones the room booking repository can use the MCP server.

The scope is fixed once you add the MCP server. To change the scope, remove the MCP server with `claude mcp remove` and add it again with the new scope.

Quick check

A developer is about to add an MCP server that searches her team's help articles. She wants Claude to have the MCP server's tools in every project she works on. Her teammates won't use the MCP server. Which scope should she pass to `--scope`?

Local scope  User scope  Project scope

## Add the MCP server for yourself at user scope[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

At user scope, Claude Code runs the command that starts the MCP server in each project you open. That command has to work from any folder. The developer who wants the tools in every project adds the room booking MCP server like this:

bash

```
claude mcp add --scope user rooms -- \
  uvx --from "mcp[cli]==2.4.0" mcp run /path/to/server.py
```

The lone `--` after `rooms` splits the command in two. Everything before the split is for Claude Code itself: the scope and the name `rooms`, which labels the MCP server's tools. Everything after the split is the command that starts the MCP server. Two parts make that command work from any folder:

- The `uvx` part installs the MCP Python SDK in a temporary environment, so the MCP server neither needs nor changes anything in the project you open. The `==2.4.0` part pins the version the developers tested, and the `[cli]` part adds the SDK's command-line tools.
- The full path to the MCP server's file lets the SDK's `mcp run` command find the file from any project. In the command, `/path/to/server.py` stands in for that path on your computer.

To get `uvx`, install [uv(opens in new tab)](https://docs.astral.sh/uv/), a Python package manager from Astral.

If your MCP server needs another package, such as `requests`, add `--with requests` after `uvx`. Otherwise, the temporary environment won't have that package, even if you installed the package with `pip`.

## Check that the MCP server connects[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

In your terminal, `claude mcp add` replies with two lines. The first starts with `Added`:

plaintext

```
Added stdio MCP server rooms with command: uvx --from mcp[cli]==2.4.0 mcp run /path/to/server.py to user config
```

The second starts with `File modified:` and gives the full path of the file Claude Code wrote, `~/.claude.json` in your home folder.

`Added` means Claude Code saved the command that starts the MCP server, without running it. A wrong path would show up only mid-session, when Claude doesn't have the tools. To find out whether the MCP server starts, run `claude mcp list`, which tries to connect to every MCP server and shows each one's status:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">What does <code class="cds-inline-code">claude mcp list</code> show?</th><th class="border-b border-strong p-sm text-left font-medium">What does the status mean?</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">✔ Connected</code></td><td class="border-b p-sm">The MCP server started and is ready to use.</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">✘ Failed to connect</code></td><td class="border-b p-sm">The MCP server didn't start.</td></tr></tbody></table>

When the MCP server fails, the line that `claude mcp list` prints doesn't say what went wrong. For a wrong path, the line reads:

plaintext

```
rooms: uvx --from mcp[cli]==2.4.0 mcp run /path/to/server.py - ✘ Failed to connect — CONNECTION_CLOSED: Connection closed
```

To see the real error, run the MCP server's command yourself. That's the part of your `claude mcp add` command after the lone `--`:

bash

```
uvx --from "mcp[cli]==2.4.0" mcp run /path/to/server.py
```

If the MCP server's file isn't at that path, the output names the problem:

plaintext

```
File not found: /path/to/server.py
```

Inside a Claude Code session, the `/mcp` command marks each MCP server with `✔` if it's connected or `✘` if it failed to connect.



**Trust a new folder before you check.** In a folder you haven't opened in Claude Code yet, `claude mcp list` shows `Not checked` for an MCP server at user scope. Start `claude` in that folder and accept the trust prompt, then run `claude mcp list` again.

## Share the MCP server with your team at project scope[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

At project scope, `claude mcp add` saves the MCP server in the `.mcp.json` file in the project's root folder. The team commits that file, so every clone of the repository has it. In the room booking repository's root folder, a developer runs:

bash

```
claude mcp add --scope project rooms -- \
  uvx --from "mcp[cli]==2.4.0" mcp run path/to/server.py
```

This time the path is relative, so the command that starts the MCP server works wherever a teammate cloned the repository. Each time a teammate starts a session in the repository, Claude Code runs that command on the teammate's computer.

### What each teammate needs[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

For the MCP server to work on a teammate's computer, that teammate needs to:

- Install uv.
- Run the booking API that the MCP server calls.
- Start `claude` in the repository's root folder. From a subfolder, Claude Code looks for `path/to/server.py` inside that subfolder, and the MCP server fails to connect.

### Approve the MCP server[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

The first time a teammate starts an interactive session in the repository, Claude Code asks the teammate to approve the MCP server. Normally, Claude Code won't start a repository's MCP server in an interactive session until you approve it. Until the teammate approves, `claude mcp list` shows `⏸ Pending approval`. Running `claude -p` with a single prompt skips this approval and starts project MCP servers right away.



**Review changes to `.mcp.json` as carefully as code.** The file holds commands that Claude Code runs on your computer. After a teammate changes the file, check each command before you start Claude Code.

### When two scopes save the same name[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

The developer who added `rooms` at user scope now has two entries named `rooms` in the repository. Claude Code uses only one, in this order: local, project, user. So in an interactive session inside the repository, the team's `rooms` entry wins once the developer approves it. Until then, Claude Code uses the developer's own entry.

## Keep API keys out of the shared `.mcp.json` file[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

Your own system's API probably needs an API key. Suppose the room booking MCP server reads its API key from the environment variable `ROOMS_API_KEY`.

### Save the API key at user scope[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

At user scope, `--env` saves the API key in `~/.claude.json` in your home folder. Because that file sits outside the repository, it never gets committed with the project. Remove the `rooms` entry you added for yourself earlier, then add `rooms` again with `--env`. `YOUR_KEY` stands for your real API key:

bash

```
claude mcp remove rooms --scope user
claude mcp add --env ROOMS_API_KEY=YOUR_KEY --scope user rooms -- \
  uvx --from "mcp[cli]==2.4.0" mcp run /path/to/server.py
```

### Leave the API key out at project scope[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

At project scope, `--env` would write the API key into `.mcp.json`, a file that everyone who clones the repository can read. Instead, open `.mcp.json` and write `${ROOMS_API_KEY}` in the empty `env` field of the `rooms` entry:

json

```
{
  "mcpServers": {
    "rooms": {
      "type": "stdio",
      "command": "uvx",
      "args": ["--from", "mcp[cli]==2.4.0", "mcp", "run", "path/to/server.py"],
      "env": { "ROOMS_API_KEY": "${ROOMS_API_KEY}" }
    }
  }
}
```

That way, `.mcp.json` contains only the variable's name. Each teammate sets the environment variable `ROOMS_API_KEY` to a personal API key in the shell before starting Claude Code:

bash

```
export ROOMS_API_KEY=YOUR_KEY
claude
```

When the session starts, Claude Code replaces `${ROOMS_API_KEY}` with that API key. If a teammate hasn't set `ROOMS_API_KEY`, the MCP server gets the text `${ROOMS_API_KEY}` in place of an API key. In that case, `claude mcp list` shows the warning `Missing environment variables: ROOMS_API_KEY`.

Quick check

A team's MCP server translates text by calling a translation service's API. The MCP server reads the service's API key from the environment variable `TRANSLATE_KEY`, and each developer has a personal API key. What should the `env` field in the team's shared `.mcp.json` contain?

`"TRANSLATE_KEY": "${TRANSLATE_KEY}"`  `"TRANSLATE_KEY": "abc123"`, with a real API key in place of `abc123`  `"TRANSLATE_KEY": "TRANSLATE_KEY"`

## Key takeaways[](https://academy.claude.com/courses/build-an-mcp-server/add-a-server-to-claude-code)

- Add your MCP server with `--scope user` to use it in all your projects, or with `--scope project` to share it with everyone who clones the repository.
- Make sure the command that starts your MCP server works wherever Claude Code runs it, and run `claude mcp list` to check that your MCP server connects.
- Keep API keys out of `.mcp.json` by naming environment variables, such as `${ROOMS_API_KEY}`.
- Review each change to `.mcp.json` as carefully as code, because the file holds commands that Claude Code runs on your computer.

Was this helpful?
