Lesson 30 of 65 · Claude with Amazon BedrockStructured data with tools



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Structured data with tools

Lesson 308 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fstructured-data-with-tools)



This lesson works with Claude Haiku 4.5, the model this course uses. Some newer models, including Claude Opus 5.5 and Claude Sonnet 5.5, return an error when you force a tool. See [Forcing tool use(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) for what to use instead.

Embedded media: https://www.youtube-nocookie.com/embed/DWSMrpw4YBw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=DWSMrpw4YBw)

The notebooks for this course aren't available here.

Earlier in this course, we covered how to get structured output from Claude using message pre-fills and stop sequences. While that approach works well and is easy to set up, we can get more reliable output using tools. This method is more complex to implement, but it provides better consistency when extracting structured data like JSON.

## Why Learn Both Approaches?[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools)

You might wonder why we didn't just start with tools if they're more reliable. The answer is simple: tools require significantly more setup and complexity. Having both techniques available gives you flexibility - sometimes you'll want the quick prompt-based approach, other times you'll need the reliability that tools provide.

## How Tool-Based Structured Output Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools)

The core concept is straightforward: instead of asking Claude to format its response as JSON, you create a tool whose input parameters match the exact structure of data you want to extract. Claude then "calls" this tool with the extracted data as arguments.

![A financial_analysis_schema for an analyze_financial_statement tool: required integer "balance" and array "key_insights".](https://academy.claude.com/assets/media/8e31fd40e0bf9e73f3221a900e31b8d200aed886203c8de1ca50d2e965939b60.png)

Here's the process:

1. Write a JSON schema that describes the structure of data you want
2. Create a tool with that schema as its input specification
3. Send your data and the tool schema to Claude
4. Force Claude to use the tool with the `toolChoice` parameter
5. Extract the structured data from the tool call arguments

![Our server sends Claude a prompt to analyze a financial statement and call the financial_analysis tool, plus its schema.](https://academy.claude.com/assets/media/85045c0892b4746f255be062cdee6017dfec318ab23c44d5c0656d829f4978b6.png)

The flow looks like this: your server sends a prompt asking Claude to analyze data and call a specific tool. Claude responds with a tool use message containing the extracted JSON data. At that point, you simply take the data and end the conversation - no follow-up needed.

## Controlling Tool Usage[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools)

When using tools for structured output, you want to guarantee that Claude uses your extraction tool. The `toolChoice` parameter gives you three options:

![Notebook cell asking Claude for a one-paragraph scholarly article with a title and author name, and the long text reply.](https://academy.claude.com/assets/media/99e064378a0c0d2c27917469be7f9f52acabce4b33816f3edfa6be85d85b402a.png)

- `{"toolChoice": {"auto": {}}}` - Model decides if it needs to use a tool (default)
- `{"toolChoice": {"any": {}}}` - Model must use a tool, but can choose which one
- `{"toolChoice": {"tool": {"name": "tool-name"}}}` - Model must use the specified tool

For structured output, you'll almost always want the third option to ensure Claude uses your extraction tool.

## Practical Example[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools)

Let's say you want to extract the title, author, and key topics from an article. First, you'd create a tool schema:

python

```
article_details_schema = {
    "toolSpec": {
        "name": "article_details",
        "description": "Extracts key information from an article",
        "inputSchema": {
            "json": {
                "type": "object",
                "properties": {
                    "title": {
                        "type": "string",
                        "description": "The title of the article"
                    },
                    "author": {
                        "type": "string", 
                        "description": "The author's name"
                    },
                    "topics": {
                        "type": "array",
                        "items": {"type": "string"},
                        "description": "List of key topics mentioned"
                    }
                },
                "required": ["title", "author", "topics"]
            }
        }
    }
}
```

Next, give your `chat` function a `tool_choice="auto"` argument. Add this block inside the function, just before the `client.converse` call:

python

```
if tool_choice == "any":
    params["toolConfig"]["toolChoice"] = {"any": {}}
elif tool_choice != "auto":
    params["toolConfig"]["toolChoice"] = {"tool": {"name": tool_choice}}
```

This block builds the nested `toolChoice` object for you. So when you call Claude with your data, force the tool by passing its name as `tool_choice`:

python

```
messages = []
add_user_message(messages, f"""
Analyze the article below and extract key data. Then call the article_details tool.

<article_text>
{article_text}
</article_text>
""")

result = chat(messages, tools=[article_details_schema], tool_choice="article_details")
```

Claude will respond with a tool use message containing the extracted data in the exact format you specified. The tool call arguments will contain your structured JSON data, ready to use in your application.

## Key Benefits[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools)

- More reliable than prompt-based extraction
- Guaranteed structure matching your schema
- No need for message pre-fills or stop sequences
- Built-in validation through the tool schema

The main tradeoff is complexity - you need to write detailed schemas and handle tool responses. But when you need consistent, reliable structured output, tools are the way to go.

Was this helpful?
