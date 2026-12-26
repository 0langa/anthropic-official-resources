Lesson 51 of 66 · Claude on Google CloudProject setup



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Project setup

Lesson 517 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fproject-setup)

Embedded media: https://www.youtube-nocookie.com/embed/\_oL0cLwhvkM?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=_oL0cLwhvkM)

We're going to build a CLI-based chatbot that demonstrates how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

## What We're Building[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)

Our chatbot will allow users to interact with a collection of documents through natural language. The system consists of two main components:

- An MCP client that handles user interactions and communicates with Claude
- An MCP server that provides tools for reading and updating documents

![Our server holds our MCP client, which talks both ways with our MCP server, whose tools read and update four documents.](https://academy.claude.com/assets/media/64226d5d22dbeb8af1c41085ed118e4c1f7319166b5ab2f17945e8135bece6b0.png)

The server will expose two tools to Claude:

- Tool to read a document's contents
- Tool to update a document's contents

All documents are stored in memory for simplicity - they include files like document.pdf, spreadsheet.xlsx, report.txt, and spec.md.

## Important Architecture Note[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)

In real-world projects, you typically implement either an MCP client or an MCP server, not both. You might build:

- Just an MCP server to expose your service's capabilities to AI models
- Just an MCP client to connect to existing MCP servers built by other developers

![Diagram of our server containing the MCP client, which connects both ways to a separate MCP server.](https://academy.claude.com/assets/media/255c982da24359c7bf040bce9332b011a99def1dff920e38b1351a878881c9d4.png)

We're building both components in this project purely for educational purposes - to understand how they communicate and work together.

## Project Setup[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)

Download `cli_project.zip` from the Downloads section at the end of this lesson and extract it to your preferred development directory. Open your code editor in the project folder.

## Configuration[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)

The project includes a README.md file with detailed setup instructions. You'll need to:

1. Add your Anthropic API key to the .env file
2. Install dependencies using either UV (recommended) or pip

![The project README.md, with Step 1 to set ANTHROPIC_API_KEY in the .env file and Step 2 to install dependencies.](https://academy.claude.com/assets/media/81b4c8f4398237590110db4cc2dc362374c422a62fc75ae99096a4d76d6dc00c.png)

The .env file should contain:

bash

```
ANTHROPIC_API_KEY="your-api-key-here"
```

## Running the Project[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)

Once setup is complete, navigate to your project directory in the terminal and run:

bash

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

You should see a chat prompt appear. Test it by asking a simple question like "what's 1+1?" to verify everything is working correctly.

The starter project already includes basic chat functionality with Claude. In the following videos, we'll add MCP server capabilities and document management features to create a fully functional document-aware chatbot.

## Downloads

- 

  ### Starter project (cli\_project.zip)

  The chatbot project you build on for the rest of this section.

  [Download](https://academy.claude.com/assets/v1/cli_project-nyyqxfy9.zip)
- 

  ### Completed project (cli\_project\_COMPLETE.zip)

  The finished version, for checking your work.

  [Download](https://academy.claude.com/assets/v1/cli_project_COMPLETE-b23twvys.zip)

Was this helpful?
