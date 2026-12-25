Lesson 63 of 65 · Claude with Amazon BedrockComputer Use



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Computer Use

Lesson 633 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fcomputer-use)

Embedded media: https://www.youtube-nocookie.com/embed/HfZFWGmX-JE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=HfZFWGmX-JE)

Computer use is a powerful feature that lets Claude interact directly with desktop environments, essentially giving it the ability to control a computer like a human would. This opens up entirely new possibilities for automation, testing, and complex workflows that go beyond simple text generation.

![Roadmap of three stages: a demonstration of computer use, how computer use works, and setting up a reference implementation.](https://academy.claude.com/assets/media/4b5ec9792d6955bb4389f95219aaffbced39e4ee1bff425fc72d7cd1adcc9c13.png)

## What Computer Use Can Do[](https://academy.claude.com/courses/claude-with-amazon-bedrock/computer-use)

Instead of just describing what to do or generating code, Claude can actually perform tasks by:

- Taking screenshots to see what's on screen
- Clicking buttons and links
- Typing text into forms and applications
- Navigating between different applications and browser tabs
- Following multi-step processes that require visual feedback

This makes it particularly valuable for tasks like quality assurance testing, where you need to interact with a user interface and verify that everything works as expected.

## Real-World Example: Automated QA Testing[](https://academy.claude.com/courses/claude-with-amazon-bedrock/computer-use)

Here's a practical scenario that shows the power of computer use. Imagine you've built a React component with an autocomplete feature - users can type `@` to mention files or resources. The component seems to work fine at first glance, but you want to thoroughly test it for edge cases.

![Text area headed "What do you want to build?" containing "Test" and a mention chip "@document.pdf" with the cursor after it.](https://academy.claude.com/assets/media/c476223dcd1df89d3467a3207760914269daf2f98aad5e61e257dbeec7ce8db4.png)

Rather than manually testing every scenario yourself, you can set up Claude with computer use to handle the QA process. You provide Claude with specific test cases to run:

1. Verify that typing "Did you read @" displays autocomplete options
2. Test that pressing Enter properly adds a mention to the text area
3. Check that pressing backspace after adding mentions shows the autocomplete list in the correct position

![Claude calls the computer tool with action "key" and text "Return", and "@document.pdf" becomes a mention in the text area.](https://academy.claude.com/assets/media/550676db0431879659b96f5ef02ba8936f8bba9af8ba01fb616c7d66ffe71d3e.png)

Claude will systematically work through each test case, taking screenshots, interacting with the interface, and documenting what happens. In this example, Claude discovered that while the first two tests passed, the third one failed - the autocomplete dropdown was appearing in the wrong location when users pressed backspace.

![Claude's report: Backspace Autocomplete Positioning fails, with the "document.pdf" list shown at the top of the page.](https://academy.claude.com/assets/media/7644029498ffc8e35056380d5ae29ddf68c110a9e3f05bafbc73991ee2629afe.png)

## How the Testing Process Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/computer-use)

When you give Claude a testing task, it follows a structured approach:

- Opens a browser and navigates to your application
- Executes each test case step by step
- Takes screenshots to verify visual behavior
- Refreshes the page between tests to ensure clean state
- Documents results with specific details about what passed or failed
- Provides a summary report with actionable findings

The key advantage is that Claude can catch issues you might miss during manual testing, and it can run the same tests consistently every time you make changes to your code.

## Setting Up Computer Use[](https://academy.claude.com/courses/claude-with-amazon-bedrock/computer-use)

Computer use runs in an isolated environment for security. The typical setup involves:

- A Docker container running a desktop environment
- A browser instance that Claude can control
- A chat interface where you give Claude instructions

The container lowers the risk to your data and system, but some risk remains. Claude sometimes follows instructions it finds in a webpage or image, so keep sensitive data out of the container. Read the [security considerations(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) before you start.

## Best Practices for Computer Use[](https://academy.claude.com/courses/claude-with-amazon-bedrock/computer-use)

When working with computer use, keep these guidelines in mind:

- Be specific about what you want Claude to test or accomplish
- Provide clear success criteria for each task
- Break complex workflows into smaller, manageable steps
- Always run computer use in isolated environments
- Review Claude's findings and verify important results manually

Computer use represents a significant step forward in AI capabilities, moving from generating text about tasks to actually performing them. Whether you're doing QA testing, automating repetitive workflows, or exploring complex applications, it can save substantial time while providing consistent, documented results.

Was this helpful?
