Lesson 5 of 11 · Give Claude the right contextCheck a request's size and cost before you send it

# Check a request's size and cost before you send it

Lesson 58 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fcount-tokens-before-you-send)

A company has an app that summarizes PDFs. People upload any PDF they like, and the app sends the PDF to Claude with a request for a summary. One person uploads a two-page memo, and the next a 500-page manual. So the app can't predict how long each request will be. A request that's too long for the model fails. And the longer a request is, the more it costs, so the company wants to cap what one summary can cost.

**The API can count a request's tokens before the PDF-summarizing app sends the request, so the app can stop a request that won't fit the model or would cost too much for one summary.**

## Counting the exact request you plan to send[](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)

Token counting is one API call, `client.messages.count_tokens()`. The call takes the same model and messages as the request you plan to send, and returns the number of input tokens in that request.

For example, the PDF-summarizing app counts the user's PDF plus the line "Please summarize this document." The app counts the PDF and that line with the same model that will write the summary. The model matters because models don't all split text into tokens the same way. The same PDF can come to a different number of tokens on a different model.

The number of input tokens that `count_tokens()` returns covers everything in the request: the system prompt, the messages with their files, and any tools.

Token counting is free. Token counting and sending messages also have separate rate limits, so counting doesn't use up your limit for sending messages.



The number of tokens that `count_tokens()` returns is an estimate. The number of input tokens used when you send a request can differ a little.

## When token counting can't count a request[](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)

Token counting can't count a file sent by URL or by file ID. So give `count_tokens()` the file as base64 instead. The real request can still send the file by URL or by file ID.



Token counting can't count a request that uses web search, code execution, or most other tools that Anthropic runs. For those requests, the response shows how many tokens were used.

Quick check

A law firm has an app that uses Claude to answer questions about contracts. The app sends each contract by its file ID. How can the app count a request's tokens before sending the request?

Count with a base64 copy of the contract  Count with the same file ID  Switch every request to send the contract as base64

## Sending only requests under a token limit you set[](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)

Without token counting, the PDF-summarizing app learns that a PDF is too long only when the request fails. And the app sends every PDF that fits the model, however much the summary costs.

With token counting, the PDF-summarizing app calls `count_tokens()` on each request before sending it. **The app sends the request only if the number of tokens that `count_tokens()` returns is under a limit you set.** Otherwise, the app asks the user for a shorter file. The code below shows that check:

python

```
MAX_INPUT_TOKENS = 200_000  # your limit

# messages is the request to summarize the user's PDF
count = client.messages.count_tokens(model="claude-opus-5-5", messages=messages)

if count.input_tokens > MAX_INPUT_TOKENS:
    print("This file is too long. Try a shorter one.")
else:
    response = client.messages.create(
        model="claude-opus-5-5", max_tokens=4096, messages=messages
    )
```

You pick the limit from two numbers that the [models overview(opens in new tab)](https://platform.claude.com/docs/en/models/overview) page gives for each model:

- **Context window:** the most tokens a model can take in one request, including Claude's answer. Claude Opus 5.5 has a context window of 1 million tokens. Your limit needs to stay below the context window, with room for Claude's answer.
- **Price:** the price for each million input tokens. With a limit of 200,000 tokens, the input of one request to Claude Opus 5.5 costs no more than about a fifth of that price.

## Why switching models means counting again[](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)

Each time the PDF-summarizing app calls `count_tokens()`, the app names a model in the call, such as `model="claude-opus-5-5"`. The number of tokens that comes back is right only for that model, because models don't all split text into tokens the same way. For example, Claude Opus 4.7 and later models can split the same text into up to about 35 percent more tokens than earlier models.

**So when the PDF-summarizing app moves to another model, the app needs to count each request with the new model.** A PDF that was under the app's token limit on the old model can be over that limit on the new model.

Quick check

A research company has an app that summarizes reports its users upload. Before sending each report, the app calls count\_tokens() and sends the report only if it's under 200,000 tokens. The company now switches the app's requests to a newer model. What else needs to change in the app?

Name the newer model in the count\_tokens() call  Nothing, because a report has the same number of tokens on every model  Raise the limit by 35 percent to make room for the extra tokens

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/count-tokens-before-you-send)

- When you can't predict how long a request will be, count its tokens first and send it only if it's under your token limit, because that stops requests that would fail or cost too much.
- Give `count_tokens()` files as base64, even if the real request sends them by URL or by file ID, because token counting can't count a file sent that way.
- Count each request with the model that will answer it, and count again when you switch models, because models don't all split text into tokens the same way.

Was this helpful?
