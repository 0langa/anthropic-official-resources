Lesson 32 of 67 · Building with the Claude APIIntroducing Retrieval Augmented Generation



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Introducing Retrieval Augmented Generation

Lesson 325 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Fintroducing-retrieval-augmented-generation)

Embedded media: https://www.youtube-nocookie.com/embed/YF8FHkcfHMw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=YF8FHkcfHMw)

Retrieval Augmented Generation (RAG) is a technique that helps you work with large documents that are too big to fit into a single prompt. Instead of cramming everything into one massive prompt, RAG breaks documents into chunks and only includes the most relevant pieces when answering questions.

## The Problem with Large Documents[](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)

Imagine you have an 800-page financial document and want to ask Claude specific questions about it, like "What risk factors does this company have?" You need to get the relevant information from the document to Claude somehow, but there are limits to how much text you can include in a prompt.

![The document is private, so Claude has no idea what it contains, with sections such as Executive Summary and Risk Factors.](https://academy.claude.com/assets/media/9336e1577fd9c397b25891aef6ab72ae5cea185403ce12afb76a0566caf23337.jpg)

## Option 1: Include Everything in the Prompt[](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)

The first approach is straightforward - extract all text from the document and stuff it into your prompt along with the user's question. Your prompt might look like this:

```
Answer the user's question about the financial document.

<user_question>
{user_question}
</user_question>

<financial_document>
{financial_document}
</financial_document>
```



![The whole financial report fed into the prompt above, headed "Possibly not the best solution", with limitations listed below.](https://academy.claude.com/assets/media/0796a27b99d2c77ccbc31d43070d0943b40e7fb8e1668fde77ab94a7a7d877b2.jpg)

This approach has serious limitations:

- There's a hard limit on prompt length - your document might be too long
- Claude becomes less effective with very long prompts
- Larger prompts cost more to process
- Larger prompts take longer to process

## Option 2: Break Documents into Chunks[](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)

RAG takes a smarter approach. First, you break the document into smaller chunks during a preprocessing step. Then, when a user asks a question, you find the chunks most relevant to their question and only include those in your prompt.

![Financial report split into six chunks of text, such as Strategy Outlook, Balance Sheet and Auditor's Report.](https://academy.claude.com/assets/media/4d4ba32470789119f07aa38a33c0cf0ab06879fcc0898efaa0a419d96ec941d7.jpg)

Here's how it works: if someone asks "What risks does this company face?" you'd search through your chunks, find the "Risk Factors" section, and include just that relevant chunk in your prompt.

![Six chunks such as Strategy Outlook, Balance Sheet and Market Data, with the user's question and a chunk fed into the prompt.](https://academy.claude.com/assets/media/c853f036f94bee925a22769e20c8725ceac55ea509fb3eb3541e39711327a239.jpg)

## Benefits of RAG[](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)

- Claude can focus on only the most relevant content
- Scales up to very large documents
- Works with multiple documents
- Smaller prompts cost less and run faster

## Challenges with RAG[](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)

- Requires a preprocessing step to chunk documents
- Need a search mechanism to find "relevant" chunks
- Included chunks might not contain all the context Claude needs
- Many ways to chunk text - which approach is best?

For example, you could split documents into equal-sized portions, or you could create chunks based on document structure like headers and sections. Each approach has trade-offs you'll need to evaluate for your specific use case.

## When to Use RAG[](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)

RAG involves many technical decisions and requires more work than simply including everything in a prompt. You'll need to analyze whether the benefits outweigh the complexity for your particular application. It's especially valuable when working with very large documents, multiple documents, or when you need to optimize for cost and performance.

The key insight is that RAG trades simplicity for scalability and efficiency. While it requires more upfront work to implement properly, it enables you to work with document collections that would be impossible to handle with simple prompt stuffing.

Was this helpful?
