import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...e(),...t.components},{Callout:i,ImageFigure:o,QuickCheck:s}=r;return i||a("Callout",!0),o||a("ImageFigure",!0),s||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`An online store sells kitchen appliances, such as blenders. The store has a help center with thousands of articles, and an app that uses Claude to answer customers' questions. Sending all those articles each time a customer asks something would make every request slow and expensive. So when a customer asks "How do I return an order?", the app first searches the help center for articles about returns. Then the app sends Claude only the few articles it found, along with the customer's question. Retrieving the articles that match a customer's question and having Claude answer from them is called retrieval-augmented generation, or RAG.`}),`
`,(0,n.jsxs)(r.p,{children:["The customer also wants to see which articles the answer came from, to read more or double-check it. ",(0,n.jsx)(r.strong,{children:"With citations, Claude's answer comes with the title and source of each article it used."}),` In this store's app, the source is the article's web address. So next to "You can start a return from the Orders page," the app can show a link to the article "How to return an item."`]}),`
`,(0,n.jsx)(r.h2,{id:"sending-each-document-with-its-title-and-source",children:"Sending each document with its title and source"}),`
`,(0,n.jsx)(r.p,{children:`The store's app searches the help center for "How do I return an order?" and finds two articles:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"How to return an item"})," at ",(0,n.jsx)(r.code,{children:"help.example.com/returns"}),': "Start a return from the Orders page. Returns are free."']}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"When you get your refund"})," at ",(0,n.jsx)(r.code,{children:"help.example.com/refunds"}),': "Refunds arrive within 5 business days."']}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`The store's app sends each article to Claude in a search result block, along with the article's title and web address. The search result block for the article "How to return an item" looks like this:`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`{
    "type": "search_result",
    "source": "help.example.com/returns",  # the article's web address
    "title": "How to return an item",  # the article's title
    "content": [  # the article's text
        {"type": "text", "text": "Start a return from the Orders page. Returns are free."}
    ],
    "citations": {"enabled": True},  # gets you citations
}
`})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["A search result block's ",(0,n.jsx)(r.code,{children:"source"})," doesn't have to be a web address. Any text that stays the same works, such as an ID like ",(0,n.jsx)(r.code,{children:"kb://article-1234"}),". A search result block carries only text, not images."]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["Claude cites a search result only if citations are enabled on it, so every search result needs ",(0,n.jsx)(r.code,{children:'"citations": {"enabled": True}'}),"."]})," If some search results have citations enabled and others don't, the API returns an error."]}),`
`,(0,n.jsx)(r.p,{children:`The store's app sends Claude the customer's question and a search result block for each article it found, all in one user message. The question doesn't need extra words such as "cite your sources." Claude adds a citation on its own wherever its answer uses a search result.`}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["This lesson doesn't cover how to build a search of your documents. The ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/embeddings",children:"guide to embeddings"})," shows one way to do it."]})}),`
`,(0,n.jsx)(r.h2,{id:"what-a-citation-from-a-search-result-contains",children:"What a citation from a search result contains"}),`
`,(0,n.jsxs)(r.p,{children:["The API responds with Claude's answer split into text blocks. A text block that uses a search result also has a ",(0,n.jsx)(r.code,{children:"citations"}),' list. For the question "How do I return an order?", one text block looks like this:']}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`{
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
`})}),`
`,(0,n.jsxs)(r.p,{children:["The store's app uses ",(0,n.jsx)(r.code,{children:"source"})," to link to the article and ",(0,n.jsx)(r.code,{children:"title"})," to label the link. For example, the app can show the customer an answer like this:"]}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsx)(r.p,{children:"You can start a return from the Orders page (How to return an item). Your refund arrives within 5 business days (When you get your refund)."}),`
`]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["The citation's ",(0,n.jsx)(r.code,{children:"cited_text"}),` includes "Returns are free." even though Claude's answer doesn't mention cost. That's because Claude can't cite less than a whole text block from a search result's `,(0,n.jsx)(r.code,{children:"content"}),". Splitting each article's text into several smaller text blocks gives shorter quotes."]})}),`
`,(0,n.jsx)(s,{question:"A gardening website has an app that uses Claude to answer questions from its how-to articles. The app sends each matching article as a search result, with citations enabled and the article's web address as the source. How does the app get the web address of each article Claude used?",options:[{label:"From each citation's source",correct:!0,feedback:"Right: each citation gives back the source the app sent with the article, here its web address."},{label:"By asking Claude to write the web addresses into its answer",feedback:"That isn't needed: each citation already carries the source, so the link doesn't depend on Claude's words."},{label:"From each citation's cited_text",feedback:"The cited_text is the article's own text. The web address is in source."}]}),`
`,(0,n.jsx)(r.h2,{id:"searching-first-or-letting-claude-search-with-a-tool",children:"Searching first, or letting Claude search with a tool"}),`
`,(0,n.jsx)(r.p,{children:`Some customer questions need more than one search. For example, "My blender broke. Can I return it, or is it covered by the warranty?" needs articles about returns and articles about the warranty. The store's app searches the help center once before calling Claude. That one search might not find both kinds of article.`}),`
`,(0,n.jsx)(r.p,{children:"Instead of searching first, the store's app can give Claude a tool that searches the help center. With this tool, Claude decides when to search and writes the search terms. The app runs each search."}),`
`,(0,n.jsxs)(r.p,{children:["When Claude asks for a search, the store's app replies with a ",(0,n.jsx)(r.code,{children:"tool_result"})," that contains a search result block for each article the search found. That ",(0,n.jsx)(r.code,{children:"tool_result"})," can't contain anything else, such as text."]}),`
`,(0,n.jsx)(o,{src:"./search-flow.webp",alt:"When the app searches first, the app searches, sends one user message with the articles and the question, and Claude answers. When Claude asks for a search, Claude calls the tool, the app searches, adds another user message whose tool result contains the articles, and sends the conversation to Claude."}),`
`,(0,n.jsx)(r.p,{children:"An app can't know ahead of time what each customer will ask. So for each feature, an app usually either searches first or lets Claude search, based on the questions that feature gets:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Searching first"}),` suits a feature whose questions are all about one topic, such as a help box on the store's returns page that answers questions about returns. For a question like "How do I return an order?", one search for returns finds the right articles. The store's app sends Claude a single request, so the customer gets an answer quickly.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Letting Claude search"}),` suits a feature that answers questions about anything, such as the store's support chat. For a question like "My blender broke. Can I return it, or is it covered by the warranty?", Claude can search for returns and then search again for the warranty. But each time Claude asks for a search, the store's app has to send Claude another request with what the search found. So even one search takes two requests instead of one, and the customer waits longer.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"So the choice comes down to one question: can one search find everything that a feature's questions need?"})," If the answer is yes, searching first is faster, because it takes only one request. If the answer is no, letting Claude search gives answers that cover the whole question."]}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsx)(r.p,{children:"In the store's support chat, the store's app can search the help center before calling Claude and also give Claude a tool that searches the help center. Claude answers from the articles the app sent, or uses the tool to search again when those articles aren't enough. So simple questions get quick answers, and questions about several things still get all the articles they need."})}),`
`,(0,n.jsx)(s,{question:`A travel company is adding two features that use Claude. One is a help box on the baggage page that answers questions about baggage, such as "Can I bring a second carry-on?" The other is a trip chat that answers questions about anything to do with a trip, such as "My flight was canceled. Can I get a refund, and does my hotel booking change too?" Which feature should let Claude search the company's help articles with a tool?`,options:[{label:"The trip chat",correct:!0,feedback:"Right: one question in the trip chat can be about several things, such as flights and hotels. One search before calling Claude might find only one kind of article, so Claude needs to be able to search again."},{label:"The baggage help box",feedback:"Every question in the baggage help box is about baggage, so one search before calling Claude finds the right articles. The answer then takes only one request."},{label:"Both features",feedback:"The baggage help box doesn't need the tool. One search finds its articles, and searching first answers with one request instead of two."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Send Claude only the documents that match a question, because sending every document with each question makes requests slow and expensive."}),`
`,(0,n.jsx)(r.li,{children:"Send each document as a search result block with citations enabled, because each citation then gives back the document's source and title for your app to link to."}),`
`,(0,n.jsx)(r.li,{children:"Give Claude a tool that searches your documents only for features whose questions often need more than one search, because searching first takes one request but can miss articles the answer needs."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","ImageFigure","QuickCheck"];export{i as default};