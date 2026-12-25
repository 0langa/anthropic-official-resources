Lesson 30 of 67 · Building with the Claude APIThe text edit tool



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# The text edit tool

Lesson 305 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fthe-text-edit-tool)

**Important Note: Tool version strings for all model versions can be found here: [https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool)**

Embedded media: https://www.youtube-nocookie.com/embed/uK7s4jXNZrE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=uK7s4jXNZrE)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `005_text_editor_tool.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

To try this lesson's examples, create `main.py` in the notebook's folder and add a few lines of Python to the file. Then paste one of the example prompts between the triple quotes in the notebook's last cell.

Claude comes with one built-in tool that you don't need to create from scratch: the text editor tool. This tool gives Claude the ability to work with files and directories just like you would in a standard text editor.

## What the Text Editor Tool Can Do[](https://academy.claude.com/courses/building-with-the-claude-api/the-text-edit-tool)

The text editor tool provides Claude with a comprehensive set of file manipulation capabilities:

- View file or directory contents
- View specific ranges of lines in a file
- Replace text in a file
- Create new files
- Insert text at specific lines in a file

![The text editor tool is built into Claude, but only its schema, so you provide the implementation of the actual tool.](https://academy.claude.com/assets/media/e93b28d26689f660d471543d9ed35984562ffe4026dd43106fc3751d68443226.png)

This dramatically expands Claude's abilities and essentially gives it the power to act as a software engineer right out of the gate.

## Understanding the Implementation Requirements[](https://academy.claude.com/courses/building-with-the-claude-api/the-text-edit-tool)

Here's where things get a bit confusing: while the tool schema is built into Claude, you still need to provide the actual implementation. Think of it this way - Claude knows how to ask for file operations, but you need to write the code that actually performs those operations.

![The text_editor_tool_schema JSON schema and a "Function" box showing three question marks, the function you must write.](https://academy.claude.com/assets/media/6587d7fcc5407e1914687ea326582f612d3dff47ade380815b7ca04b69f77ad4.png)

When you use other tools, you write both the JSON schema and the function implementation. With the text editor tool, Claude provides the schema knowledge, but you must write functions to handle Claude's requests to create files, read directories, replace text, and so on.

## Schema Versions[](https://academy.claude.com/courses/building-with-the-claude-api/the-text-edit-tool)

While the main schema is built into Claude, you do need to include a small schema stub when making requests. The exact schema depends on which Claude model you're using:

python

```
def get_text_edit_schema(model):
    if model.startswith("claude-3"):
        return {
            "type": "text_editor_20250124",
            "name": "str_replace_editor",
        }
    else:
        return {
            "type": "text_editor_20250728",
            "name": "str_replace_based_edit_tool",
        }
```

![Code editor with main.py open, its only contents the function header "def greeting" and an empty line 2.](https://academy.claude.com/assets/media/9d50519a53752714c54c0c11b27fbd870dc7b5fb2467d57e6b65fb52ba83ea09.png)

Claude sees this small schema and automatically expands it into the full text editor tool specification behind the scenes.

## Practical Example[](https://academy.claude.com/courses/building-with-the-claude-api/the-text-edit-tool)

Let's see the text editor tool in action. When you ask Claude to work with files, it will use the tool to read, modify, and create files as needed.

For example, if you ask Claude to "Open the ./main.py file and summarize its contents", Claude will:

1. Use the text editor tool to view the file
2. Read the contents
3. Provide you with a summary

You can take this further by asking Claude to modify files. For instance: "Open the ./main.py file and write out a function to calculate pi to the 5th digit. Then create a ./test.py file to test your implementation."

Claude will:

1. View the existing main.py file
2. Replace its contents with a new implementation including the pi calculation function
3. Create a new test.py file with appropriate unit tests

## Why Use the Text Editor Tool?[](https://academy.claude.com/courses/building-with-the-claude-api/the-text-edit-tool)

You might wonder why this tool exists when modern code editors already have AI assistants built in. The text editor tool becomes valuable in scenarios where:

- You're building applications that need to programmatically edit files
- You're working in environments without access to full-featured code editors
- You want to integrate file editing capabilities directly into your Claude-powered applications

Essentially, the text editor tool lets you replicate much of the functionality of a fancy AI-powered code editor within your own applications, giving you fine-grained control over how Claude interacts with your file system.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 005\_text\_editor\_tool.ipynb, the notebook for this lesson.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
