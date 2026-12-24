Lesson 59 of 67 · Building with the Claude APIClaude Code in action



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Claude Code in action

Lesson 596 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fclaude-code-in-action)

Embedded media: https://www.youtube-nocookie.com/embed/FJTSUsIgvzk?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=FJTSUsIgvzk)

Download `app_starter.zip` from the Downloads section at the end of this lesson, and unzip it into a new folder. [Install uv(opens in new tab)](https://docs.astral.sh/uv/getting-started/installation/) if you don't have it. Follow the setup steps in the project's `README.md`, then start Claude Code in the project's folder.

Claude Code isn't just a tool for writing code - it's designed to work alongside you throughout every phase of a software project. Think of it as another engineer on your team who can handle everything from initial setup to deployment and support.

![Five project phases, Discover, Design, Build, Deploy and "Support and Scale", each with three Claude Code tasks.](https://academy.claude.com/assets/media/75870c12a77b65c49c1dca513d3185f6c6b4ef834ec50693930c42ec9e6b22c7.jpg)

## The /init Command[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

When you start working with Claude Code on a project, the first thing you'll want to do is run the `/init` command. This tells Claude to scan your entire codebase and understand your project's structure, dependencies, coding style, and architecture.

Claude summarizes everything it learns in a special file called `CLAUDE.md`. This file automatically gets included as context in all future conversations, so Claude remembers important details about your project.

You can have multiple CLAUDE.md files for different scopes:

- **Project** - Shared between all engineers working on the project
- **Local** - Your personal notes that aren't checked into git
- **User** - Used across all your projects

When running `/init`, you can add special directions for areas you want Claude to focus on. The generated file will include build commands, coding guidelines, and project-specific patterns that Claude should follow.

![Claude Code terminal with "/init" typed and the suggestion "Initialize a new CLAUDE.md file with codebase documentation".](https://academy.claude.com/assets/media/8c58fa20841988d5575a0a2945a5c28c1b91de3e9dc219d7124bc7b1d00590b7.jpg)

To add a note later, ask Claude to put it in your CLAUDE.md file. For example: `Add "Always use descriptive variable names" to CLAUDE.md`. You can also run `/memory` to open the file yourself.

## Common Workflows[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

Claude works best when you approach it as an effort multiplier. The more context and structure you provide, the better results you'll get. Here's the most effective workflow:

![Three-step workflow: feed context into Claude, tell it to plan a solution, then ask it to implement, described below.](https://academy.claude.com/assets/media/36bb6cefda973951d74b6802cbf419dcf534e0a4670600726efbd6c377a26b6d.jpg)

### Step 1: Feed Context into Claude[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

Before asking Claude to build something, identify files in your codebase that are relevant to the feature you want to create. Ask Claude to read and analyze these files first. This gives Claude examples of your coding patterns and existing functionality it can build upon.

### Step 2: Tell Claude to Plan a Solution[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

Instead of jumping straight to implementation, ask Claude to think through the problem and create a plan. Tell Claude specifically not to write any code yet - just focus on the approach and steps needed.

### Step 3: Ask Claude to Implement the Solution[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

Once you have a solid plan, ask Claude to implement it. Claude will write code based on the context and planning work you've already done together.

## Test-Driven Development Workflow[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

For even better results, you can use a test-driven approach:

![Claude Code terminal in VS Code with /clear typed, its help reading "Clear conversation history and free up context".](https://academy.claude.com/assets/media/782fe3ea4ddc18e7561231913e54e244618f02b5f4a201102b46f298335854b5.jpg)

1. **Feed context into Claude** - Same as before, show Claude relevant files
2. **Ask Claude to think of test cases** - Have Claude brainstorm what tests would validate your new feature
3. **Ask Claude to implement those tests** - Select the most relevant tests and have Claude write them
4. **Ask Claude to write code that passes the tests** - Claude will iterate on the implementation until all tests pass

This approach often produces more robust code because Claude has clear success criteria to work toward.

## Practical Example[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

Here's how these workflows look in practice. Let's say you want to add a document conversion tool to an existing project:

```
// First, ask Claude to read relevant files
> Read the math.py and document.py files

// Then ask for planning (not implementation)
> Plan to implement document_path_to_markdown tool:
1. Create a function that:
   - Takes a file path parameter
   - Validates the file exists  
   - Determines file type from extension
   - Reads binary data from file
   - Leverages existing binary_document_to_markdown function
   - Returns markdown string
2. Add appropriate documentation
3. Register the tool with MCP server
4. Add tests

// Finally, ask for implementation
> Implement the plan
```



Claude will then create the function, update the necessary files, write tests, and even run the test suite to verify everything works correctly.

## Additional Commands[](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)

Claude Code includes several helpful commands:

- `/clear` - Clears conversation history and resets context
- `/init` - Scans codebase and creates CLAUDE.md documentation
- `/memory` - Opens your CLAUDE.md files for editing

Claude can also handle routine development tasks like staging and committing changes to git, running tests, and managing dependencies. Instead of switching between your editor and terminal, you can ask Claude to handle these tasks while you focus on the bigger picture.

The key to success with Claude Code is remembering that it's designed to be a collaborative partner, not just a code generator. The more context and structure you provide, the more effectively Claude can help you build and maintain your projects.

## Downloads

- 

  ### Starter project (app\_starter.zip)

  Contains the Python project for this lesson.

  [Download](https://academy.claude.com/assets/v1/app_starter-d6m4umxy.zip)

Was this helpful?
