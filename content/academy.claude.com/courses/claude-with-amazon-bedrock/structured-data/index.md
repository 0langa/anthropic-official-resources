Lesson 9 of 65 · Claude with Amazon BedrockStructured data



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Structured data

Lesson 915 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fstructured-data)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.6 and later models return an error when a request ends with a prefilled assistant message. On those models, use [structured outputs(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) to get JSON.

Embedded media: https://www.youtube-nocookie.com/embed/Gj-EwPUNphw?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=Gj-EwPUNphw)

When you need Claude to generate structured data like JSON, Python code, or bulleted lists, you'll often run into a common problem: Claude wants to be helpful and add explanatory text, headers, or markdown formatting around your content. This extra commentary breaks the user experience when you just need the raw data.

![EventBridge Rule Generator app: input "Rule to monitor EC2 instances", a Generate button, and clean JSON with a copy button.](https://academy.claude.com/assets/media/fd7eada8e946f7814168a30081fe8afc2734080877f55303659839b2c069d047.png)

Consider building a web app that generates AWS EventBridge rules. Users enter a description, click generate, and expect to see clean JSON they can immediately copy and use. If Claude returns the JSON wrapped in markdown code blocks with explanatory text, users can't simply copy the entire response - they have to manually select just the JSON portion.

## The Problem with Default Responses[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data)

By default, Claude tends to format structured output like this:

markdown

```
# EventBridge Rule
```json
{
  "source": ["aws.ec2"],
  "detail-type": ["EC2 Instance State-change Notification"],
  "detail": {"state": ["running"]}
}
```
This rule captures EC2 instance state changes when instances start running or stop.
```

While this is great for documentation, it's problematic when you need just the JSON for programmatic use.

## The Solution: Assistant Message Prefilling + Stop Sequences[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data)

You can combine assistant message prefilling with stop sequences to get exactly the content you want. Here's how it works:

python

```
messages = []
add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

This technique works by:

- Prefilling the assistant message with the opening markdown delimiter
- Setting a stop sequence to halt generation when Claude tries to close the code block
- Capturing only the content between these delimiters

![A stop sequence and a prefilled assistant message that opens a json block make Claude write only the JSON, not a description.](https://academy.claude.com/assets/media/f4aba84385c9911549de9816e5ce81c6e82c762274c9651b743ce48c9fff8fd3.png)

## How It Works Behind the Scenes[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data)

When Claude receives your request, it sees the prefilled assistant message and assumes it already started writing the JSON code block. Instead of adding its own header and opening delimiter, Claude jumps straight to generating the actual JSON content.

When Claude finishes the JSON and naturally wants to close the markdown code block with ```` ``` ````, the stop sequence immediately halts generation and returns the response. You get just the JSON content with no extra formatting.

## Processing the Results[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data)

The returned text might contain some newline characters, but you can easily clean this up:

python

```
import json

# Parse as JSON to validate and format
parsed_data = json.loads(text.strip())

# Or just strip whitespace for other data types
clean_text = text.strip()
```

## Beyond JSON[](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data)

This technique isn't limited to JSON generation. You can use it for any structured data where you want just the content without Claude's natural tendency to add explanatory text:

- Python code snippets
- Bulleted lists
- CSV data
- Configuration files
- Any format where clean, copyable output matters

The key is identifying what delimiters Claude would naturally use around your content type, then prefilling the opening delimiter and stopping at the closing one. This gives you precise control over the output format while leveraging Claude's natural formatting instincts.

Was this helpful?
