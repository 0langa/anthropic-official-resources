Lesson 7 of 65 · Claude with Amazon BedrockStreaming



**This course is retiring soon.**If you’re just starting, we recommend a newer course.Pass its quizzes before it retires to earn the badge.Your badge will stay valid.

See newer courses



# Streaming

Lesson 77 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fclaude-with-amazon-bedrock%2Fstreaming)

Embedded media: https://www.youtube-nocookie.com/embed/X-f5-yl3boE?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

[Watch on YouTube(opens in new tab)](https://www.youtube.com/watch?v=X-f5-yl3boE)

When building chat interfaces with AI models, users expect to see responses appear immediately rather than waiting 10-30 seconds for a complete response. The `converse_stream` function solves this by streaming text as it's generated, creating a much better user experience.

## How Streaming Works[](https://academy.claude.com/courses/claude-with-amazon-bedrock/streaming)

Instead of waiting for the entire response to be generated, streaming sends back pieces of text as soon as they're available. Here's how the flow changes:

![Claude returns an initial response, then events "You can", "host a" and "Postgres", which our server passes to the chat app.](https://academy.claude.com/assets/media/77791ffb43d5b4b169cafc72d9d05c0db3cd65b01f57dc394ac9defe463e0846.png)

When you call `converse_stream`, you immediately get back an initial response that contains a `stream` object. This stream is a generator that yields events as the model generates text. Each event contains a small chunk of the overall response.

## Basic Implementation[](https://academy.claude.com/courses/claude-with-amazon-bedrock/streaming)

Here's how to use `converse_stream` in your code:

python

```
messages = []
add_user_message(messages, "Write a 1 sentence description of a fake database")
response = client.converse_stream(messages=messages, modelId=model_id)

for event in response["stream"]:
    print(event)
```

This will print out all the different events as they arrive. You'll see the response come in chunks rather than all at once.

## Understanding Stream Events[](https://academy.claude.com/courses/claude-with-amazon-bedrock/streaming)

The stream yields several types of events, each serving a different purpose:

![Table of the purpose of six event types, such as contentBlockStart for a new block, plus Claude yielding text chunk events.](https://academy.claude.com/assets/media/e652a5f85512e95413552937a4205b09a51f3e2515ddf234e4911fbdac5c7ec2.png)

For basic text generation, you only need to care about `contentBlockDelta` events. These contain the actual generated text chunks that you want to display to users.

![Notebook output: a messageStart event, then contentBlockDelta events with text such as "The" and "XenonLin".](https://academy.claude.com/assets/media/97a9dc1ff5a0c677b9b0d0cb85a69c47e7b4a2a43776ca19b1aa715c845f9f83.png)

The events always arrive in a predictable order: `messageStart`, multiple `contentBlockDelta` events containing your text, then `contentBlockStop`, `messageStop`, and finally `metadata`.

## Extracting the Text[](https://academy.claude.com/courses/claude-with-amazon-bedrock/streaming)

To get just the generated text from each chunk, filter for `contentBlockDelta` events and extract the text. You can read a stream only once, so make a new request first:

python

```
response = client.converse_stream(messages=messages, modelId=model_id)

text = ""
for event in response["stream"]:
    if "contentBlockDelta" in event:
        chunk = event["contentBlockDelta"]["delta"]["text"]
        print(chunk, end="")
        text += chunk

print("\n\nTotal Message:\n" + text)
```

The `end=""` parameter removes the automatic newline that Python's print function adds, making the streaming text appear more naturally.

## Practical Applications[](https://academy.claude.com/courses/claude-with-amazon-bedrock/streaming)

In a real application, instead of printing each chunk, you'd typically:

- Send each chunk to your frontend via WebSockets or Server-Sent Events
- Update the UI to display the growing response in real-time
- Store the complete message once streaming finishes
- Handle any errors that might occur during streaming

This streaming approach transforms the user experience from "submit and wait" to "submit and watch the response appear," making your AI-powered applications feel much more responsive and engaging.

Was this helpful?
