Lesson 64 of 67 · Building with the Claude APIRouting workflows



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Routing workflows

Lesson 645 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Frouting-workflows)

Embedded media: https://www.youtube-nocookie.com/embed/usj5WVAzW5A?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=usj5WVAzW5A)

Routing workflows solve a common problem in AI applications: different types of user requests need different handling approaches. Instead of using a one-size-fits-all prompt, you can categorize incoming requests and route them to specialized processing pipelines.

## The Problem with Generic Prompts[](https://academy.claude.com/courses/building-with-the-claude-api/routing-workflows)

Consider a social media marketing tool that generates video scripts from user topics. A user might enter "programming" or "surfing" as their topic, but these should produce very different types of content:

![Timed video scripts for the topics Programming and Surfing: one explains Python functions, the other celebrates surfing.](https://academy.claude.com/assets/media/c861b4e4c23f03be11fcb1abcf4d0a28ed345c73c3f06c91864f68b4ae94dbd1.jpg)

Programming topics call for educational content with clear explanations and definitions. Surfing topics work better with entertainment-focused scripts that emphasize excitement and visual appeal. A single generic prompt can't handle both effectively.

## Setting Up Content Categories[](https://academy.claude.com/courses/building-with-the-claude-api/routing-workflows)

The first step is defining the different types of content your application might need to generate. You might categorize requests into genres like:

- Entertainment - High-energy, culturally relevant content with trendy language
- Educational - Clear, engaging explanations with relatable examples
- Comedy - Sharp, unexpected content with clever observations and timing
- Personal vlog - Authentic, intimate content with conversational storytelling
- Reviews - Decisive, experience-based content highlighting strengths and weaknesses
- Storytelling - Immersive content using vivid details and emotional connection

![Table pairing each of the six video genres above with a full script generation prompt containing a "TOPIC" placeholder.](https://academy.claude.com/assets/media/b0c1eaf72ed561f17973769422d9e1eed68e38492e9cafe0bfe6a9253c0bc9a8.jpg)

Each category gets its own specialized prompt template. For example, the educational prompt might ask Claude to "develop a clear, engaging script that transforms complex information into digestible insights using relatable examples and thought-provoking questions."

## How Routing Works in Practice[](https://academy.claude.com/courses/building-with-the-claude-api/routing-workflows)

The routing process happens in two steps:

1. **Categorization** - Send the user's topic to Claude with a request to categorize it into one of your predefined genres
2. **Specialized Processing** - Use the category result to select the appropriate prompt template and generate content

![The server sends the categorization prompt below as a user message and Claude returns the assistant message "Educational".](https://academy.claude.com/assets/media/9e2cd80ddfae6fab473f7f31ffac7e9eba1e9fdfc1636fe521c73e7319b8c9dc.jpg)

For example, if a user enters "Python functions" as their topic, you'd first ask Claude to categorize it:

```
Categorize the topic of a video into one of the listed categories:
<topic>Python functions</topic>

<categories>
- Educational
- Entertainment  
- Comedy
- Personal vlog
- Reviews
- Storytelling
</categories>
```



Claude responds with "Educational", so you then use the educational prompt template to generate the actual script content.

![Server sends the educational prompt about Python functions to Claude, which replies with a placeholder educational script.](https://academy.claude.com/assets/media/d59a1066f0963fcd4a835cf9e8336aa30399554712455e1b8d9f006b99490f8f.jpg)

## Routing Workflow Architecture[](https://academy.claude.com/courses/building-with-the-claude-api/routing-workflows)

A routing workflow follows this pattern:

![Diagram of a router that sends the user input to only one of three paths, each a workflow, prompt, set of tools, etc.](https://academy.claude.com/assets/media/0b78f406652dc020251e48927c0156d40edc591b8cd47d13e56a1246e233f4fb.jpg)

- User input goes to a router component first
- The router categorizes the request using an initial Claude call
- Based on the category, the input gets forwarded to one specific processing pipeline
- Each pipeline can have its own workflow, prompts, or tools optimized for that category

The key insight is that user input only goes to one specialized pipeline, not all of them. This allows each pipeline to be highly optimized for its specific use case.

## When to Use Routing[](https://academy.claude.com/courses/building-with-the-claude-api/routing-workflows)

Routing workflows work well when:

- Your application handles diverse types of requests that need different approaches
- You can clearly define categories that cover your use cases
- The categorization step can be handled reliably by Claude
- The performance benefit of specialized processing outweighs the overhead of the routing step

This pattern is especially valuable for customer service bots, content generation tools, and any application where the "right" response depends heavily on understanding the type of request being made.

Was this helpful?
