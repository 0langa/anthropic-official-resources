Lesson 33 of 66 · Claude on Google CloudThe web search tool



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# The web search tool

Lesson 337 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fthe-web-search-tool)



If your Google Cloud project belongs to an organization, this tool is off until an administrator [allows web search(opens in new tab)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/partner-models/claude/web-search). Without that, requests that use it fail with a 400 error. For Claude Haiku 4.5, the model in this course, the rule applies from December 2, 2026.

Embedded media: https://www.youtube-nocookie.com/embed/Yb0xWR3EdEA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Yb0xWR3EdEA)

The notebooks for this course aren't available here.

Claude includes a built-in web search tool that lets it search the internet for current or specialized information to answer user questions. Unlike other tools where you need to provide the implementation, Claude handles the entire search process automatically - you just provide a simple schema.

![Our server asks about the latest quantum computing developments, then Claude searches the web and answers from three results.](https://academy.claude.com/assets/media/f1edc5de25d4a7012a5234100ec3f4c0b7e19dff55beb5188ab2fd847eecba51.png)

## Setting Up the Web Search Tool[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-web-search-tool)

To use the web search tool, you create a schema object. The `type` and `name` fields are required, and `max_uses` is optional:

python

```
web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search", 
    "max_uses": 5
}
```

The `max_uses` field limits how many searches Claude can perform in a single turn. Claude might do follow-up searches based on initial results, so this prevents excessive searches.

## How It Works[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-web-search-tool)

When you include the web search schema in your tools list, Claude will automatically decide when to search based on your question. For example, asking "What's the best exercise for gaining leg muscle?" might trigger a search for current fitness research.

The response contains several types of blocks:

- **TextBlock** - Claude's explanation of what it's doing
- **ServerToolUseBlock** - Shows the exact search query Claude used
- **WebSearchToolResultBlock** - Contains the search results
- **WebSearchResultBlock** - Individual search results with titles and URLs
- **CitationsWebSearchResultLocation** - Specific text citations supporting Claude's statements

## Restricting Search Domains[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-web-search-tool)

You can limit searches to specific domains using the optional `allowed_domains` field. This is particularly useful when you want authoritative sources:

python

```
web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search",
    "max_uses": 5,
    "allowed_domains": ["nih.gov"]
}
```

This ensures Claude only searches trusted domains like government health sites instead of random fitness blogs with potentially unreliable information.

## Rendering Search Results[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-web-search-tool)

The response structure is designed for rich UI rendering. You typically:

- Display text blocks as regular content
- Show web search results as a reference list at the top
- Render citations inline with links back to source material
- Highlight cited text to show how Claude supports its statements

This creates a transparent experience where users can verify Claude's sources and understand how it arrived at its conclusions. The citation system helps build trust by showing the evidence behind Claude's responses.

Was this helpful?
