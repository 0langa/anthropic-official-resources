# Claude on Google Cloud

Working with Anthropic models through Google Cloud's Agent Platform: setup, prompting, tool use, RAG, agents, and production deployment patterns.

66 lessons8.5 hr9 quizzesCompletion badge

[Start course](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)[Sign in to save progress](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai)

![](https://academy.claude.com/assets/v1/thumbnail.light-i2dtezl2.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-nlnnq0x4.png)

66 lessons · 9 quizzesClaude on Google Cloud



## This course is retiring soon.

If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

### What replaces it

- [![](https://academy.claude.com/assets/v1/thumbnail.dark-kjpsqj14.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-kjpsqj14.png)

  Set up Claude on Google Cloud (Google managed)

  Keep using Claude through Google Cloud’s Agent Platform, formerly Vertex AI.

  ·Tutorial·20 min

  Start here](https://academy.claude.com/tutorials/set-up-claude-on-google-cloud-google-managed)
- [![](https://academy.claude.com/assets/v1/thumbnail.dark-c7j6fik2.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-c7j6fik2.png)

  Set up Claude on Google Cloud (Anthropic managed)

  Call the Claude API, run by Anthropic, and pay through Google Cloud.

  ·Tutorial·30 min](https://academy.claude.com/tutorials/set-up-claude-on-google-cloud-anthropic-managed)
- [Claude Platform 101

  ·13 lessons·1 quiz·1.5 hr](https://academy.claude.com/courses/claude-platform-101)
- [Tool use with the Messages API

  ·9 lessons·1 quiz·1.5 hr](https://academy.claude.com/courses/tool-use-with-the-messages-api)
- [Introduction to evals

  ·4 lessons·1 quiz·1 hr](https://academy.claude.com/courses/introduction-to-evals)
- [Give Claude the right context

  ·11 lessons·1 quiz·2 hr](https://academy.claude.com/courses/give-claude-the-right-context)

Some lessons in these courses use features that the Google managed option doesn’t support, such as code execution.

Looking for a specific topic?

What you’ll learnBy the end of this course, you’ll be able to

- Set up and configure Claude models through Google Cloud's Agent Platform
- Implement multi-turn conversations with proper message handling and context management
- Design and evaluate prompts using systematic testing workflows and automated grading techniques
- Apply prompt engineering principles including XML tag structuring, example-based learning, and output control
- Build tool-use implementations enabling Claude to interact with external functions and APIs
- Develop RAG pipelines using text chunking, embeddings, BM25 search, and contextual retrieval techniques
- Utilize advanced Claude features including vision capabilities, PDF processing, citation generation, and prompt caching
- Implement the Model Context Protocol for creating custom tools, resources, and prompt templates
- Design agent-based workflows with parallelization, chaining, and routing patterns for complex AI systems

Who it’s for

Devs who want to add AI features to their apps

Before you start

- Proficiency in Python programming
- Basic knowledge of handling JSON data
- A Google Cloud account with Agent Platform access
- A Claude API key alongside your Google Cloud account, because the project in the Model Context Protocol section calls the Claude API directly

This course covers using Claude models on Google Cloud. You'll implement core API features like streaming and tool use, build systematic prompt evaluation pipelines, understand RAG systems, and investigate agent architectures.

## Inside the course

### Accessing Claude with the API

Start here for the fundamentals. Covers API authentication, basic requests, conversation management, system prompts, and structured output generation.

- [Accessing the API](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)
- [Vertex AI Setup](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/vertex-ai-setup)
- [Making a request](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/making-a-request)
- [Multi-turn conversations](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)
- [System prompts](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/system-prompts)
- [Temperature](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)
- [Response streaming](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/response-streaming)
- [Controlling model output](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/controlling-model-output)
- [Structured data](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data)
- [Quiz on accessing Claude with the APIQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-accessing-claude-with-the-api)

![](https://academy.claude.com/assets/media/65d9c77d19069e0a25025a1bac897649f7dcab8d514282d725436041b1032e1a.webp)![](https://academy.claude.com/assets/media/3b6f54695aca003b8556b47e30dc3f2eda967104dfb769b889af232e94485a12.webp)![](https://academy.claude.com/assets/media/69f49d7a6908d7d0bdb2ce3fb248859cf79e407c358e91f09ae04d7df00f7748.webp)

### Prompt evaluation

- [Prompt evaluation](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-evaluation)
- [A typical eval workflow](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/a-typical-eval-workflow)
- [Generating test datasets](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)
- [Running the eval](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/running-the-eval)
- [Model based grading](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/model-based-grading)
- [Code based grading](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)
- [Quiz on prompt evaluationQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-prompt-evaluation)

### Prompt engineering techniques

Learn to write prompts that actually work. Focuses on prompting strategies, evaluation frameworks, and systematic testing approaches.

- [Prompt engineering](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-engineering)
- [Being clear and direct](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-clear-and-direct)
- [Being specific](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)
- [Structure with XML tags](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structure-with-xml-tags)
- [Providing examples](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)
- [Quiz on prompt engineering techniquesQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-prompt-engineering-techniques)

![](https://academy.claude.com/assets/media/d698fb2758b8ed953ec2cfc8e7934e389082145a2fb60a4bb10de21011d637a8.webp)![](https://academy.claude.com/assets/media/1157fd1c808773ec1f720ca71df8f148add31efa70af71075514b13d30a9d33d.webp)![](https://academy.claude.com/assets/media/3faf1b34d9377396ec512bb0eef3232556c30cf8c59bc77a196e9a06de9e4958.webp)

### Tool use with Claude

Extend Claude with custom tools and functions. Build apps with function calling, multi-turn tool interactions, batch tool calling, and leverage built-in utilities.

- [Introducing tool use](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/introducing-tool-use)
- [Project overview](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)
- [Tool functions](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)
- [Tool schemas](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)
- [Handling message blocks](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/handling-message-blocks)
- [Sending tool results](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/sending-tool-results)
- [Multi-turn conversations with tools](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations-with-tools)
- [Implementing multiple turns](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/implementing-multiple-turns)
- [Using multiple tools](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/using-multiple-tools)
- [The batch tool](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-batch-tool)
- [Tools for structured data](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data)
- [The text edit tool](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-text-edit-tool)
- [The web search tool](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-web-search-tool)
- [Quiz on tool use with ClaudeQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-tool-use-with-claude)

![](https://academy.claude.com/assets/media/26a857680b2257cd55080cf5b802b91f3fe31fea574c2305ce8d1f28e97b84cc.webp)![](https://academy.claude.com/assets/media/e210dc5f246e65c6403a4deb279d716cb063692a98b7908decc3e77639299db9.webp)![](https://academy.claude.com/assets/media/21f493533eb94b561db9153d92ec5b8cd12de2b043f2755c2637f2422ccf3975.webp)

### Retrieval Augmented Generation

Implementation guide for production RAG systems. Covers text chunking, embeddings, hybrid search with BM25, multi-index architectures, reranking, and contextual retrieval.

- [Introducing Retrieval Augmented Generation](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/introducing-retrieval-augmented-generation)
- [Text chunking strategies](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)
- [Text embeddings](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-embeddings)
- [The full RAG flow](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-full-rag-flow)
- [Implementing the RAG flow](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/implementing-the-rag-flow)
- [BM25 lexical search](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/bm25-lexical-search)
- [A Multi-index RAG pipeline](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/a-multi-index-rag-pipeline)
- [Reranking results](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/reranking-results)
- [Contextual retrieval](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/contextual-retrieval)
- [Quiz on Retrieval Augmented GenerationQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-retrieval-augmented-generation)

![](https://academy.claude.com/assets/media/a5455a0f1df401818be5b948b2f9786e2f33b83e19824f8a61d89ec1a8a01e6f.webp)![](https://academy.claude.com/assets/media/acc3f04cdfda2ce579d78c264ba0bb765e3c9141b4954e847382f45f87dea9dd.webp)![](https://academy.claude.com/assets/media/6fc4994e21018a93d1fa0fa9a31e50a1777ed8993a9c113e43e10db4912ec7d3.webp)

### Features of Claude

- [Extended thinking](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)
- [Image support](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/image-support)
- [Citations](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)
- [Prompt caching](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-caching)
- [Rules of prompt caching](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)
- [Prompt caching in action](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-caching-in-action)
- [Quiz on features of ClaudeQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-features-of-claude)

### Model Context Protocol

The protocol for building modular AI applications. Define custom tools and resources, implement MCP servers and clients, handle the full integration lifecycle.

- [Introducing MCP](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/introducing-mcp)
- [MCP clients](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-clients)
- [Project setup](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)
- [Defining tools with MCP](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/defining-tools-with-mcp)
- [The server inspector](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)
- [Implementing a client](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/implementing-a-client)
- [Defining resources](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/defining-resources)
- [Accessing resources](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-resources)
- [Defining prompts](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/defining-prompts)
- [Prompts in the client](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompts-in-the-client)
- [MCP review](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)
- [Quiz on Model Context ProtocolQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-model-context-protocol)

![](https://academy.claude.com/assets/media/0685a333a949af8f486bb2fe0b1197e16226f0772059eaef4695cf4b76aaa724.webp)![](https://academy.claude.com/assets/media/56a99dc9e075adf0f948eac55e468a1dbfb9d7c9dcb2ec07ca28df80fa2d7fab.webp)![](https://academy.claude.com/assets/media/82cc1d661480e5a93a155e970acf22d664e1d4ed95cc366dced134e947eb74dd.webp)

### Agents and workflows

Architecture patterns for autonomous AI systems. Understand parallel execution, operation chaining, conditional routing, and effective debugging strategies.

- [Agents and workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-workflows)
- [Parallelization workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/parallelization-workflows)
- [Chaining workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/chaining-workflows)
- [Routing workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)
- [Agents and tools](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-tools)
- [Environment inspection](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/environment-inspection)
- [Workflows vs agents](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)
- [Quiz on agents and workflowsQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-agents-and-workflows)

![](https://academy.claude.com/assets/media/c7eae918e3b3b5c4f3a474fab4372132e5cee4377cee4342832387a689dfcbe7.webp)![](https://academy.claude.com/assets/media/00921240f4849ab3b335b6107a9d3d6e3c8e0f30e4f90729263a8bc68327c23b.webp)![](https://academy.claude.com/assets/media/89950619fe86a53f58f15a1475bd517728215498009f69153075447d5a75bb79.webp)

### Final assessment

- [Final assessment quizQuiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/final-assessment-quiz)
