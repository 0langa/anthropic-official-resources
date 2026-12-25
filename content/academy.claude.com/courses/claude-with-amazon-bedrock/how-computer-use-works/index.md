Lesson 64 of 65 · Claude with Amazon BedrockHow Computer Use works



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# How Computer Use works

Lesson 643 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fhow-computer-use-works)

Embedded media: https://www.youtube-nocookie.com/embed/O2lmnWbPlHE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=O2lmnWbPlHE)

Computer use in Claude works exactly like regular tool use - it's built on the same foundation you're already familiar with. The key difference is that instead of calling a weather API or database function, Claude is making requests to control a computer interface.

## Tool Use Refresher[](https://academy.claude.com/courses/claude-with-amazon-bedrock/how-computer-use-works)

Before diving into computer use, let's quickly review how standard tool use works. When you want Claude to use a tool, you send a request that includes both a user message and a tool schema. The tool schema describes the additional functionality you want to expose to Claude.

![Our server sends Claude the message "What's the weather in San Francisco?" and the get_weather_schema tool schema.](https://academy.claude.com/assets/media/f4d077c8292d0a37e95c2ddca623e45dbac42d8ef11e281a3d89e7b135059873.png)

Here's the typical flow:

1. You send Claude a question along with available tool schemas
2. Claude analyzes the request and decides it needs to use a tool
3. Claude responds with a tool use request containing the tool name and required inputs
4. Your server executes the tool function and returns the result
5. You send the tool result back to Claude

![Our server sends get_weather_schema; Claude replies with a toolUse naming get_weather, and our function returns "Sunny".](https://academy.claude.com/assets/media/d9d83a6056318aa99872c9bb70b721797ba4223cbf93c0144b7509b761317648.png)

For example, if you ask about weather in San Francisco, Claude might call a `get_weather` function with the location parameter, your server fetches the weather data, and you return the result to Claude.

![Our server asks Claude a question with a list of tools, Claude decides to use a tool, we run code and send the result back.](https://academy.claude.com/assets/media/b58e95288655e5f2490b8be8b68ad763c8cbc0964b650cf39c9c78851ab87581.png)

## Computer Use: Same Flow, Different Tool[](https://academy.claude.com/courses/claude-with-amazon-bedrock/how-computer-use-works)

Computer use follows this exact same pattern. The difference is in what the "tool" actually does - instead of fetching weather data, it simulates computer interactions like mouse clicks and keyboard input.

![Three messages between our server and Claude for a tool that operates a computer, run in a Docker container with Firefox.](https://academy.claude.com/assets/media/7c359ef8d7714fbf80176d332343ccebb580752c41150025ac825314669c02ee.png)

When you enable computer use, you send Claude a special tool schema that gets automatically expanded behind the scenes. What starts as a simple schema on your end becomes a comprehensive interface that tells Claude it can perform actions like:

- Mouse movements and clicks
- Keyboard input and key combinations
- Taking screenshots
- Scrolling and other interface interactions

![Our small computer_20250124 schema expands into a long one with action, coordinate, duration and text properties.](https://academy.claude.com/assets/media/3cb7af73c4a24c1861183ce69a0372cbf06e92950c492e522512c7c9fccb8d07.png)

The tool schema you send is minimal, but it automatically converts into a detailed specification that includes all the computer interaction capabilities Claude needs.

![Minimal computer tool schema with display size, expanded into "action", "coordinate", "duration" and "text" properties.](https://academy.claude.com/assets/media/106668c3e02cf97566f702349a7ac220bacc904b69c30f81009bc7ded4e5c8a0.png)

## The Technical Implementation[](https://academy.claude.com/courses/claude-with-amazon-bedrock/how-computer-use-works)

To make computer use work, you need a computing environment that can programmatically execute the actions Claude requests. The reference implementation uses a Docker container running Firefox, along with code that can simulate keypresses and mouse movements.

When Claude decides to interact with the computer, it sends a tool use request just like any other tool. Your server receives this request and executes the corresponding action in the containerized environment - whether that's clicking a button, typing text, or taking a screenshot.

The important thing to understand is that Claude isn't directly controlling a computer. It's making tool requests, and your infrastructure translates those requests into actual computer interactions.

## Getting Started[](https://academy.claude.com/courses/claude-with-amazon-bedrock/how-computer-use-works)

You don't need to build this infrastructure from scratch. Anthropic provides a reference implementation that handles all the complex parts for you.

To set up computer use, you need:

1. A Docker runtime installed on your system
2. An AWS access key that can only call Claude on Bedrock
3. The reference implementation from the Anthropic quickstarts repository

Set it up with the guide's [access key command(opens in new tab)](https://github.com/anthropics/claude-quickstarts/tree/main/computer-use-demo) and a Bedrock-only key, because Claude can read any key you pass in.

Before you run the command:

- If your key has no session token, delete both `AWS_SESSION_TOKEN` lines.
- Add `127.0.0.1:` to all four ports to keep them local, as in `-p 127.0.0.1:5900:5900`.

Once you have these prerequisites, you can start the Docker container with a single command. This gives you access to the same interface shown in the demonstrations - a chat interface on the left where you can talk to Claude, and a browser environment on the right where Claude can interact with web pages and applications.

![Claude Computer Use Demo: a chat panel warning never to give access to sensitive accounts or data, beside Firefox.](https://academy.claude.com/assets/media/95ea027141baec80d881a0cae3713ede1ad920c6a2dd8bdc65e1421b3f8e675c.png)

The setup process is straightforward, and the full setup guide is available in the Anthropic quickstarts repository on GitHub. This reference implementation provides everything you need to start experimenting with Claude's computer use capabilities.

Was this helpful?
