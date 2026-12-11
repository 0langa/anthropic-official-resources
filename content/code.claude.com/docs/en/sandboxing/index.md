# Bash sandboxing overview
Source: https://code.claude.com/docs/en/sandboxing

Understand what Bash sandboxing is, which commands it limits, how it works with permissions, and whether it fits your work.

Claude runs shell commands on your computer to do things like install packages and run tests. By default, these commands can change any file you can edit and connect to any website or server you can reach.

Bash sandboxing runs Claude's shell commands in a sandbox. A sandbox is a set of limits that your operating system puts on a running program. Sandboxing is off until you [turn it on](/docs/en/sandbox-setup).

With sandboxing on, Claude's shell commands have the following access by default:

* **Writing files**: commands can write to the folder you started Claude Code in and to a temporary folder that Claude Code creates. Writes anywhere else, such as directly in your home folder, can fail.
* **Connecting to the network**: Claude Code can ask you before a command connects to a website or server you haven't allowed, such as a package registry.
* **Reading files**: commands can read most of your files, including many credentials. You can [deny access](/docs/en/sandbox-setup#protect-credentials) to specific files.

## When to use Bash sandboxing

A command that Claude runs can inadvertently do something you didn't intend, such as deleting files in the wrong folder or downloading a script from an unfamiliar website.

Bash sandboxing can catch these mistakes. With sandboxing on, such a command can fail instead of changing files outside the folder you started Claude Code in or connecting to a website you haven't allowed. The limits apply to sandboxed commands whether you approve them yourself or use [auto mode](/docs/en/permission-modes#eliminate-prompts-with-auto-mode).

> [!WARNING]
>
> Bash sandboxing isn't a security boundary. Anyone who can choose the commands Claude runs, for example through a malicious repository, can get around it. One way is to have Claude rerun a command outside the sandbox. To limit what Claude Code itself can reach, run it in a [container or virtual machine](/docs/en/sandbox-environments).

Bash sandboxing runs on macOS, Linux, and WSL2. On Windows, run Claude Code in [WSL2](/docs/en/setup#install-in-wsl) to use it. To require sandboxing for a team, see [Require Bash sandboxing for your organization](/docs/en/sandbox-admin-config).

## Commands that Bash sandboxing covers

Claude acts through [tools](/docs/en/tools-reference), and three of them run shell commands. Sandboxing covers commands from these three tools:

* **Bash**: runs shell commands, such as builds and tests
* **[PowerShell](/docs/en/tools-reference#powershell-tool)**: runs PowerShell commands if you turn on the PowerShell tool
* **[Monitor](/docs/en/tools-reference#monitor-tool)**: runs a command in the background and streams its output to Claude

Programs that Bash, PowerShell, or Monitor commands start run in the sandbox too. [Subagents](/docs/en/sub-agents) use the same sandbox.

### Tools and programs that run outside the sandbox

Claude can also read and change files without a shell command, through built-in tools such as [Read](/docs/en/tools-reference#read-tool-behavior), [Edit](/docs/en/tools-reference#edit-tool-behavior), and [Write](/docs/en/tools-reference#write-tool-behavior). Claude Code runs these tools itself, so the sandbox doesn't limit them. Your [permission rules](/docs/en/permissions#read-and-edit) and [permission mode](/docs/en/permission-modes) decide which files they can read or change. If Claude changes a file with a shell command such as `sed`, that command runs in the sandbox by default.

Command [hooks](/docs/en/hooks) and local [MCP servers](/docs/en/mcp) run outside the sandbox, with the same access you have. The [Bash sandboxing reference](/docs/en/sandbox-reference#what-runs-outside-the-sandbox) lists more programs and commands that run outside the sandbox, such as commands you exclude.

## How permissions and sandboxing work together

A shell command that Claude wants to run goes through permissions first, then sandboxing:

1. **Permissions decide whether the command runs.** Claude Code checks your [permission rules](/docs/en/permissions) and your [permission mode](/docs/en/permission-modes). In the Manual permission mode, Claude Code can ask you to approve the command. In [auto mode](/docs/en/permission-modes#eliminate-prompts-with-auto-mode), Claude Code can approve commands without asking you.
2. **Sandboxing limits the command while it runs.** By default, the operating system allows or blocks the command's file writes. A blocked write fails with an error. Claude Code also checks the websites and servers the command connects to.

For example, you start Claude Code in a folder named `~/my-app` and use the Manual permission mode. Claude asks to run two `touch` commands, which create empty files. You approve both.

The following table shows what happens with sandboxing off and on:

| Command Claude runs | Sandboxing off | Sandboxing on |
| :- | :- | :- |
| `touch notes.txt` | Creates the file in `~/my-app` | Creates the file in `~/my-app` |
| `touch ~/notes.txt` | Creates the file in your home folder | Fails with `Read-only file system` on Linux and WSL2, or `Operation not permitted` on macOS |

Both commands passed the permission check. The sandbox blocked `touch ~/notes.txt` because your home folder is outside the folders that sandboxed commands can write to. In auto mode, the sandbox blocks the same write, and Claude can then rerun the command outside the sandbox without asking you.

With sandboxing on, your permissions also decide whether a command can leave the sandbox or connect to a website or server you haven't allowed:

* **Running a command outside the sandbox**: Claude can ask for this, such as after a command fails. In the Manual permission mode, you see a prompt. In a terminal, its title includes the word **unsandboxed**. Auto mode, `bypassPermissions` mode, or a matching [allow rule](/docs/en/permissions) can approve the request with no prompt.
* **Connecting to a website or server you haven't allowed**: in the Manual permission mode, Claude Code asks you by default. In `bypassPermissions` mode, the command can connect with no prompt. The Bash sandboxing reference shows [what each permission mode does](/docs/en/sandbox-reference#hosts-outside-your-allowed-domains).

You can also turn on [auto-allow](/docs/en/sandbox-setup#sandbox-modes), a sandbox mode that approves most sandboxed Bash commands for you, so you see fewer permission prompts.

## Start using Bash sandboxing

To turn on Bash sandboxing, run `/sandbox` in Claude Code and choose a sandbox mode. On Linux and WSL2, install two packages first. [Set up Bash sandboxing](/docs/en/sandbox-setup) walks through both steps, then shows how to allow the folders, websites, and programs your work needs.

If a command fails after you turn on sandboxing, look up its error message in [Troubleshoot Bash sandboxing](/docs/en/sandbox-troubleshooting). That page also has the [AppArmor profile for Ubuntu](/docs/en/sandbox-troubleshooting#add-an-apparmor-profile-for-bubblewrap). For default access and what each permission mode does, see the [Bash sandboxing reference](/docs/en/sandbox-reference).
