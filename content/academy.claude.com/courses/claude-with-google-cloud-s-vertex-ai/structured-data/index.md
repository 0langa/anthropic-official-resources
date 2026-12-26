Lesson 9 of 66 · Claude on Google CloudStructured data



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Structured data

Lesson 99 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-google-cloud-s-vertex-ai%2Fstructured-data)



This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.6 and later models return an error when a request ends with a prefilled assistant message. On those models, use [structured outputs(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) to get JSON.

Embedded media: https://www.youtube-nocookie.com/embed/kLo1shDCDS0?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=kLo1shDCDS0)

When you need Claude to generate structured data like JSON, Python code, or bulleted lists, you'll often run into a common problem: Claude wants to be helpful and add explanatory text around your content. While this is usually great, sometimes you need just the raw data with nothing else.

![EventBridge Rule Generator app: input "Rule to monitor EC2 instances", a Generate button, and clean JSON with a copy button.](https://academy.claude.com/assets/media/f9a2ebeaa89109fd4f9b690a4a4e7587e8268c582c2ce1945205a184cbc49220.png)

Consider building a web app that generates AWS EventBridge rules. Users enter a description, click generate, and expect to see clean JSON they can immediately copy and use. If Claude returns the JSON wrapped in markdown code blocks with explanatory headers and footers, users can't simply hit "copy all" - they'd have to manually select just the JSON portion.

![Claude is asked for a user profile as JSON, a bulleted list of tasks and Python for data analysis, and returns only that.](https://academy.claude.com/assets/media/c1412adabb48a70babcbd4cbfaca02ddc2cc605505a225adfab0098d79ad1f9e.png)

This pattern shows up whenever you're generating structured data. Claude naturally wants to explain its work, but in many cases, you want only the content you're asking for and nothing else.

![Claude is asked for a user profile as JSON, a bulleted list of tasks and Python for data analysis, and returns only that.](https://academy.claude.com/assets/media/fe78ee5b2f1d0628529af587d5c481c8d86bb36c24b6f34511b2ce2ad51e9fd8.png)

## Combining Stop Sequences with Assistant Message Prefilling[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data)

The solution combines two techniques we've covered: stop sequences and assistant message prefilling. Here's how it works in practice:

python

```
messages = []

add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

When you run this code, you get back just the JSON content without any markdown formatting or additional commentary.

## How It Works Behind the Scenes[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data)

![A stop sequence and a prefilled assistant message that opens a json block make Claude write only the JSON, not a description.](https://academy.claude.com/assets/media/d46178d7619b14e8d9d2d2f417e6a49c407f09791f929e4e6e58d21e82375c2a.png)

Here's what happens when Claude processes your request:

1. Claude reads your user message and thinks "I need to write a full rule and probably describe it"
2. It sees the prefilled assistant message and assumes it already started writing the JSON markdown block
3. Claude thinks "Oh, I've already started the JSON part, so I just need to write the actual JSON content"
4. It generates the JSON content
5. When Claude tries to close the markdown block with ```` ``` ````, it hits the stop sequence and generation stops immediately

The result is that you get everything between the prefilled start and the stop sequence - exactly the content you wanted.

## Cleaning Up the Output[](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data)

The returned text might have some extra newlines, but you can easily clean this up:

python

```
import json

# Parse as JSON to validate and format
parsed_json = json.loads(text.strip())
```

This technique works for any structured data format, not just JSON. Whether you're generating Python code, bulleted lists, or any other specific content format, you can use assistant message prefilling to start the response and stop sequences to end it exactly where you want.

This approach gives you precise control over Claude's output format, ensuring your applications get clean, usable data without extra formatting or commentary that might interfere with downstream processing.

Was this helpful?
