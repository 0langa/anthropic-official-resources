[All courses](https://academy.claude.com/courses)

# Give Claude the right context

Send Claude the files it needs, make your requests more efficient, and help your agent work on longer tasks.

Free course11 lessons · 2 hr

[Start course](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context)

[![](https://academy.claude.com/assets/v1/hero-f4esoon7.png)Lesson 1 · Send Claude an image or a PDF12 min](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)

## What you’ll be able to do

[01Send Claude your filesAdd an image or a PDF to a request, or upload a file once and reuse it.Lessons 1–2Start at lesson 1](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)[02Show where Claude’s answers come fromHave Claude cite your documents, and send Claude only the ones that match a user’s question.Lessons 3–4Start at lesson 3](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)[03Make your budget go furtherCount tokens before you send a request, cache the parts that repeat, and batch requests that can wait.Lessons 5–8Start at lesson 5](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)[04Help your agent finish long tasksGive Claude just the tools and results it needs, summarize older messages with compaction (beta), and save key details to memory.Lessons 9–11Start at lesson 9](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)

LessonsLessonsAbout this courseAbout this course

## Lessons

Go in order, or jump to the one you need.

### 01 Put a file in a request

[![](https://academy.claude.com/assets/v1/send-an-image-or-a-pdf-bo9cwka7.png)Send Claude an image or a PDFLesson 1 · Read · 12 minStart](https://academy.claude.com/courses/give-claude-the-right-context/send-an-image-or-a-pdf)[![](https://academy.claude.com/assets/v1/reuse-a-file-by-its-id-eragf1b9.png)Reuse a file with the Files APILesson 2 · Read · 8 min](https://academy.claude.com/courses/give-claude-the-right-context/reuse-a-file-by-its-id)

### 02 Answers that point to their sources

[![](https://academy.claude.com/assets/v1/turn-on-citations-lqz678ok.png)Show where Claude's answers about your documents come fromLesson 3 · Read · 8 min](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)[![](https://academy.claude.com/assets/v1/pass-retrieved-passages-as-search-results-gye7qfgc.png)Send Claude only the documents that match a user's questionLesson 4 · Read · 9 min](https://academy.claude.com/courses/give-claude-the-right-context/pass-retrieved-passages-as-search-results)

### 03 Count, cache, and batch

[![](https://academy.claude.com/assets/v1/count-tokens-before-you-send-i0bf96zd.png)Check a request's size and cost before you send itLesson 5 · Read · 8 min](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)[![](https://academy.claude.com/assets/v1/cache-the-part-every-request-shares-je4yh0g1.png)Use prompt caching for system prompts and documentsLesson 6 · Read · 10 min](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)[![](https://academy.claude.com/assets/v1/cache-a-long-conversation-y73rec8l.png)Cache a conversation that has many turnsLesson 7 · Read · 14 min](https://academy.claude.com/courses/give-claude-the-right-context/cache-a-long-conversation)[![](https://academy.claude.com/assets/v1/send-many-requests-in-one-batch-e3o7wy1h.png)Send Claude hundreds of requests in one batchLesson 8 · Read · 8 min](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch)

### 04 Keep an agent inside its context window

[![](https://academy.claude.com/assets/v1/find-where-an-agents-tokens-go-lhjj99w4.png)Use tokens efficiently so your AI agent can finish long tasksLesson 9 · Read · 10 min](https://academy.claude.com/courses/give-claude-the-right-context/find-where-an-agents-tokens-go)[![](https://academy.claude.com/assets/v1/add-compaction-to-a-long-running-agent-j4bq5cl0.png)Use server-side compaction to keep your AI agent working on long tasksLesson 10 · Read · 10 min](https://academy.claude.com/courses/give-claude-the-right-context/add-compaction-to-a-long-running-agent)[![](https://academy.claude.com/assets/v1/add-the-memory-tool-to-a-long-running-agent-hfnv834r.png)Use the memory tool to save details your AI agent needs laterLesson 11 · Read · 12 min](https://academy.claude.com/courses/give-claude-the-right-context/add-the-memory-tool-to-a-long-running-agent)

### Finish

[![](https://academy.claude.com/assets/v1/course-quiz-ge7m46ro.png)Course quizQuiz · 12 min](https://academy.claude.com/courses/give-claude-the-right-context/course-quiz)

## About this course

Documents and search results you send go into Claude's context window. A long PDF takes up many tokens there. Each turn of a growing conversation adds more tokens.

This course teaches you to give Claude the right files and search results, know their cost in tokens, and fit them inside the context window.

When you finish, you can keep an agent going through many turns without running out of room in the context window. You can save time and money by caching the system prompt or documents that every request repeats. And with citations on, your users can check Claude's answers against your documents.

## Prerequisites

You should have made a first request already. The agent lessons also assume you know tool calls and the agent loop, which Claude Platform 101 teaches. The code is Python, and reading it is enough.

## Who this course is for

This course fits you if your requests are growing toward the limit of Claude's context window. For example, your app sends more and more files, or your agent's conversations keep getting longer.

The lessons use the Messages API, one of two ways to build with Claude. You write each request and any agent loop yourself. The other way is [Claude Managed Agents(opens in new tab)](https://platform.claude.com/docs/en/managed-agents/overview), now in beta. It runs the loop and tools for you, reads files you upload, and has prompt caching and compaction built in.

## What you’ll learn

By the end of this course, you’ll be able to

- Send Claude an image or a PDF in an API request, as base64, by URL or by file\_id
- Upload a file once with the Files API, then reuse it across Claude requests by its file\_id
- Turn on citations for your documents so Claude's answers point to their sources
- Pass your RAG app's retrieved passages as search result content blocks so Claude can cite them
- Count a Claude API request's input tokens with the token counting API before you send it
- Add prompt caching to the text many requests start with, such as a system prompt, by marking where it ends
- Add prompt caching to a conversation with many turns and confirm cache reads in the response's usage field
- Send many Claude API requests in one Message Batch, then match each result or failure to its request by custom\_id
- Find where an agent's tokens go, then cut them with tool search, context editing or programmatic tool calling
- Keep a long-running Claude API agent inside its context window with server-side compaction, which summarizes older turns
- Add Claude's memory tool to a long-running agent so it keeps key facts after compaction summarizes older turns

## Who this is for

Developers who use the Messages API for large files, long conversations, or agents. You’ll leave ready to use tokens efficiently and keep requests inside Claude’s context window.

## Before you start

If you’ve made a Claude API request and can read Python, you’re ready. Lessons 9 to 11 assume you know tool calls and the agent loop, which Claude Platform 101 teaches.

## Who this is for

Developers who use the Messages API for large files, long conversations, or agents. You’ll leave ready to use tokens efficiently and keep requests inside Claude’s context window.

## Before you start

If you’ve made a Claude API request and can read Python, you’re ready. Lessons 9 to 11 assume you know tool calls and the agent loop, which Claude Platform 101 teaches.
