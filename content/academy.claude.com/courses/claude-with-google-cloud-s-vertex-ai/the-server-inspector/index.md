Lesson 53 of 66 · Claude on Google CloudThe server inspector



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# The server inspector

Lesson 534 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fthe-server-inspector)

Embedded media: https://www.youtube-nocookie.com/embed/rob9Wi4kyoQ?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=rob9Wi4kyoQ)

When building MCP servers, you need a way to test your functionality without connecting to a full application. The Python MCP SDK includes a built-in browser-based inspector that lets you debug and test your server in real-time.

## Starting the Inspector[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)

First, make sure your Python environment is activated (check your project's README for the exact command). Then run the inspector with:

bash

```
# If using uv (recommended)
mcp dev mcp_server.py

# If using pip, without uv
npx @modelcontextprotocol/inspector mcp run mcp_server.py
```

This starts a development server and gives you a local URL (typically on port 6277) to access the inspector in your browser.

![Terminal output: proxy server listening on port 6277 and MCP Inspector is up and running at http://127.0.0.1:6274.](https://academy.claude.com/assets/media/19b987b5529baeb03bed9b07e03fd0d0c56298a716b439dc896de8898f1d2b3f.png)

## Using the Inspector Interface[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)

The pictures here and the video show version 1 of the inspector, but `mcp dev` now starts version 2, which needs Node.js 22.19 or later. In version 2, you turn on the switch on your server's card instead of clicking "Connect", the **Tools** tab lists your tools without a "List Tools" button, and "Run Tool" is called "Execute Tool".

![The MCP inspector before connecting, with standard input/output transport, a "Connect" button and status "Disconnected".](https://academy.claude.com/assets/media/b71855041936bb82ba63e92710c498b45c405ca4965b1df73317262d3882ce88.png)

After clicking "Connect" to start your MCP server, you'll see a navigation bar with sections for:

- Resources
- Prompts
- Tools
- Other server capabilities

## Testing Your Tools[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)

The Tools section is where you'll spend most of your debugging time. Click "List Tools" to see all the tools your server provides.

![MCP Inspector Tools tab after clicking "List Tools", listing read_doc_contents and edit_document with a description of each.](https://academy.claude.com/assets/media/f52575beb9b624156b5d72a5be3235a039335927125dcbefe10d99eef767f749.png)

When you select a tool, the right panel shows its details and provides input fields for testing. For example, to test the `read_doc_contents` tool:

1. Select the tool from the list
2. Enter a document ID (like "deposition.md")
3. Click "Run Tool"
4. Check the results for success and expected output

![MCP Inspector Tools tab listing the read_doc_contents and edit_document tools, with a doc_id field and Run Tool button.](https://academy.claude.com/assets/media/cb9b3c821130bee229aefb94456017fd04d46e53b1d24a91aef58a83d49b31a4.png)

## Testing Tool Interactions[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)

You can test multiple tools in sequence to verify they work together correctly. For instance, after using the `edit_document` tool to modify content:

![MCP Inspector edit_document form with doc_id deposition.md, old_str "This" and new_str "A report", and Tool Result: Success.](https://academy.claude.com/assets/media/768ecb1a50bbf0db37a9ba8dcc98e3147cac24f121fd043a0e530ee5d41dc96d.png)

Run the `read_doc_contents` tool again with the same document ID to confirm your changes were applied:

![MCP inspector: read_doc_contents on "deposition.md" shows Tool Result Success and text starting "A report deposition covers".](https://academy.claude.com/assets/media/14cce52c52772af7b18d1a65cd32117d8883c297c738859ddf7b2aff22663d00.png)

## Development Workflow[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)

The inspector creates an efficient development loop:

- Make changes to your MCP server code
- Test individual tools with various inputs
- Verify tool interactions work as expected
- Debug issues without needing a full application setup

This browser-based testing environment is essential for MCP server development. It saves time by letting you catch issues early and verify functionality before integrating with Claude or other applications.

Was this helpful?
