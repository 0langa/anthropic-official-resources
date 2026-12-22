import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={a:"a",code:"code",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{ImageFigure:i,QuickCheck:o,ResourceWidget:s}=r;return i||a("ImageFigure",!0),o||a("QuickCheck",!0),s||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"When your app sends a conversation to the Messages API, each new request sends the entire conversation again: every message from the user and every reply from Claude so far. Each message from the user, with Claude's reply to it, is one turn of the conversation. After ten turns, most of each request is text Claude already read on an earlier turn. When using prompt caching, Claude doesn't have to read that text again from the start, so each turn is faster and cheaper."}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"To cache a conversation, you add one setting to the request, and each reply from Claude shows whether caching worked."})}),`
`,(0,n.jsx)(r.h2,{id:"each-request-resends-the-whole-conversation",children:"Each request resends the whole conversation"}),`
`,(0,n.jsx)(r.p,{children:"In this example, a user named Alex is asking Claude about a research paper. When Alex sends a third message, your app sends this list of messages to the Messages API. Claude's replies are shortened here to fit on the page:"}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`messages = [
    {"role": "user", "content": "I'm Alex. Here's a paper:\\n\\n" + paper},
    {"role": "assistant", "content": "Nice to meet you, Alex!"},
    {"role": "user", "content": "What's the main result?"},
    {"role": "assistant", "content": "A small model matched a large one."},
    {"role": "user", "content": "How did they measure that?"},
]
`})}),`
`,(0,n.jsx)(r.p,{children:"The first four messages come from the previous turn: the three your app sent, and Claude's reply to them. Only the last message, Alex's new question, is new. So the text worth caching is the whole conversation so far, and the conversation gets longer every turn. To cache text, you mark where the text to cache ends, and the API caches everything from the start of the request up to that marker. If you put the marker on one message by hand, the next turn adds messages after that message, and the newest messages aren't cached."}),`
`,(0,n.jsx)(r.h2,{id:"turn-on-automatic-caching",children:"Turn on automatic caching"}),`
`,(0,n.jsxs)(r.p,{children:["To keep the newest messages in Alex's conversation cached, use automatic caching. Instead of putting ",(0,n.jsx)(r.code,{children:"cache_control"})," on one message, you pass it to ",(0,n.jsx)(r.code,{children:"messages.create()"})," next to ",(0,n.jsx)(r.code,{children:"model"})," and ",(0,n.jsx)(r.code,{children:"messages"}),", so it applies to the whole request. The API then puts the marker at the end of each request for you, so the marker moves forward as the conversation grows. The API doesn't remember settings from earlier requests, so include the field in every request, not just the first:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=4096,
    cache_control={"type": "ephemeral"},  # turns on automatic caching
    system="You are a helpful assistant that remembers our conversation.",
    messages=messages,
)
print(response.usage)
`})}),`
`,(0,n.jsxs)(r.p,{children:["Each time your app sends a new request, the API puts the marker at the end of the request. In Alex's conversation, that's the end of Alex's newest message, so the API caches everything up to and including that message. ",(0,n.jsx)(r.strong,{children:"Each request reads the earlier turns from the cache and writes only the new ones."})]}),`
`,(0,n.jsx)(i,{src:"./marker-moves-each-turn.png",alt:"Three turns of Alex's conversation. On each turn a marker sits on Alex's newest message. On turns two and three, the messages from the earlier request are read from the cache, and the newer messages are written to it."}),`
`,(0,n.jsx)(r.p,{children:"If your system prompt never changes, you can also give it a marker of its own, and automatic caching handles the conversation after it."}),`
`,(0,n.jsxs)(r.p,{children:["One platform works differently. Amazon Bedrock (",(0,n.jsx)(r.code,{children:"bedrock-runtime"}),") returns a 400 error for the top-level ",(0,n.jsx)(r.code,{children:"cache_control"})," field on models without automatic caching there. In that case, put the marker on the newest message yourself on every turn. How you do that depends on ",(0,n.jsx)(r.a,{href:"https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html",children:"which Bedrock API you call"}),":"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"InvokeModel:"})," add ",(0,n.jsx)(r.code,{children:"cache_control"})," to the end of the newest message."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Converse:"})," add a ",(0,n.jsx)(r.code,{children:"cachePoint"})," after the end of the newest message."]}),`
`]}),`
`,(0,n.jsx)(o,{question:"Your app's conversation grows with every turn. How do you keep the newest messages cached?",options:[{label:"Add cache_control to the first message",feedback:"The marker stays on that message, so the messages after it aren't cached."},{label:"Pass cache_control on the first request only",feedback:"The API doesn't remember settings from earlier requests, so later requests aren't cached."},{label:"Pass cache_control to messages.create() on every request",correct:!0,feedback:"Right: the API then puts the marker at the end of each request, so the newest messages are cached."},{label:"Add cache_control to the system prompt",feedback:"That caches the system prompt only, not the conversation after it."}]}),`
`,(0,n.jsx)(r.h2,{id:"check-that-caching-is-working",children:"Check that caching is working"}),`
`,(0,n.jsxs)(r.p,{children:["For each request, the API sends back a response with Claude's reply and a ",(0,n.jsx)(r.code,{children:"usage"})," field. The ",(0,n.jsx)(r.code,{children:"usage"})," field gives three counts of tokens. Together, the three counts add up to all the text your app sent in the request:"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Read from the cache:"})," ",(0,n.jsx)(r.code,{children:"cache_read_input_tokens"})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Written to the cache:"})," ",(0,n.jsx)(r.code,{children:"cache_creation_input_tokens"})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Not cached:"})," ",(0,n.jsx)(r.code,{children:"input_tokens"})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsxs)(r.strong,{children:["A turn read from the cache if ",(0,n.jsx)(r.code,{children:"cache_read_input_tokens"})," is greater than 0."]})," Here are example numbers for three turns of Alex's conversation:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"Turn"}),(0,n.jsx)(r.th,{children:"Read"}),(0,n.jsx)(r.th,{children:"Written"}),(0,n.jsx)(r.th,{children:"Not cached"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"1"}),(0,n.jsx)(r.td,{children:"0"}),(0,n.jsx)(r.td,{children:"14,050"}),(0,n.jsx)(r.td,{children:"4"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"2"}),(0,n.jsx)(r.td,{children:"14,050"}),(0,n.jsx)(r.td,{children:"680"}),(0,n.jsx)(r.td,{children:"4"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:"3"}),(0,n.jsx)(r.td,{children:"14,730"}),(0,n.jsx)(r.td,{children:"300"}),(0,n.jsx)(r.td,{children:"4"})]})]})]}),`
`,(0,n.jsx)(r.p,{children:"When caching works, the read count grows every turn, while the written count stays small."}),`
`,(0,n.jsx)(r.p,{children:"Short requests aren't cached. On Claude Opus 5.5, a request needs at least 512 tokens, counting the system prompt. Until the conversation reaches that length, both cache counts show 0."}),`
`,(0,n.jsx)(r.h2,{id:"fix-caching-when-it-stops-working",children:"Fix caching when it stops working"}),`
`,(0,n.jsxs)(r.p,{children:["If ",(0,n.jsx)(r.code,{children:"cache_read_input_tokens"})," is lower than on the previous turn, one of three things usually happened:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"An earlier message changed."})," The API reads from the cache only when the earlier messages match exactly. Resend earlier messages exactly as you first sent them."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"More than five minutes passed between requests."})," The cache expires five minutes after the start of the most recent request that used the cache. So if Claude takes four minutes to reply, the user has only one minute left to send the next message. If your users often need more time, add ",(0,n.jsx)(r.code,{children:'"ttl": "1h"'})," to ",(0,n.jsx)(r.code,{children:"cache_control"})," for a one-hour cache. Writing to the one-hour cache costs twice as much as normal input. So you save money only if at least two later requests read the cached text."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"One request added 20 or more content blocks."})," The API looks for the cached text only among the last 20 content blocks in the request, and each document is one block. Claude's previous reply and the user's new question also count toward the 20 blocks. If Alex attaches 25 documents to one message, the cached text from the previous turn is too far back, so the API caches everything again. To fix this, also add ",(0,n.jsx)(r.code,{children:"cache_control"})," to Claude's previous reply, so the API also checks from there. If Claude's previous reply has 20 or more blocks by itself, such as a reply with many citations, add ",(0,n.jsx)(r.code,{children:"cache_control"})," to the user's previous message instead. If you use the one-hour cache, add ",(0,n.jsx)(r.code,{children:'"ttl": "1h"'})," to that ",(0,n.jsx)(r.code,{children:"cache_control"})," too, because a one-hour marker has to come before any five-minute one."]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"Below, change one thing in Alex's conversation and see what is still read from the cache."}),`
`,(0,n.jsx)(s,{name:"ChangeOneThing",title:"Prompt caching: change one thing and see what is read"}),`
`,(0,n.jsxs)(r.p,{children:["If you still can't tell why ",(0,n.jsx)(r.code,{children:"cache_read_input_tokens"})," dropped, use ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics",children:"cache diagnostics"})," on the Claude API. On every request, add a ",(0,n.jsx)(r.code,{children:"diagnostics"})," field with the ",(0,n.jsx)(r.code,{children:"id"})," of the previous response, or ",(0,n.jsx)(r.code,{children:"null"})," on the first turn:"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{children:`diagnostics={"previous_message_id": previous_response.id}
`})}),`
`,(0,n.jsx)(r.p,{children:"The response then says what changed since the previous request: the model, the system prompt, the tools or the messages."}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["Pass ",(0,n.jsx)(r.code,{children:"cache_control"})," to ",(0,n.jsx)(r.code,{children:"messages.create()"})," on every request to keep the newest messages cached."]}),`
`,(0,n.jsxs)(r.li,{children:["Check ",(0,n.jsx)(r.code,{children:"cache_read_input_tokens"})," in each response to see how much was read from the cache."]}),`
`,(0,n.jsx)(r.li,{children:"Resend earlier messages exactly as you first sent them."}),`
`,(0,n.jsx)(r.li,{children:"If the cache often expires between your users' messages, use a longer cache."}),`
`,(0,n.jsxs)(r.li,{children:["A request with 20 or more new content blocks can break caching. Add a second ",(0,n.jsx)(r.code,{children:"cache_control"})," to an earlier message to fix it."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["ImageFigure","QuickCheck","ResourceWidget"];export{i as default};