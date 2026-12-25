Lesson 31 of 65 · Claude with Amazon BedrockFlexible tool extraction



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Flexible tool extraction

Lesson 319 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fflexible-tool-extraction)



This lesson works with Claude Haiku 4.5, the model this course uses. Some newer models, including Claude Opus 5.5 and Claude Sonnet 5.5, return an error when you force a tool. See [Forcing tool use(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) for what to use instead.

Embedded media: https://www.youtube-nocookie.com/embed/Jzf8phQoD4U?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Jzf8phQoD4U)

Writing detailed JSON schemas for structured data extraction can be a real pain point when working with AI tools. There's a clever workaround that lets you specify your desired data structure directly in your prompt instead of creating complex schemas.

## The Flexible Schema Approach[](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)

Instead of writing a detailed schema for every data extraction task, you can create one generic tool called `to_json` that accepts any object structure. The key is setting the input schema to allow additional properties, then specifying your exact requirements in the prompt itself.

![Tool spec for to_json whose input schema sets "json" to type "object" and "additionalProperties" to True, accepting any JSON.](https://academy.claude.com/assets/media/ae6e50300afaaa0541e6dc1a17f5c31def4c29b3eb769e79da2266555d0881fd.png)

This approach removes a major pain point - constantly writing and managing large JSON schemas. The results won't be quite as good as a dedicated schema, but you'll still get high-quality JSON output with much less setup work.

## How It Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)

The process is straightforward:

- Create a single flexible schema that accepts any object structure
- In your prompt, specify exactly what data structure you want
- Tell Claude to call the `to_json` tool with your specified structure
- Use `tool_choice` to force Claude to use your tool

## Setting Up the Prompt[](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)

When writing your prompt, be very explicit about the structure you want. Here's an example of how to structure your request:

```
Analyze the article below and extract key data. Then call the to_json tool.

<article_text>
{article_text}
</article_text>

When you call to_json, pass in the following structure:
{{
    "title": str # title of the article,
    "author": str # author of the article,
    "topics": List[str] # List of topics mentioned in the article
}}
```



## Making the API Call[](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)

The API call uses the flexible schema and forces tool usage:

python

```
flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
```

## Easy Structure Changes[](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)

The real advantage becomes clear when you need to modify your data structure. Instead of rewriting an entire schema, you simply update your prompt. Want to add a field for the number of topics? Just add one line:

python

```
"num_topics": int # Number of topics mentioned
```

That's it - no schema modifications needed.

## When to Use Each Approach[](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)

The flexible schema approach works great for:

- Rapid prototyping and experimentation
- Simple data extraction tasks
- Situations where you frequently change data requirements

Stick with dedicated schemas for:

- Critical production data extraction tasks
- Complex nested data structures
- When you need the highest possible accuracy

The flexible approach gives you about 90% of the quality with 10% of the setup work, making it perfect for most use cases where you need structured data extraction without the schema management overhead.

Was this helpful?
