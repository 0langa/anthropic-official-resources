Lesson 29 of 67 · Building with the Claude APIFine grained tool calling



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Fine grained tool calling

Lesson 2915 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fbuilding-with-the-claude-api%2Ffine-grained-tool-calling)

Embedded media: https://www.youtube-nocookie.com/embed/1R75P\_XZJRE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=1R75P_XZJRE)

Download `notebooks.zip` from the Downloads section at the end of this lesson, and unzip it. Put `003_tool_streaming.ipynb` in the same folder as your `.env` file.

The notebook needs an older version of the Anthropic Python SDK. To install that version, run `%pip install "anthropic<1" python-dotenv` in a new cell, then restart the notebook's kernel.

To try fine-grained tool calling, replace the `run_conversation` call in the notebook's last cell with the one in this lesson.

When you combine tool use with streaming in Claude, you get real-time updates as the AI generates tool arguments. This creates a more responsive user experience, but there are some important details to understand about how it works behind the scenes.

## Basic Tool Streaming[](https://academy.claude.com/courses/building-with-the-claude-api/fine-grained-tool-calling)

With streaming enabled, Claude sends back different types of events as it processes your request. You're already familiar with events like `ContentBlockDelta` for regular text generation. For tool use, you'll also need to handle a new event type called `InputJsonEvent`.

![Claude's streaming events in order, MessageStart to MessageStop, with the ContentBlockDelta events holding the text.](https://academy.claude.com/assets/media/a523a8aa5daccab15086057e7075c642ace65562eaa27d20b70eaefe984e6c5d.png)

Each `InputJsonEvent` contains two key properties:

- **partial\_json** - A chunk of JSON representing part of the tool arguments
- **snapshot** - The arguments received so far, already parsed into a Python dictionary

Here's how you handle these events in your streaming pipeline:

python

```
for chunk in stream:
    if chunk.type == "input_json":
        # Process the partial JSON chunk
        print(chunk.partial_json)
        # Or use the complete snapshot so far
        current_args = chunk.snapshot
```

![With streaming turned on, three InputJsonEvent replies whose partial_json chunks build the snapshot title "Vector Storage".](https://academy.claude.com/assets/media/9d672ffb05b98edeaa68f0fc2602f422e34cb20c57d12b85da784e0bab5fe2ba.png)

## How JSON Validation Works[](https://academy.claude.com/courses/building-with-the-claude-api/fine-grained-tool-calling)

Here's where things get interesting. The Anthropic API doesn't immediately send you every chunk as Claude generates it. Instead, it buffers chunks and validates them first.

![Our server sends save_article_schema and a user message; the Anthropic API shows chunks "abstract", "This paper" and "pre".](https://academy.claude.com/assets/media/52f7af62354ad269806604388aa6c2e6e2c92b95ed9001030c6c809859add244.png)

The API waits for complete top-level key-value pairs before sending anything. For example, if your tool expects this structure:

json

```
{
  "abstract": "This paper presents a novel...",
  "meta": {
    "word_count": 847,
    "review": "This paper introduces QuanNet..."
  }
}
```

The API will:

1. Wait until the entire `abstract` value is complete
2. Validate that key-value pair against your schema
3. Send all the buffered chunks for `abstract` at once
4. Repeat the process for the `meta` object

![Four buffered chunks join into one "abstract" key and value, which the Anthropic API checks against save_article_schema.](https://academy.claude.com/assets/media/a60c092a4b7a3a3a10ba6d85763bf57830a6e072447c8c603dc82fbd0ed9827a.png)

This validation process explains why you see delays followed by bursts of text, even with streaming enabled. The chunks are being held back until a complete, valid top-level key-value pair is ready.

![The API buffers four chunks until the top level "abstract" key-value pair is valid, then sends all four to our server.](https://academy.claude.com/assets/media/1a9a0fe5d50b398470a49ab69ceb09704550d9d506564747395eaeea81b84798.png)

## Fine-Grained Tool Calling[](https://academy.claude.com/courses/building-with-the-claude-api/fine-grained-tool-calling)

If you need faster, more granular streaming - perhaps to show users immediate updates or start processing partial results quickly - you can enable fine-grained tool calling.

![Diagram of the Anthropic API sending groups of partial JSON chunks to the server, each group ending mid value, not at a key.](https://academy.claude.com/assets/media/ac9598d42c5f584a7312adf523b8dc95f8e43bf37c58603b5205601021e1a0f3.png)

Fine-grained tool calling does one main thing: it disables JSON validation on the API side. This means:

- You get chunks as soon as Claude generates them
- No buffering delays between top-level keys
- More traditional streaming behavior
- **Critical:** JSON validation is disabled - your code must handle invalid JSON

Enable it by setting `eager_input_streaming` to `True` on the tool:

python

```
run_conversation(
    messages, 
    tools=[{**save_article_schema, "eager_input_streaming": True}]
)
```

With fine-grained tool calling, you might receive a `word_count` value much earlier in the stream, without waiting for the entire `meta` object to be completed.

## Handling Invalid JSON[](https://academy.claude.com/courses/building-with-the-claude-api/fine-grained-tool-calling)

When using fine-grained tool calling, Claude might generate invalid JSON like `"word_count": undefined` instead of a proper number. Your application needs to handle these cases gracefully. With `client.messages.stream`, the SDK parses the chunks as they arrive. It raises a `ValueError` on JSON like the `undefined` example, so wrap the whole loop in `try`:

python

```
try:
    for chunk in stream:
        if chunk.type == "input_json":
            current_args = chunk.snapshot
except ValueError as error:
    # The arguments are incomplete, so don't run the tool with them
    print(error)
```

Without fine-grained tool calling, the API's validation would catch this error and potentially wrap problematic values in strings, which might not match your expected schema.

## When to Use Fine-Grained Tool Calling[](https://academy.claude.com/courses/building-with-the-claude-api/fine-grained-tool-calling)

Consider enabling fine-grained tool calling when:

- You need to show users real-time progress on tool argument generation
- You want to start processing partial tool results as quickly as possible
- The buffering delays negatively impact your user experience
- You're comfortable implementing robust JSON error handling

For most applications, the default behavior with validation is perfectly adequate. But when you need that extra responsiveness, fine-grained tool calling gives you the control to get chunks as fast as Claude can generate them.

## Downloads

- 

  ### Notebooks (notebooks.zip)

  Includes 003\_tool\_streaming.ipynb, the notebook for this lesson, and a completed version.

  [Download](https://academy.claude.com/assets/v1/notebooks-gcmbb3fl.zip)

Was this helpful?
