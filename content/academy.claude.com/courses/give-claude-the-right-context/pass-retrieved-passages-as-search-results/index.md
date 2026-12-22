Lesson 4 of 11 · Give Claude the right contextSend Claude only the documents that match a user's question

# Send Claude only the documents that match a user's question

Lesson 49 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fpass-retrieved-passages-as-search-results)

An online store sells kitchen appliances, such as blenders. The store has a help center with thousands of articles, and an app that uses Claude to answer customers' questions. Sending all those articles each time a customer asks something would make every request slow and expensive. So when a customer asks "How do I return an order?", the app first searches the help center for articles about returns. Then the app sends Claude only the few articles it found, along with the customer's question. Retrieving the articles that match a customer's question and having Claude answer from them is called retrieval-augmented generation, or RAG.

The customer also wants to see which articles the answer came from, to read more or double-check it. **With citations, Claude's answer comes with the title and source of each article it used.** In this store's app, the source is the article's web address. So next to "You can start a return from the Orders page," the app can show a link to the article "How to return an item."

## Sending each document with its title and source[](https://academy.claude.com/courses/give-claude-the-right-context/pass-retrieved-passages-as-search-results)

The store's app searches the help center for "How do I return an order?" and finds two articles:

- **How to return an item** at `help.example.com/returns`: "Start a return from the Orders page. Returns are free."
- **When you get your refund** at `help.example.com/refunds`: "Refunds arrive within 5 business days."

The store's app sends each article to Claude in a search result block, along with the article's title and web address. The search result block for the article "How to return an item" looks like this:

python

```
{
    "type": "search_result",
    "source": "help.example.com/returns",  # the article's web address
    "title": "How to return an item",  # the article's title
    "content": [  # the article's text
        {"type": "text", "text": "Start a return from the Orders page. Returns are free."}
    ],
    "citations": {"enabled": True},  # gets you citations
}
```



A search result block's `source` doesn't have to be a web address. Any text that stays the same works, such as an ID like `kb://article-1234`. A search result block carries only text, not images.

**Claude cites a search result only if citations are enabled on it, so every search result needs `"citations": {"enabled": True}`.** If some search results have citations enabled and others don't, the API returns an error.

The store's app sends Claude the customer's question and a search result block for each article it found, all in one user message. The question doesn't need extra words such as "cite your sources." Claude adds a citation on its own wherever its answer uses a search result.



This lesson doesn't cover how to build a search of your documents. The [guide to embeddings(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/embeddings) shows one way to do it.

## What a citation from a search result contains[](https://academy.claude.com/courses/give-claude-the-right-context/pass-retrieved-passages-as-search-results)

The API responds with Claude's answer split into text blocks. A text block that uses a search result also has a `citations` list. For the question "How do I return an order?", one text block looks like this:

python

```
{
    "type": "text",
    "text": "You can start a return from the Orders page.",  # Claude's words
    "citations": [
        {
            "type": "search_result_location",
            "source": "help.example.com/returns",  # where to link
            "title": "How to return an item",  # the link's label
            "cited_text": "Start a return from the Orders page. Returns are free.",  # the quote
            # ...plus a few fields that locate the quote in your search results
        }
    ],
}
```

The store's app uses `source` to link to the article and `title` to label the link. For example, the app can show the customer an answer like this:

> You can start a return from the Orders page (How to return an item). Your refund arrives within 5 business days (When you get your refund).



The citation's `cited_text` includes "Returns are free." even though Claude's answer doesn't mention cost. That's because Claude can't cite less than a whole text block from a search result's `content`. Splitting each article's text into several smaller text blocks gives shorter quotes.

Quick check

A gardening website has an app that uses Claude to answer questions from its how-to articles. The app sends each matching article as a search result, with citations enabled and the article's web address as the source. How does the app get the web address of each article Claude used?

From each citation's source  By asking Claude to write the web addresses into its answer  From each citation's cited\_text

## Searching first, or letting Claude search with a tool[](https://academy.claude.com/courses/give-claude-the-right-context/pass-retrieved-passages-as-search-results)

Some customer questions need more than one search. For example, "My blender broke. Can I return it, or is it covered by the warranty?" needs articles about returns and articles about the warranty. The store's app searches the help center once before calling Claude. That one search might not find both kinds of article.

Instead of searching first, the store's app can give Claude a tool that searches the help center. With this tool, Claude decides when to search and writes the search terms. The app runs each search.

When Claude asks for a search, the store's app replies with a `tool_result` that contains a search result block for each article the search found. That `tool_result` can't contain anything else, such as text.

![When the app searches first, the app searches, sends one user message with the articles and the question, and Claude answers. When Claude asks for a search, Claude calls the tool, the app searches, adds another user message whose tool result contains the articles, and sends the conversation to Claude.](https://academy.claude.com/assets/v1/search-flow-haoc5h7c.webp)

An app can't know ahead of time what each customer will ask. So for each feature, an app usually either searches first or lets Claude search, based on the questions that feature gets:

- **Searching first** suits a feature whose questions are all about one topic, such as a help box on the store's returns page that answers questions about returns. For a question like "How do I return an order?", one search for returns finds the right articles. The store's app sends Claude a single request, so the customer gets an answer quickly.
- **Letting Claude search** suits a feature that answers questions about anything, such as the store's support chat. For a question like "My blender broke. Can I return it, or is it covered by the warranty?", Claude can search for returns and then search again for the warranty. But each time Claude asks for a search, the store's app has to send Claude another request with what the search found. So even one search takes two requests instead of one, and the customer waits longer.

**So the choice comes down to one question: can one search find everything that a feature's questions need?** If the answer is yes, searching first is faster, because it takes only one request. If the answer is no, letting Claude search gives answers that cover the whole question.



In the store's support chat, the store's app can search the help center before calling Claude and also give Claude a tool that searches the help center. Claude answers from the articles the app sent, or uses the tool to search again when those articles aren't enough. So simple questions get quick answers, and questions about several things still get all the articles they need.

Quick check

A travel company is adding two features that use Claude. One is a help box on the baggage page that answers questions about baggage, such as "Can I bring a second carry-on?" The other is a trip chat that answers questions about anything to do with a trip, such as "My flight was canceled. Can I get a refund, and does my hotel booking change too?" Which feature should let Claude search the company's help articles with a tool?

The trip chat  The baggage help box  Both features

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/pass-retrieved-passages-as-search-results)

- Send Claude only the documents that match a question, because sending every document with each question makes requests slow and expensive.
- Send each document as a search result block with citations enabled, because each citation then gives back the document's source and title for your app to link to.
- Give Claude a tool that searches your documents only for features whose questions often need more than one search, because searching first takes one request but can miss articles the answer needs.

Was this helpful?
