# Introducing the Message Batches API

Claude now offers a Message Batches API that processes large volumes of queries asynchronously at lower cost.

- Category [Product updates](https://claude.com/resources/product-updates)
- Product Claude Platform
- Date October 8, 2024
- Reading time 4 min
- ShareCopy link

***Update:** The Message Batches API is Generally Available on the Anthropic API. Customers using Claude in Amazon Bedrock can use batch inference. Batch predictions is also available in preview on Google Cloud’s Vertex AI. (December 17, 2024)*  
  
  
We’re introducing a new [Message Batches API](https://docs.anthropic.com/en/docs/build-with-claude/message-batches)—a powerful, cost-effective way to process large volumes of queries asynchronously.

Developers can send batches of up to 10,000 queries per batch. Each batch is processed in less than 24 hours and costs 50% less than standard API calls. This makes processing non-time-sensitive tasks more efficient and cost-effective.

The Batches API is available today in public beta with support for Claude 3.5 Sonnet, Claude 3 Opus, and Claude 3 Haiku on the Anthropic API. Customers using Claude in Amazon Bedrock can use [batch inference](https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html). Support for batch processing for [Claude on Google Cloud’s Vertex AI](https://cloud.google.com/vertex-ai/generative-ai/docs/partner-models/use-claude) is coming soon.

## High throughput at half the cost

Developers often use Claude to process vast amounts of data—from analyzing customer feedback to translating languages—where real-time responses aren't necessary.

Instead of managing complex queuing systems or worrying about rate limits, you can use the Batches API to submit groups of up to 10,000 queries and let Anthropic handle the processing at a 50% discount. Batches will be processed within 24 hours, though often much quicker. Additional benefits include:

- **Enhanced throughput:** Enjoy higher rate limits to process much larger request volumes without impacting your standard API rate limits.
- **Scalability for big data:** Handle large-scale tasks such as dataset analysis, classification of large datasets, or extensive model evaluations without infrastructure concerns.

The Batches API unlocks new possibilities for large-scale data processing that were previously less practical or cost-prohibitive. For example, analyzing entire corporate document repositories—which might involve millions of files—becomes more economically viable by leveraging our batching discount.

## Pricing

The Batches API allows you to take advantage of infrastructure cost savings and is offered at a 50% discount for both input and output tokens.

<table class="DataTable-module-scss-module__1wNx5a__table"><tbody><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Claude 3.5 Sonnet</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>Our most intelligent model to date</li><li>200K context window</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Batch Input</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$1.50 / MTok</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Batch Output</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$7.50 / MTok</li></ul></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Claude 3 Opus</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>Powerful model for complex tasks</li><li>200K context window</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Batch Input</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$7.50 / MTok</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Batch Output</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$37.50 / MTok</li></ul></td></tr><tr><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Claude 3 Haiku</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>Fastest, most cost-effective model</li><li>200K context window</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Batch Input</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$0.125 / MTok</li></ul></td><td class="DataTable-module-scss-module__1wNx5a__cell text-body-3"><span class="DataTable-module-scss-module__1wNx5a__cellBlock"><strong>Batch Output</strong></span><ul class="DataTable-module-scss-module__1wNx5a__cellList"><li>$0.625 / MTok</li></ul></td></tr></tbody></table>

## Customer Spotlight: Quora

[Quora](https://cloud.google.com/customers/quora?hl=en), a user-based question-and-answer platform, leverages Anthropic's Batches API for summarization and highlight extraction to create new end-user features.

"Anthropic's Batches API provides cost savings while also reducing the complexity of running a large number of queries that don't need to be processed in real time," said Andy Edmonds, Product Manager at Quora. "It's very convenient to submit a batch and download the results within 24 hours, instead of having to deal with the complexity of running many parallel live queries to get the same result. This frees up time for our engineers to work on more interesting problems.”

## Get started

To start using the Batches API in public beta on the Anthropic API, explore our [documentation](https://docs.anthropic.com/en/docs/build-with-claude/message-batches) and [pricing page](https://docs.anthropic.com/en/docs/build-with-claude/message-batches).

## Keep exploring

Explore more product news and best practices for teams building with Claude.

[Explore all resources](https://claude.com/resources)

[Article Dec 16, 2026

### Let users sign up and connect to your plugin with their Claude account

Developers can now add Claude as a sign in option for their plugin. Available today in beta.

Claude apps](https://claude.com/resources/articles/connect-plugins-with-claude-account)[Article Dec 16, 2026

### Advancing Claude for Microsoft 365

Claude Enterprise](https://claude.com/resources/articles/claude-for-microsoft-365-enterprise)[Article Dec 15, 2026

### Making Claude Science easier to use and share

Researchers can now use Claude Science alongside their other projects and tools in Claude.

Claude Science](https://claude.com/resources/articles/claude-science-easier-to-use-and-share)[Article Dec 15, 2026

### Bringing Salesforce into Claude

Sellers can now research companies, prep for calls, review pipeline, and draft CRM updates with our new Salesforce in Claude plugin.

Claude Enterprise](https://claude.com/resources/articles/salesforce-in-claude)[Article Dec 14, 2026

### Introducing a model router for Claude Enterprise

Claude Enterprise 1 more: Claude appsClaude apps](https://claude.com/resources/articles/auto-model-router)[Article Dec 14, 2026

### Make your own phone widgets with Claude

You can now ask Claude to build custom widgets for your iPhone, iPad, or Android Home Screen. Widgets are available in beta on Pro, Max, and Ultra plans. Update the Claude app to get started.

Claude apps](https://claude.com/resources/articles/make-widgets)

View more

## Transform how your organization operates with Claude

[See pricing](https://claude.com/pricing)[Contact sales](https://claude.com/contact-sales)

### Get the developer newsletter

Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.

Please provide your email address if you'd like to receive our monthly developer newsletter. By submitting, you acknowledge the Anthropic [Privacy Policy(opens in new tab)](https://www.anthropic.com/legal/privacy) and can unsubscribe at any time.
