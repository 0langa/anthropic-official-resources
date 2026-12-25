Lesson 65 of 65 · Claude with Amazon BedrockQualities of agents



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Qualities of agents

Lesson 653 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fqualities-of-agents)

Embedded media: https://www.youtube-nocookie.com/embed/DW1beSndnQA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=DW1beSndnQA)

After exploring Claude Code and Computer Use, we can identify key patterns that reveal what makes agents successful. Both tools demonstrate a systematic approach to problem-solving that relies on focused tool usage, environmental awareness, and iterative execution.

## How Agents Work in Practice[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

When Claude was asked to add a test for a specific corner case, it followed a clear pattern of tool usage. The agent made four distinct tool calls: two to read existing files, one to update a file, and one to run tests. This breakdown reveals something important about agent behavior.

![Claude Code adding a test for document_path_to_markdown, with the user input, tool calls and success criteria labeled.](https://academy.claude.com/assets/media/f5ad5bff08977290779432f4bf7ad736a0a15f0ff27771903c6e10b0af9ecc32.png)

Three of these calls were purely about gathering information from the environment - understanding the existing codebase before making changes. Only one call actually modified the environment. This pattern of "observe first, then act" appears consistently across both Claude Code and Computer Use.

Computer Use follows the same approach when testing web applications. Each tool call returns a screenshot, giving Claude immediate visual feedback about the current state of the interface. This constant feedback loop allows the agent to understand what's happening and adjust its next actions accordingly.

![Computer Use transcript: tool calls with actions "screenshot", "left_click" and "type", each returning a screenshot.](https://academy.claude.com/assets/media/f729ca3174769335bba7632b5af7b9b40bcdc9463cab2c57e19c20e8008d841f.png)

## Comparing Agent Approaches[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

Both Claude Code and Computer Use share several fundamental characteristics that make them effective:

![Table comparing Claude Code and Computer Use on six questions, from tool use to cost of an error, described below.](https://academy.claude.com/assets/media/327fc00b2bcbbddd68c521a6666ea996e1e8fe62727634f0c9ec0c5584d57c7c.png)

- **Tool-based execution:** Both systems use tools extensively and run them in loops until reaching success criteria or hitting an error
- **Environmental context:** Rather than relying on detailed prompts or RAG processes, they gather context directly through tool interactions
- **Focused toolsets:** Each agent has a small, well-defined set of tools with clear purposes
- **High-value, low-risk tasks:** Both tackle complex problems where mistakes are manageable
- **Low error costs:** Computer Use has very low error costs, while Claude Code has low but not negligible costs

## Key Qualities of Effective Agents[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

Based on these observations, successful agents share four critical qualities:

### Focused Tool Sets Running in Loops[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

Agents work best with a small number of simple, well-defined tools. They keep executing these tools until reaching an iteration limit, encountering an error, or meeting success criteria. This iterative approach allows for course correction and refinement.

### Context is Everything[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

Claude has no inherent knowledge of your specific environment. It needs tools to read from and understand the current state of whatever system it's working with. The quality of context gathering directly impacts agent performance.

### High Value Tasks with Low Error Costs[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

Agents excel at complex, knowledge-intensive work where mistakes won't cause major damage. Writing code is a perfect example - it requires significant expertise, but errors can be caught and fixed without catastrophic consequences. Avoid using agents for high-stakes decisions where errors could have serious economic or safety impacts.

### Continuous Evaluation[](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)

The only reliable way to build effective agents is through rigorous testing. Create evaluation criteria and continuously test your agent's performance against real scenarios. This feedback loop is essential for identifying weaknesses and improving reliability.

![Recap of the four qualities of effective agents described above, ending with testing your prompts and tool descriptions.](https://academy.claude.com/assets/media/138be9580cf8b3ff3595fb0ff9355ca6dc8a61a70d7b13cae4fe0ce01be10a10.png)

Understanding these patterns helps explain why Claude Code and Computer Use work so well - they're designed around these fundamental principles of effective agent architecture. When building your own agents, keep these qualities in mind to create systems that are both powerful and reliable.

Was this helpful?
