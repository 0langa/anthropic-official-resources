# Prompt caching with Claude

Claude caches frequently used context between API calls, reducing costs and latency for long prompts.

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Platform
- Date August 14, 2025
- Reading time 4 min
- ShareCopy link

***Update**: Prompt caching is Generally Available on the Anthropic API. Prompt caching is also available in preview in Amazon Bedrock and on Google Cloud’s Vertex AI. (December 17, 2024)*  
  
  
Prompt caching, which enables developers to cache frequently used context between API calls, is now available on the Anthropic API. With prompt caching, customers can provide Claude with more background knowledge and example outputs—all while reducing costs by up to 90% and latency by up to 85% for long prompts. Prompt caching is available today in public beta for Claude 3.5 Sonnet, Claude 3 Opus, and Claude 3 Haiku.

## When to use prompt caching

Prompt caching can be effective in situations where you want to send a large amount of prompt context once and then refer to that information repeatedly in subsequent requests, including:

- **Conversational agents:** Reduce cost and latency for extended conversations, especially those with long instructions or uploaded documents.
- **Coding assistants:** Improve autocomplete and codebase Q&A by keeping a summarized version of the codebase in the prompt.
- **Large document processing:** Incorporate complete long-form material including images in your prompt without increasing response latency.
- **Detailed instruction sets:** Share extensive lists of instructions, procedures, and examples to fine-tune Claude's responses. Developers often include a few examples in their prompt, but with prompt caching you can get even better performance by including dozens of diverse examples of high quality outputs.
- **Agentic search and tool use:** Enhance performance for scenarios involving multiple rounds of tool calls and iterative changes, where each step typically requires a new API call.
- **Talk to books, papers, documentation, podcast transcripts, and other long-form content:** Bring any knowledge base alive by embedding the entire document(s) into the prompt, and letting users ask it questions.

Early customers have seen substantial speed and cost improvements with prompt caching for a variety of use cases—from including a full knowledge base to 100-shot examples to including each turn of a conversation in their prompt.

<table class="DataTable-module-scss-module__1wNx5a__table"><caption class="sr-only">Prompt caching</caption><thead><tr><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Use case</strong></span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Latency w/o caching (time to first token)</strong></span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Latency w/ caching (time to first token)</strong></span></th><th class="DataTable-module-scss-module__1wNx5a__cell DataTable-module-scss-module__1wNx5a__headerCell text-body-2-serif" scope="col"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Cost reduction</strong></span></th></tr></thead><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Chat with a book (100,000 token cached prompt) [1]</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">11.5s</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">2.4s (-79%)</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">-90%</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Many-shot prompting (10,000 token prompt) [1]</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">1.6s</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">1.1s (-31%)</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">-86%</span></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">Multi-turn conversation (10-turn convo with a long system prompt) [2]</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">~10s</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">~2.5s (-75%)</span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock">-53%</span></td></tr></tbody></table>

### How we price cached prompts

Cached prompts are priced based on the number of input tokens you cache and how frequently you use that content. Writing to the cache costs 25% more than our base input token price for any given model, while using cached content is significantly cheaper, costing only 10% of the base input token price.

<table class="DataTable-module-scss-module__1wNx5a__table"><caption class="sr-only">Pricing</caption><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Claude 3.5 Sonnet</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>Our most intelligent model to date</li><li>200K context window</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Input</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$3 / MTok</li></ul><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><br/></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Prompt caching</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$3.75 / MTok - Cache write</li><li>$0.30 / MTok - Cache read</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Output</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$15 / MTok</li></ul></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Claude 3 Opus</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>Powerful model for complex tasks</li><li>200K context window<br/></li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Input</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$15 / MTok</li></ul><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><br/></span></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Prompt caching</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$18.75 / MTok - Cache write</li><li>$1.50 / MTok - Cache read</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Output</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$75 / MTok</li></ul></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Claude 3 Haiku</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>Fastest, most cost-effective model</li><li>200K context window</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Input</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$0.25 / MTok</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Prompt caching</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$0.30 / MTok - Cache write</li><li>$0.03 / MTok - Cache read</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Output</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$1.25 / MTok</li></ul></td></tr></tbody></table>

### Customer spotlight: Notion

[Notion](https://www.notion.so/product/ai) is adding prompt caching to Claude-powered features for its AI assistant, Notion AI. With reduced costs and increased speed, Notion is able to optimize internal operations and create a more elevated and responsive user experience for their customers.

> “We're excited to use prompt caching to make Notion AI faster and cheaper, all while maintaining state-of-the-art quality.”

— Simon Last, Co-founder at Notion

### Get started

To start using the prompt caching public beta on the Anthropic API, explore our [documentation](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching) and [pricing page](https://www.anthropic.com/pricing).

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 21, 2026

### Claude Opus 5.6 and Claude Sonnet 5.6

More thorough, more perceptive models for the work teams do most. Claude Opus 5.6 brings new depth to complex coding and 3D design, and Claude Sonnet 5.6 can bring higher quality to everyday reports, reviews, and bug fixes.

Claude apps 2 more: Claude Code and Claude PlatformClaude CodeClaude Platform

(opens in new tab)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)[Article Dec 21, 2026

### Turn ideas into physical objects with Claude 3D Builds

Go from idea to 3D model with Claude 3D Builds, now in beta.

Claude apps](https://claude.com/resources/articles/claude-3d-builds)[Article Dec 17, 2026

### Offer zero data retention with Enterprise Frontier Safeguards to your eligible customers

Claude Platform](https://claude.com/resources/articles/offer-zero-data-retention-with-enterprise-frontier-safeguards)[Article Dec 17, 2026

### Talk instead of type with Claude in more apps and languages

Dictate in almost any app on your computer, have Claude help you write, and translate conversations out loud.

Claude apps](https://claude.com/resources/articles/talk-instead-of-type)[Article Dec 16, 2026

### Let users sign up and connect to your plugin with their Claude account

Developers can now add Claude as a sign in option for their plugin. Available today in beta.

Claude apps](https://claude.com/resources/articles/connect-plugins-with-claude-account)[Article Dec 16, 2026

### Advancing Claude for Microsoft 365

Claude Enterprise](https://claude.com/resources/articles/claude-for-microsoft-365-enterprise)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
