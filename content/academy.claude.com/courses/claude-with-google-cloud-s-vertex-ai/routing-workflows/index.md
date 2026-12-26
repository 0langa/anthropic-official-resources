Lesson 63 of 66 · Claude on Google CloudRouting workflows



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Routing workflows

Lesson 632 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Frouting-workflows)

Embedded media: https://www.youtube-nocookie.com/embed/usj5WVAzW5A?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=usj5WVAzW5A)

When building AI applications, you'll often need different approaches for different types of user requests. A routing workflow solves this by categorizing user input first, then directing it to specialized processing pipelines.

## The Problem with One-Size-Fits-All Prompts[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

Consider a social media marketing tool that generates video scripts from user topics. If someone enters "programming" versus "surfing", you'd want very different outputs:

- **Programming topic** - Educational script with clear definitions, examples, and structured explanations
- **Surfing topic** - Entertainment-focused script with engaging hooks and trendy language, not technical definitions

![Video scripts for the topics Programming and Surfing, each in five timed segments from 0-3 to 25-35 seconds.](https://academy.claude.com/assets/media/1580d75445986d7c7622eda18603cd9077e70a3fe3c55046aba5a79a89a209a4.png)

Using the same generic prompt for both topics would produce mediocre results that don't match the content's natural style.

## Setting Up Content Categories[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

Start by defining the different types of content your application might need to handle. For video scripts, you might use categories like:

- Entertainment
- Educational
- Comedy
- Personal vlog
- Reviews
- Storytelling

![Table giving a script generation prompt for each of the six video genres, including comedy, reviews and storytelling.](https://academy.claude.com/assets/media/1fa6e445c825dbe4d1c4fe65b98843f5e3e5abd26bd023215aad36d6b8e7eeff.png)

## Creating Specialized Prompts[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

For each category, write a specific prompt that captures the right tone and approach. Here's what the educational prompt might look like:

`Develop a clear, engaging script about [TOPIC] that transforms complex information into digestible insights using relatable examples and thought-provoking questions.`

Compare that to an entertainment prompt:

`Write a high-energy, culturally-relevant script about [TOPIC] using trendy language and engaging hooks that balance entertainment value with insider insights.`

## The Two-Step Process[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

A routing workflow uses two separate calls to Claude:

### Step 1: Categorization[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

Send the user's topic to Claude with a categorization prompt asking it to classify the content type.

![User message asking Claude to categorize the video topic "Python functions", and the assistant message reply "Educational".](https://academy.claude.com/assets/media/bb151a9f0e4b2a2f5ebc0bbbc183d04c62e225706b0725e795e115a787e59fd2.png)

For example, "Python functions" would likely be categorized as "Educational".

### Step 2: Specialized Processing[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

Based on Claude's categorization, use the appropriate specialized prompt to generate the actual content.

![Server sends Claude the educational prompt with Python functions as the topic, and Claude replies with a placeholder script.](https://academy.claude.com/assets/media/8568c4c90e858a79b13237e9e553b0ff9ea4386de76ee87cf3b286137eb00884.png)

## Routing Workflow Architecture[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

The general pattern looks like this:

![Routing diagram: a router sends user input to only one of three pipelines of workflow, prompt, tools, etc, described below.](https://academy.claude.com/assets/media/2f9761cde059187081ce9d20c188c918b56223f28bc9107fc1be44f1b3a45ee4.png)

1. User provides input
2. Router (usually Claude) categorizes the request
3. Input gets forwarded to exactly one specialized pipeline
4. Each pipeline has its own workflow, prompts, or tools

## Key Benefits[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

- **Better output quality** - Each category gets prompts designed for that specific use case
- **Specialized tools** - Different categories can use different APIs, databases, or processing steps
- **Scalable design** - Easy to add new categories without affecting existing ones
- **Cost efficiency** - Only run the processing that's actually needed

## When to Use Routing[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)

Routing workflows work best when:

- Your application handles distinctly different types of requests
- Different request types need different processing approaches
- You want to optimize for quality over simplicity
- You can clearly define 3-10 meaningful categories

The upfront complexity of building multiple specialized pipelines pays off with significantly better results than trying to handle everything with a single generic approach.

Was this helpful?
