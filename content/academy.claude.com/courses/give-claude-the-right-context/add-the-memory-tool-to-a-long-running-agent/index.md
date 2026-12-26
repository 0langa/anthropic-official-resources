Lesson 11 of 11 · Give Claude the right contextUse the memory tool to save details your AI agent needs later

# Use the memory tool to save details your AI agent needs later

Lesson 1110 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fadd-the-memory-tool-to-a-long-running-agent)

Compaction replaces your AI agent's older messages with a summary from Claude. A summary keeps the gist of the work. But the summary can leave out a detail the agent needs later, such as a rule you set at the start.

**The memory tool lets Claude save notes in files.** The files are outside the conversation, so Claude can still read the rule after a compaction.

## Add the memory tool to your agent's requests[](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)

To turn on the memory tool, add this entry to the `tools` list in your agent's requests:

python

```
{"type": "memory_20250818", "name": "memory"}
```

That entry is all your requests need to turn on the memory tool. Unlike a tool you define yourself, the memory tool needs no input schema and no beta header.

But like a tool you define yourself, the memory tool doesn't save anything by itself. Claude asks to use the tool with one of the tool's six commands, such as `create` to save a note or `view` to read one. **Your code does the actual saving or reading and sends the result back to Claude.**

Claude names each note with a path like `/memories/rules.md`. That path is only a label, not a real place. You decide where your code actually puts each note, such as in a folder on your disk or in a database.



Your code also decides whose notes Claude can see. If many people use your app, store each person's notes separately, such as under their user ID. When Claude is helping someone, let Claude see only that person's notes. Otherwise, Claude could read one person's notes while helping another.

## Write the code that saves and reads Claude's notes[](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)

For example, your AI agent spends hours moving a large codebase to a new version of a library. At the start, you tell the agent to leave the payments folder alone because another team owns that code. When Claude saves that rule, Claude's response ends with a `tool_use` block like this one:

json

```
{
  "type": "tool_use",
  "id": "toolu_01C4D5E6F7G8H9I0J1K2L3M4",
  "name": "memory",
  "input": {
    "command": "create",
    "path": "/memories/rules.md",
    "file_text": "Leave the payments folder alone. Another team owns it.\n"
  }
}
```

Your code does three things with that command:

1. **Check the path.** Make sure the path points inside the memory folder. The next section shows how.
2. **Write the file.** Save the `file_text` in the real file that the path matches.
3. **Send the result.** Send Claude a `tool_result` block with a short message, such as "File created successfully at: /memories/rules.md".

Claude can also send five other commands, and your code needs to carry out each one:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Command</th><th class="border-b border-strong p-sm text-left font-medium">What your code does</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">view</code></td><td class="border-b p-sm">Returns the list of files in a folder, or the text of one file</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">str_replace</code></td><td class="border-b p-sm">Replaces some text in a file</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">insert</code></td><td class="border-b p-sm">Inserts text at a given line of a file</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">delete</code></td><td class="border-b p-sm">Deletes a file or folder</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">rename</code></td><td class="border-b p-sm">Renames or moves a file or folder</td></tr></tbody></table>

The docs give [the exact input and reply for each command(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool).

## Protect your other files from Claude's memory commands[](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)

Your code uses whatever path Claude sends. Look at this path: `/memories/../../secrets.env`. It starts with `/memories`, but each `..` means "go up one folder." So the path leads out of the memory folder to a file of secrets.

Code that follows that path lets Claude read, change or delete files that were never notes. Leaving a folder this way is called path traversal. **So check every path in every command before your code reads, writes or deletes a file.** A `rename` command has two paths, so check both.

Your code should refuse a command if any of these is true:

- The path doesn't start with `/memories`.
- The path contains `..` or a backslash, either of which can lead out of the folder.
- The file's real location is outside the memory folder. A symbolic link inside the folder can point anywhere, so check where the path really ends up.
- The command would delete or rename the memory folder itself, along with every note in it.

The docs list [more safeguards(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool).

When your code refuses a command, send the error back to Claude in a `tool_result` with `is_error` set to `true`. Name only the path Claude sent, so the real location of your files never appears in the conversation.

Below, build a path that Claude might send and see which file the path reaches.

Simulation: build a path that Claude might send to the memory tool, and watch your code run four checks on that path. See where the path really leads, even through a symbolic link, and which check refuses an unsafe path.

Claude sends a command and a path. Your code runs four checks on the path, in order.

viewdelete

`/memories`Remove the last piece

Add to the path/memories/../link/rules.md/secrets.envStart over

1. Must start with /memoriespasses
2. Must not contain .. or a backslashpasses
3. Its real location must be inside the memory folderpasses
4. Must not delete the memory folder itselfpasses

Example files on your disk. Your agent's code runs in /app.

- /
- secrets.env
- app
- agent-memoryClaude's /memories
- rules.md
- linkpoints to /

Your code runs the command on /app/agent-memory.

Quick check

Your AI agent sorts a large photo library and uses the memory tool. Claude sends a create command with the path /memories/../config/settings.json. What should your code do?

Refuse the command and send back an error  Save the note, because the path starts with /memories  Save the note, because the API checks paths first

## Tell Claude which details to save[](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)

Memory can bring back only the details that were saved there. If compaction's summary leaves out a detail that was never saved, that detail is lost. **So tell Claude which details to save**, for example in your system prompt: "Save each rule and decision for this task in memory."

Saved details come back because of [text that the API adds(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) to Claude's system prompt whenever the memory tool is in your `tools` list. The added text starts with this line:

text

```
IMPORTANT: ALWAYS VIEW YOUR MEMORY DIRECTORY BEFORE DOING ANYTHING ELSE.
```

The added text also tells Claude to record progress in memory during the task, because Claude's context window might be reset at any moment.

Compaction replaces only the older messages, not the system prompt. So after a compaction, the added text still tells Claude to view the memory folder first. In the codebase example, Claude can then view its note about the payments folder, and your code returns the rule.

Quick check

Your AI agent plans a conference over many hours and uses compaction and the memory tool. At the start, you tell the agent that the venue needs wheelchair access. After a compaction, the agent suggests a venue that has no wheelchair access. The memory folder has notes about the budget but nothing about access. What should you change?

Tell Claude which details to save, such as each venue requirement  Edit compaction's summary to add the rule  Wait longer before each compaction

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)

- Details saved in memory survive a compaction, because memory is outside the conversation.
- The memory tool does no work by itself, so your code saves and reads every note.
- Check every path in every memory command, because a path can lead out of the memory folder to your other files.
- Claude knows to look for its notes after a compaction, because the API tells Claude to view the memory folder first.
- Memory can bring back only what was saved, so tell Claude which details to save.

Was this helpful?
