Lesson 31 of 66 · Claude on Google CloudTools for structured data



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Tools for structured data

Lesson 319 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Ftools-for-structured-data)



This lesson works with Claude Haiku 4.5, the model this course uses. Some newer models, including Claude Opus 5.5 and Claude Sonnet 5.5, return an error when you force a tool. See [Forcing tool use(opens in new tab)](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) for what to use instead.

Embedded media: https://www.youtube-nocookie.com/embed/kPRORJWzqvA?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=kPRORJWzqvA)

The notebooks for this course aren't available here.

When you need structured data from Claude, you have two main approaches: prompt-based techniques using message prefills and stop sequences, or a more robust method using tools. While the prompt-based approach is simpler to set up, tools provide more reliable output at the cost of additional complexity.

## Tools for Structured Data[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data)

The tool-based approach works by creating a JSON schema that defines the exact structure of data you want to extract. Instead of hoping Claude formats its response correctly, you're essentially giving Claude a function to call with specific parameters that match your desired output structure.

![The financial_analysis_schema tool definition, with an integer "balance" and a "key_insights" array of strings.](https://academy.claude.com/assets/media/5166b9bc46d07c80818311c0fecceae36d74e3040b2c256a044984130862a863.png)

Here's how the process works:

- Write a schema that describes the structure of data you're looking for
- Force Claude to use a tool with the `tool_choice` parameter
- Extract the structured data from the tool use response
- No need to provide a follow-up response - you're done once you get the data

For example, if you want to extract a financial balance and key insights from a statement, your schema would define those as an integer and array of strings respectively.

## Controlling Tool Use[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data)

A critical part of this technique is ensuring Claude actually calls your tool. You can control this behavior using the `tool_choice` parameter:

![Three tool_choice options, "auto", "any" and "tool" with a tool name, and the effect of each on tool use, listed below.](https://academy.claude.com/assets/media/3a49b253e89c2f1d4b2df5b3b1ee796948c654630b73c9b09e3f178ffad689a1.png)

- `{"type": "auto"}` - Model decides if it needs to use a tool (default)
- `{"type": "any"}` - Model must use a tool, but can choose which one
- `{"type": "tool", "name": "TOOL_NAME"}` - Model must use the specified tool

For structured data extraction, you'll typically want the third option to guarantee Claude calls your specific schema tool.

## Implementation Example[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data)

Let's say you want to extract a title, author, and key insights from an article. First, you'd create a tool schema:

python

```
article_summary_schema = {
    "name": "article_summary",
    "description": "Extracts structured data from articles",
    "input_schema": {
        "type": "object",
        "properties": {
            "title": {"type": "string"},
            "author": {"type": "string"},
            "key_insights": {
                "type": "array",
                "items": {"type": "string"}
            }
        }
    }
}
```

Next, give your `chat` function a `tool_choice=None` argument. Add this block inside the function, just before the `client.messages.create` call:

python

```
if tool_choice:
    params["tool_choice"] = tool_choice
```

Then call Claude with the tool and force its use:

python

```
response = chat(
    messages,
    tools=[article_summary_schema],
    tool_choice={"type": "tool", "name": "article_summary"}
)
```

The response will contain a tool use block with your structured data in the `input` field. You can access it directly:

python

```
structured_data = response.content[0].input
```

## When to Use Each Approach[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data)

Choose prompt-based structured output when you need something quick and simple. Use tools when you need guaranteed reliability and can handle the extra setup complexity. Both techniques are valuable depending on your specific use case and requirements.

Was this helpful?
