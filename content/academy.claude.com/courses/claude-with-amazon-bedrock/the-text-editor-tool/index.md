Lesson 32 of 65 · Claude with Amazon BedrockThe text editor tool



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# The text editor tool

Lesson 327 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fthe-text-editor-tool)



The [AWS documentation(opens in new tab)](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-tool-use.html) lists the current tool IDs for the text editor tool.

Embedded media: https://www.youtube-nocookie.com/embed/td0oYdyLb-E?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=td0oYdyLb-E)

The notebooks for this course aren't available here.

The Text Editor Tool is Claude's built-in capability that gives it file system access and text editing abilities. Unlike other tools where you write both the schema and implementation, Claude already knows how to request text editor operations - you just need to handle those requests.

## What the Text Editor Tool Does[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)

This tool gives Claude the ability to work with files and directories like a software engineer would:

- View file or directory contents
- View specific ranges of lines in a file
- Replace text in files
- Create new files
- Insert text at specific line numbers

## How It Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)

The Text Editor Tool is different from custom tools because only the JSON schema is built into Claude. You still need to provide the actual implementation.

![Each custom tool pairs a JSON schema with a function: add_duration_to_datetime, get_current_datetime, set_reminder.](https://academy.claude.com/assets/media/bdd9c2ad3349a4645fdba1babd3527ea810f72377369720f6ca911b571b7a946.png)

When you create custom tools, you write both sides - the schema that tells Claude about the tool, and the function that actually does the work. With the Text Editor Tool, Claude already has the schema, but you must write functions to handle Claude's requests to view, edit, or create files.

## Setting Up the Tool[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)

To use the Text Editor Tool, you need to provide the tool version that matches your model:

python

```
# For Claude 4 and later models
text_editor = "text_editor_20250728"

# For earlier Claude models
text_editor = "text_editor_20250124"
```

The rest of this lesson uses the Claude 4 and later version; with `text_editor_20250124` the tool name is `str_replace_editor` instead, and an `undo_edit` command also exists.

You'll also need to modify your chat function to accept the text editor parameter and include it in the model configuration.

## Tool Commands[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)

When Claude wants to use the text editor, it sends back tool use requests with specific commands:

![Notebook cell where run_tool handles str_replace_editor commands "view", "str_replace", "create", "insert" and "undo_edit".](https://academy.claude.com/assets/media/613a033d723bd2107764f31fbeb9d9f34483a57e89df4624ec31c0bdd1fa5ef2.png)

Your implementation needs to handle all four commands: view, str\_replace, create, and insert. Here's the basic structure for processing these requests:

python

```
def run_tool(tool_name, tool_input):
    if tool_name == "str_replace_based_edit_tool":
        command = tool_input.get("command", "")
        if command == "view":
            path = tool_input.get("path", "")
            return text_editor_tool.view(path)
        elif command == "str_replace":
            path = tool_input.get("path", "")
            old_str = tool_input.get("old_str", "")
            new_str = tool_input.get("new_str", "")
            return text_editor_tool.str_replace(path, old_str, new_str)
        # ... handle other commands
```

## Example: File Analysis[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)

Here's how the tool works in practice. When you ask Claude to "Write a one sentence description of the code in the ./main.py file", this happens:

![ToolUse, ToolResult and Text parts: Claude gets a hello function printing "hi there" and replies it prints a greeting.](https://academy.claude.com/assets/media/a78ad2fdb4336bd24170a56c9f156b5817000b4ac5f79b5a7fbc0e5059ce8b27.png)

Claude sends a tool use request with `{"command": "view", "path": "./main.py"}`. Your server uses the TextEditorTool class to read the file and returns the contents. Claude then provides its analysis based on the code it read.

## Practical Applications[](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)

The Text Editor Tool essentially turns Claude into a code assistant that can:

- Read existing code and provide analysis
- Create new files and functions
- Modify existing code
- Set up test files
- Refactor code across multiple files

For example, you could ask Claude to "write a function to calculate pi to the 5th digit in main.py, then create a test.py file to test it." Claude will read the existing file, add the new function, create the test file, and write comprehensive tests - all automatically using the text editor commands.

This makes it possible to build AI-powered development tools similar to modern code editors with integrated AI features, where you can ask for code changes and have them implemented directly in your file system.

Was this helpful?
