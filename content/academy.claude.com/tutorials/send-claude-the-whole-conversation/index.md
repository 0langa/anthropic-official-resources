# Send Claude the whole conversation with each new message

Save every message in a list and send Claude the whole list, so Claude always knows what's been said.

5 minClaude Platform

![](https://academy.claude.com/assets/v1/thumbnail.dark-iicqprit.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-iicqprit.png)

When people chat with Claude in your app, they expect Claude to remember what they've said. But the Claude API doesn't remember earlier messages. So your app needs to send Claude the whole conversation with each new message.

For example, an online clothing shop's app lets customers ask Claude about returns. Here's a chat with a customer named Leo, who wants to return a rain jacket:

Diagram: a sample chat with a shop's returns app shows a customer asking a follow-up question with a pronoun, annotated to show the app sending Claude the whole conversation so Claude knows what the pronoun refers to.

Returns help

Leo

My rain jacket from order 4821 was delivered on November 2. It's unworn, but a size too small.

Claude

Your rain jacket is eligible for return as long as you start the return by December 2 (30 days after the November 2 delivery).

Leo

Can I still return it?

When Leo sends the question, the app sends Claude all three messages.

Claude

Yes, as long as today is December 2 or earlier.

So Claude knows that "it" means the rain jacket.

Write a message

If the app sent only Leo's question, Claude wouldn't know what "it" means.

**To help Claude remember a conversation, save every message in a list. Send Claude the whole list with each new message, and don't change what's already in the list.**



**The shop and its app are made up for this tutorial.** Before you run any code, follow the [quickstart(opens in new tab)](https://platform.claude.com/docs/en/get-started) to set up the Claude API.

## Save the conversation in a list[](https://academy.claude.com/tutorials/send-claude-the-whole-conversation)

Your app keeps one list of messages for each conversation. When someone writes a new message, your app does two things. Here's what the shop's app does when Leo asks, "Can I still return it?"

Diagram: a two-step picture showing an app sending Claude its saved list of messages plus a new one, then adding the new message and Claude's reply to that same list, teaching how Claude appears to remember a conversation.

1Send Claude the list, plus the new message.

The list

Leo's first message

Claude's first reply

New message

Leo's question

Sent to Claude

2After Claude replies, add the new message and the reply to the list.

The list

Leo's first message

Claude's first reply

Leo's question

Claude's second reply

Added to the list

In the shop's app, the list is named `history`, and a function named `ask` does both things. Click any part of the code to see what that part does:

Explorer: this widget shows a Python ask function that sends Claude a whole conversation; selecting each part reveals an explanation of how it builds history, calls the API, and saves Claude's reply for future messages.

python

`def ask(history, new_message):` `message = {"role": "user", "content": new_message}` `# 1. Send Claude the list, plus the new message
response = client.messages.create(
model="claude-opus-5-6",
max_tokens=16000,` `system=SYSTEM_PROMPT,` `messages=history + [message],
)` `if response.stop_reason == "refusal":
return response # Don't save a declined message` `# 2. After Claude replies, add the new message and the reply
history.append(message)
history.append({"role": "assistant", "content": response.content})
return response`

The app calls `ask` whenever a customer writes a message. The `history` list contains the earlier messages, and `new_message` is what the customer just wrote.

The Claude API needs to know who wrote each message. The `role` is `user` for the customer and `assistant` for Claude.

This call sends everything to Claude. The `model` value picks which Claude model replies, and `max_tokens` limits how much Claude can think and write.

The system prompt gives Claude instructions for the whole conversation, such as the shop's rules for returns. In your own app, set `SYSTEM_PROMPT` to your own instructions.

Here's where the app sends Claude the whole conversation: every message in `history`, plus the new message at the end.

Claude sometimes declines to answer a message for safety reasons. The app leaves that message out of the list, because otherwise Claude would decline later messages too.

After Claude replies, the app adds the new message and Claude's reply to the list. Next time, the app sends Claude the longer list.

To try the `ask` function, put these setup lines at the top of your file:

python

```
import anthropic

client = anthropic.Anthropic()
SYSTEM_PROMPT = ("You answer questions about returns for a clothing shop. "
                 "Unworn items can be returned within 30 days of delivery.")
```

Leo's conversation starts with an empty list. Then the app calls `ask` each time Leo writes:

python

```
history = []

ask(history, "My rain jacket from order 4821 was delivered on November 2. "
             "It's unworn, but a size too small.")
response = ask(history, "Can I still return it?")
```



**Start a new list for each conversation.** If two customers shared a list, Claude could tell one customer about the other customer's order.



If you don't want to send the whole conversation every time, try [message threads(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/message-threads), a beta feature.

## Save all of Claude's reply[](https://academy.claude.com/tutorials/send-claude-the-whole-conversation)

Claude's reply can include more than the answer that people read. The reply comes in pieces called blocks, and two kinds are common:

- **Thinking blocks** contain Claude's thinking before the answer. With Claude Opus 5.6, the blocks look empty by default, but they still contain the full thinking in encrypted form.
- **Text blocks** contain the answer.

Save every block exactly as Claude sent it, even the blocks that look empty. When your app sends the thinking blocks back with the next message, Claude can build on that thinking.

The `ask` function saves every block, because `response.content` is Claude's whole reply. To show people only the answer, pick out the text blocks:

python

```
for block in response.content:
    if block.type == "text":
        print(block.text)
```

## Don't change what you've already sent[](https://academy.claude.com/tutorials/send-claude-the-whole-conversation)

During a conversation, keep three things the same:

- Every message in the list, including Claude's replies
- The system prompt
- Any tools, which are functions that Claude can use

If your app changes one of these, Claude's saved thinking no longer matches the conversation. On [some models(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks), including Claude Opus 5.6, the API can then return a 400 error instead of a reply. If your app needs to change one of these, see [what to do instead(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/change-tools-or-instructions).

If an earlier message is wrong, put the correction in the next message. For example, Leo might realize that he gave the wrong order number. The app keeps Leo's first message as it is, and Leo gives the right number in his next message.



**Tell Claude today's date.** Claude doesn't know the date, which is why Claude told Leo, "Yes, as long as today is December 2 or earlier." If your app's answers depend on the date, start the person's next message with a sentence like "Today's date is November 19, 2026." Don't put the date in the system prompt, because the system prompt needs to stay the same during a conversation.

Was this helpful?
