Lesson 3 of 11 · Give Claude the right contextShow where Claude's answers about your documents come from

# Show where Claude's answers about your documents come from

Lesson 38 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fturn-on-citations)

An online store sells kitchen appliances, such as blenders. The store has an app that uses Claude to answer customers' questions about returns. With each question, the app sends Claude the returns policy. When Claude tells a customer that an opened blender can be returned within 15 days, the customer wants to see where the returns policy talks about that. Then the customer can double-check the answer and be sure. The store also wants to check that the policy really says 15 days.

**With citations, Claude's answer to the customer comes with quotes from the returns policy, along with where each quote is in the policy.** Next to "You can return an opened blender within 15 days," the answer includes the policy's own sentence: "Opened blenders can be returned within 15 days."

## Get citations for your documents[](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)

Your app sends Claude a message that's a list of blocks. The customer's question goes in a text block, which carries plain text. The returns policy goes in a document block, which carries a document such as a PDF or plain text. **To get citations, add `"citations": {"enabled": True}` to the document block.** There's no single setting for a whole request. So if your request has several document blocks, add the field to each one. If some blocks have citations enabled and others don't, the API returns an error.

The code below is the document block for the returns policy, sent as plain text:

python

```
{
    "type": "document",
    "source": {
        "type": "text",
        "media_type": "text/plain",
        "data": returns_policy,  # the policy's text, as a string
    },
    "title": "Returns policy",  # appears in each citation
    "citations": {"enabled": True},  # gets you citations
}
```

Citations work for PDFs and for files you uploaded with the Files API too. They also work in search result blocks, which carry the results of a search your app runs.



Citations don't work with [structured outputs(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), a setting that makes Claude reply in a JSON shape you choose. If a request enables citations and sets `output_config.format`, the API returns a 400 error. So when you need citations, leave out `output_config.format`.

## Find each quote and its place in your document[](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)

When your app sends the customer's question, the API responds with Claude's answer split into text blocks. Each text block carries some of the answer's text. With citations, a text block that uses the returns policy also has a `citations` list. For the question "Can I return a blender I already opened?", Claude's answer looks like this:

python

```
[
    {"type": "text", "text": "Yes. "},
    {
        "type": "text",
        "text": "You can return an opened blender within 15 days",
        "citations": [
            {
                "type": "char_location",
                "cited_text": "Opened blenders can be returned within 15 days. ",  # the quote
                "document_index": 0,  # which document: the first one you sent
                "document_title": "Returns policy",
                "start_char_index": 47,  # where the quote starts
                "end_char_index": 95,  # the first character after the quote
            }
        ],
    },
    {"type": "text", "text": "."},
]
```

The `start_char_index` and `end_char_index` numbers count characters from the start of the returns policy, beginning at 0. If you send a PDF instead, the citation gives page numbers in `start_page_number` and `end_page_number`. Pages count from 1. Like `end_char_index`, `end_page_number` is one past the end, so a quote that sits only on page 3 has an `end_page_number` of 4.

One way to show the customer where the answer comes from is a small link next to Claude's words. A citation for a document has no web address, so your app decides what the link opens. For example, the link can open the returns policy at the quoted sentence. The start and end numbers tell your app where that sentence is.

## Use the quotes to check what Claude says about your documents[](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)

The API copies `cited_text` straight from your document, so a citation always quotes real text from your document. But Claude's own words next to the quote can still get the policy wrong. **The quote lets anyone who reads the answer check Claude's words against the policy itself.**

If you send Claude several documents, `document_index` tells you which document a quote comes from. The first document you send is 0 and the second is 1.

For example, a customer asks: "My opened blender broke after a month. Can I still return it, or is it covered?" The app sends the returns policy first and the warranty second. Claude's answer says two things, and each comes with a quote from one of the documents:

- The returns policy, with `document_index` 0:
  - Claude says: "You can return an opened blender only within 15 days."
  - The quote: "Opened blenders can be returned within 15 days."
- The warranty, with `document_index` 1:
  - Claude says: "The blender's motor is covered for two years."
  - The quote: "The motor is covered for two years."

Each quote says the same thing as Claude's words, so the answer holds up when someone checks it.



The numbers in `document_index` don't start over with each new message. For example, after asking about the broken blender, the customer asks how to clean it. The app sends the user manual with that second question. A quote from the user manual has `document_index` 2, because the returns policy and the warranty in the first message come before it.

Below, move the documents and see each citation's `document_index` change.

Explorer: move three documents within and between two messages, and see what happens to each citation's document\_index. Documents count from 0, and the count doesn't start over in the second message.

The store's app sent the returns policy and the warranty in the first message, and the user manual in a second message. Each citation in Claude's answer carries the number of the document it quotes.

First message

0Returns policy

1Warranty

The customer's question. Text blocks get no number.

Second message

2User manual

The customer's question. Text blocks get no number.

What Claude saysdocument\_index

- You can return an opened blender only within 15 days.0
- The blender's motor is covered for two years.1
- The blender's jar can go in the dishwasher.2

Documents count from 0, and the count doesn't start over in the second message.

Quick check

An online store has an app that uses Claude to answer customers' questions about returns. Claude's answer to a customer says "You can return an opened blender within 30 days." The quote in its citation says "Opened blenders can be returned within 15 days." What does this tell you?

Claude's words are wrong, and the quote shows what the policy really says  The policy says 30 days, because Claude's words come with a citation  The citation is broken, because a quote always matches Claude's words

## What Claude can and can't cite in your documents[](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)

Claude can cite only the text in a document's `source`, so it can't cite any of these:

- the `title` field, even though Claude reads it
- an image, including an image inside a PDF
- a scanned PDF with no text in the PDF

For example, Claude can still answer questions about a scanned warranty. But Claude can't cite the warranty, so the answers have no quotes to check.

Quick check

Your app sends Claude a signed lease as a PDF, with citations enabled. The PDF is a scan of the paper lease. Claude answers questions about the lease, but it doesn't cite the lease. Why?

The scan has no text, and Claude can cite only text  Citations work only for plain text documents  The lease was sent as a PDF and not by file ID

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/turn-on-citations)

- Use citations when people need to see where Claude's answers about your documents come from, because each citation gives a quote and where that quote is in the document.
- A citation's quote is real text from your document, so people can use it to check whether Claude's words are right.
- Claude can cite only text, so it can answer questions about images and scanned documents but can't cite them.

Was this helpful?
