Lesson 7 of 11 · Give Claude the right contextCache a conversation that has many turns

# Cache a conversation that has many turns

Lesson 715 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fcache-a-long-conversation)

When your app sends a conversation to the Messages API, each new request sends the entire conversation again: every message from the user and every reply from Claude so far. Each message from the user, with Claude's reply to it, is one turn of the conversation. After ten turns, most of each request is text Claude already read on an earlier turn. When using prompt caching, Claude doesn't have to read that text again from the start, so each turn is faster and cheaper.

**To cache a conversation, you add one setting to the request, and each reply from Claude shows whether caching worked.**

## Each request resends the whole conversation[](https://academy.claude.com/courses/give-claude-the-right-context/cache-a-long-conversation)

In this example, a user named Alex is asking Claude about a research paper. When Alex sends a third message, your app sends this list of messages to the Messages API. Claude's replies are shortened here to fit on the page:

python

```
messages = [
    {"role": "user", "content": "I'm Alex. Here's a paper:\n\n" + paper},
    {"role": "assistant", "content": "Nice to meet you, Alex!"},
    {"role": "user", "content": "What's the main result?"},
    {"role": "assistant", "content": "A small model matched a large one."},
    {"role": "user", "content": "How did they measure that?"},
]
```

The first four messages come from the previous turn: the three your app sent, and Claude's reply to them. Only the last message, Alex's new question, is new. So the text worth caching is the whole conversation so far, and the conversation gets longer every turn. To cache text, you mark where the text to cache ends, and the API caches everything from the start of the request up to that marker. If you put the marker on one message by hand, the next turn adds messages after that message, and the newest messages aren't cached.

## Turn on automatic caching[](https://academy.claude.com/courses/give-claude-the-right-context/cache-a-long-conversation)

To keep the newest messages in Alex's conversation cached, use automatic caching. Instead of putting `cache_control` on one message, you pass it to `messages.create()` next to `model` and `messages`, so it applies to the whole request. The API then puts the marker at the end of each request for you, so the marker moves forward as the conversation grows. The API doesn't remember settings from earlier requests, so include the field in every request, not just the first:

python

```
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=4096,
    cache_control={"type": "ephemeral"},  # turns on automatic caching
    system="You are a helpful assistant that remembers our conversation.",
    messages=messages,
)
print(response.usage)
```

Each time your app sends a new request, the API puts the marker at the end of the request. In Alex's conversation, that's the end of Alex's newest message, so the API caches everything up to and including that message. **Each request reads the earlier turns from the cache and writes only the new ones.**

![Three turns of Alex's conversation. On each turn a marker sits on Alex's newest message. On turns two and three, the messages from the earlier request are read from the cache, and the newer messages are written to it.](https://academy.claude.com/assets/media/2321754599b85afae89fb167b7047c182f5d929bfc4df2c5fd9c824dd9e26d0c.png)

If your system prompt never changes, you can also give it a marker of its own, and automatic caching handles the conversation after it.

One platform works differently. Amazon Bedrock (`bedrock-runtime`) returns a 400 error for the top-level `cache_control` field on models without automatic caching there. In that case, put the marker on the newest message yourself on every turn. How you do that depends on [which Bedrock API you call(opens in new tab)](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html):

- **InvokeModel:** add `cache_control` to the end of the newest message.
- **Converse:** add a `cachePoint` after the end of the newest message.

Quick check

Your app's conversation grows with every turn. How do you keep the newest messages cached?

Add cache\_control to the first message  Pass cache\_control on the first request only  Pass cache\_control to messages.create() on every request  Add cache\_control to the system prompt

## Check that caching is working[](https://academy.claude.com/courses/give-claude-the-right-context/cache-a-long-conversation)

For each request, the API sends back a response with Claude's reply and a `usage` field. The `usage` field gives three counts of tokens. Together, the three counts add up to all the text your app sent in the request:

- **Read from the cache:** `cache_read_input_tokens`
- **Written to the cache:** `cache_creation_input_tokens`
- **Not cached:** `input_tokens`

**A turn read from the cache if `cache_read_input_tokens` is greater than 0.** Here are example numbers for three turns of Alex's conversation:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Turn</th><th class="border-b border-strong p-sm text-left font-medium">Read</th><th class="border-b border-strong p-sm text-left font-medium">Written</th><th class="border-b border-strong p-sm text-left font-medium">Not cached</th></tr></thead><tbody><tr><td class="border-b p-sm">1</td><td class="border-b p-sm">0</td><td class="border-b p-sm">14,050</td><td class="border-b p-sm">4</td></tr><tr><td class="border-b p-sm">2</td><td class="border-b p-sm">14,050</td><td class="border-b p-sm">680</td><td class="border-b p-sm">4</td></tr><tr><td class="border-b p-sm">3</td><td class="border-b p-sm">14,730</td><td class="border-b p-sm">300</td><td class="border-b p-sm">4</td></tr></tbody></table>

When caching works, the read count grows every turn, while the written count stays small.

Short requests aren't cached. On Claude Opus 5.5, a request needs at least 512 tokens, counting the system prompt. Until the conversation reaches that length, both cache counts show 0.

## Fix caching when it stops working[](https://academy.claude.com/courses/give-claude-the-right-context/cache-a-long-conversation)

If `cache_read_input_tokens` is lower than on the previous turn, one of three things usually happened:

1. **An earlier message changed.** The API reads from the cache only when the earlier messages match exactly. Resend earlier messages exactly as you first sent them.
2. **More than five minutes passed between requests.** The cache expires five minutes after the start of the most recent request that used the cache. So if Claude takes four minutes to reply, the user has only one minute left to send the next message. If your users often need more time, add `"ttl": "1h"` to `cache_control` for a one-hour cache. Writing to the one-hour cache costs twice as much as normal input. So you save money only if at least two later requests read the cached text.
3. **One request added 20 or more content blocks.** The API looks for the cached text only among the last 20 content blocks in the request, and each document is one block. Claude's previous reply and the user's new question also count toward the 20 blocks. If Alex attaches 25 documents to one message, the cached text from the previous turn is too far back, so the API caches everything again. To fix this, also add `cache_control` to Claude's previous reply, so the API also checks from there. If Claude's previous reply has 20 or more blocks by itself, such as a reply with many citations, add `cache_control` to the user's previous message instead. If you use the one-hour cache, add `"ttl": "1h"` to that `cache_control` too, because a one-hour marker has to come before any five-minute one.

Below, change one thing in Alex's conversation and see what is still read from the cache.

Simulation: change one thing before your app sends the next message in a conversation, and see how much the API reads from the cache. For some changes, try a fix: a one-hour cache or a second cache\_control marker.

Alex has sent two messages about a research paper, and Claude has replied to both. Your app is about to send the whole conversation again, with Alex's third message.

Read from the cache: 4 of 6

cache\_read\_input\_tokens

1. System prompt
2. Alex's first message, with the paper
3. Claude's first reply
4. Alex's second message

Written to the cache: 2 of 6

cache\_creation\_input\_tokens

A write costs 1.25 times the normal input price

1. Claude's second reply
2. Alex's third messagemarker

Change one thing before your app sends Alex's third messageChange nothingEdit the system promptEdit Alex's second messageAlex pauses for more than five minutesAlex attaches 20 documents to the third message

No earlier message changed, so the API reads everything the previous request cached. Read from the cache: 4 of 6.

Try the fix: also add a cache\_control marker to Claude's second reply

If you still can't tell why `cache_read_input_tokens` dropped, use [cache diagnostics(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) on the Claude API. On every request, add a `diagnostics` field with the `id` of the previous response, or `null` on the first turn:

```
diagnostics={"previous_message_id": previous_response.id}
```



The response then says what changed since the previous request: the model, the system prompt, the tools or the messages.

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/cache-a-long-conversation)

- Pass `cache_control` to `messages.create()` on every request to keep the newest messages cached.
- Check `cache_read_input_tokens` in each response to see how much was read from the cache.
- Resend earlier messages exactly as you first sent them.
- If the cache often expires between your users' messages, use a longer cache.
- A request with 20 or more new content blocks can break caching. Add a second `cache_control` to an earlier message to fix it.

Was this helpful?
