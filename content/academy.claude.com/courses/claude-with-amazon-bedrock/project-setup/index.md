Lesson 50 of 65 · Claude with Amazon BedrockProject setup



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Project setup

Lesson 501 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fproject-setup)

Embedded media: https://www.youtube-nocookie.com/embed/6\_ksLwM5UaU?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=6_ksLwM5UaU)

The files mentioned in this video aren't available here.

We're going to build our own CLI-based chatbot to better understand how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

## What We're Building[](https://academy.claude.com/courses/claude-with-amazon-bedrock/project-setup)

Our chatbot will be a command-line interface that allows users to chat with a set of documents. Here's what the system will include:

- A CLI-based chatbot interface
- Document reading and editing capabilities for Claude
- Document "mention" functionality using `@doc_name` syntax
- Command execution with `/command_name` syntax
- A collection of fake documents stored in memory

![Typing @ in a prompt lists deposition.md, design.md, financials.md, outlook.md, plan.md and spec.md, all labeled "Resource".](https://academy.claude.com/assets/media/d46a61c16751d7e35792bfa377ae844576ea6143bc2a3c771498df206e2c3de5.png)

## System Architecture[](https://academy.claude.com/courses/claude-with-amazon-bedrock/project-setup)

The project consists of three main components working together:

- **Our MCP Client** - Handles user interaction and chat interface
- **Our MCP Server** - Provides tools for document operations
- **Document Storage** - In-memory collection of various file types

![Our server holds our MCP client, which talks both ways with our MCP server, whose tools read and update four documents.](https://academy.claude.com/assets/media/1107d9787fc784464d22b16d654648dbe1d667fccc7aca95d7c85583c84285c8.png)

The MCP server will implement two core tools:

- Tool to read document contents
- Tool to update document contents

All documents (PDFs, spreadsheets, text files, markdown files) will be stored in memory rather than on disk, keeping the project simple and focused on MCP concepts.

## Important Architecture Note[](https://academy.claude.com/courses/claude-with-amazon-bedrock/project-setup)

In real-world projects, you typically implement either an MCP client or an MCP server - not both. You might:

- Build an MCP server to distribute a service to other developers
- Build an MCP client that connects to existing third-party MCP servers

![Diagram of our server containing the MCP client, which connects both ways to a separate MCP server.](https://academy.claude.com/assets/media/6909714683204404437ee6148c256e16adab43c03cc7f0bde89420a840cc1e7d.png)

Our project implements both components in a single codebase purely for educational purposes, so you can see how clients and servers interact with each other.

Was this helpful?
