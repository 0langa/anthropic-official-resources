import{n as e,r as t}from"../../../../../react-dijh7vs2.js";var n=t();function r(t){let r={code:"code",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{QuickCheck:i,ResourceWidget:o}=r;return i||a("QuickCheck",!0),o||a("ResourceWidget",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:"A support app that answers questions about customer returns sends Claude the store's entire returns policy along with every question. The policy is about 3,000 tokens long, while the customer's question about the policy is only about a dozen. A different customer asks something else, and the app sends the entire policy again."}),`
`,(0,n.jsxs)(r.p,{children:["If you had to answer those questions yourself (without Claude), you would keep the policy open in front of you instead of getting a new copy for every customer. Prompt caching lets the API do something like that, which is quicker and much cheaper. ",(0,n.jsx)(r.strong,{children:"All you do is put the policy at the start of the request, before the question, and mark where the policy ends."})]}),`
`,(0,n.jsx)(r.h2,{id:"identify-the-part-of-the-request-you-send-every-time",children:"Identify the part of the request you send every time"}),`
`,(0,n.jsx)(r.p,{children:"For this example, look at the request the support app sends to Claude each time a customer asks a question. The instructions and the policy come first, and then the question comes last. The instructions and the policy are the same in every request, so you want the API to store both and reuse them."}),`
`,(0,n.jsxs)(r.p,{children:['Instead of telling the API to "store the policy", ',(0,n.jsx)(r.strong,{children:"you mark where to stop."})," The API caches everything from the start of the request up to and including the marked block, and that cached text is called the prefix. The next request that begins with the exact same thing that is in the cache reads the prefix in the cache instead of treating it as a brand new thing to process. Reading the prefix costs a fraction of the normal price."]}),`
`,(0,n.jsx)(r.h2,{id:"cache-a-system-prompt",children:"Cache a system prompt"}),`
`,(0,n.jsxs)(r.p,{children:["A system prompt holds the instructions you send before the actual messages. Sometimes you write the system prompt as a list of text blocks. To mark where the cached text ends, ",(0,n.jsxs)(r.strong,{children:["add a field called ",(0,n.jsx)(r.code,{children:"cache_control"})," to the last block you want to cache."]})," In this example, that block is the store's returns policy, which the code calls ",(0,n.jsx)(r.code,{children:"POLICY"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=4096,
    system=[
        {"type": "text", "text": "You answer questions about returns."},
        {
            "type": "text",
            "text": POLICY,  # the full returns policy
            "cache_control": {"type": "ephemeral"},  # cache up to here
        },
    ],
    messages=[
        {"role": "user", "content": "Can I return opened headphones?"}
    ],
)
print(response.usage)
`})}),`
`,(0,n.jsxs)(r.p,{children:[`The customer's question, "Can I return opened headphones?", goes in the messages, after the `,(0,n.jsx)(r.code,{children:"cache_control"})," marker, because the question is different each time. The ",(0,n.jsx)(r.code,{children:"type"})," field is required, even though ",(0,n.jsx)(r.code,{children:"ephemeral"})," is the only cache type."]}),`
`,(0,n.jsxs)(r.p,{children:["What's the actual effect of caching, and how can you tell if it's working? When a request reads the prefix from the cache, you pay less for the tokens in the prefix, and the request is quicker to process. To check that caching is working, look at the ",(0,n.jsx)(r.code,{children:"usage"})," field in the reply. Here are example numbers for two questions in a row:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.th,{children:["Field in ",(0,n.jsx)(r.code,{children:"usage"})]}),(0,n.jsx)(r.th,{children:"First question"}),(0,n.jsx)(r.th,{children:"Second question"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:"cache_creation_input_tokens"})," (written)"]}),(0,n.jsx)(r.td,{children:"3,010"}),(0,n.jsx)(r.td,{children:"0"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:"cache_read_input_tokens"})," (read)"]}),(0,n.jsx)(r.td,{children:"0"}),(0,n.jsx)(r.td,{children:"3,010"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:"input_tokens"})," (after the marker)"]}),(0,n.jsx)(r.td,{children:"9"}),(0,n.jsx)(r.td,{children:"12"})]})]})]}),`
`,(0,n.jsx)(r.p,{children:"On the first question, the prefix isn't in the cache yet. The API processes the entire prompt and writes the 3,010 tokens of the prefix to the cache as Claude starts replying. On the second question, the prefix is already in the cache, so the API reads those 3,010 tokens and writes nothing. The last row counts the tokens after the marker, which are only the customer's question."}),`
`,(0,n.jsx)(r.h2,{id:"cache-documents-too",children:"Cache documents too"}),`
`,(0,n.jsxs)(r.p,{children:["You can also use prompt caching to cache documents, and not just text. In this example, the support app sends the store's returns policy and warranty as two documents in the user message. ",(0,n.jsxs)(r.strong,{children:["Add the ",(0,n.jsx)(r.code,{children:"cache_control"})," marker to the last document, and put the customer's question after that document:"]})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`content = [
    {"type": "document",
     "source": {"type": "text", "media_type": "text/plain",
                "data": POLICY}},
    {"type": "document",
     "source": {"type": "text", "media_type": "text/plain",
                "data": WARRANTY},
     "cache_control": {"type": "ephemeral"}},  # cache up to here
    {"type": "text", "text": "Can I return opened headphones?"},
]
messages = [{"role": "user", "content": content}]
`})}),`
`,(0,n.jsx)(r.p,{children:"One marker is enough for both documents, because the API caches everything from the start of the request through the marked document. If the request also has a system prompt, the API caches the system prompt too. A request's parts always come in the same order: tools, then the system prompt, then the messages. So the system prompt comes before the marked document and doesn't need its own marker."}),`
`,(0,n.jsx)(i,{question:"A fire inspector has written 30 inspection reports. Your app asks Claude to check each report against a long fire safety manual, and it sends a separate request for each report. The manual is in the system prompt and has the cache_control marker. The cache is empty when the app sends the first request. What is the earliest moment the other requests can read the cache?",options:[{label:"When the app sends the first request",feedback:"The cached prefix doesn't exist until Claude starts replying to the first request."},{label:"When Claude finishes replying to the first request",feedback:"The cached prefix exists earlier, once Claude starts replying to the first request."},{label:"When five minutes have passed",feedback:"Five minutes is how long the cache lasts, not a wait."},{label:"When Claude starts replying to the first request",correct:!0,feedback:"Right: the cached prefix exists once Claude starts replying to the first request."}]}),`
`,(0,n.jsx)(r.h2,{id:"keep-text-that-changes-out-of-the-cache",children:"Keep text that changes out of the cache"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"The API reads the cache only when the prefix is exactly the same as last time."})," If any text in the prefix changes, the API writes a new prefix to the cache instead of reading the old one."]}),`
`,(0,n.jsx)(r.p,{children:"For example, the support app might add the customer's name and recent orders to the start of the system prompt, so Claude can personalize the answer. Each customer has a different name and different orders, so each customer's requests have a different prefix. The API can't reuse the cached policy from one customer to the next. To fix this, put the customer's name and orders after the marker, next to the customer's question."}),`
`,(0,n.jsx)(r.p,{children:"In the interactive below, the support app sends one request for each of two customers. Move the marker and the customer's name and orders, and see what the second request does."}),`
`,(0,n.jsx)(o,{name:"CacheMarker",title:"Prompt caching: move the marker and the customer's name and orders"}),`
`,(0,n.jsx)(r.h2,{id:"check-that-caching-will-save-you-money",children:"Check that caching will save you money"}),`
`,(0,n.jsxs)(r.p,{children:["Prompt caching is for long text, so each model has a minimum prefix length. The minimum is 512 tokens on Claude Opus 5.5, and as many as 4,096 tokens on some older models. If your prefix is shorter than the minimum, Claude answers the request as usual, without caching. ",(0,n.jsxs)(r.strong,{children:["You can tell because both cache numbers in ",(0,n.jsx)(r.code,{children:"usage"})," are 0."]})]}),`
`,(0,n.jsx)(r.p,{children:"Time also matters. The cache expires five minutes after the start of the most recent request that used the cache. Each read restarts the five minutes. If more than five minutes go by without a request, the next request that actually uses the prefix writes the prefix to the cache again."}),`
`,(0,n.jsxs)(r.p,{children:["Writing to the cache costs a little extra, but reading from the cache saves a lot. A write costs 25% more than normal input. A read costs 10% of the normal price on most models, and less on some newer ones, such as 2.5% on Claude Fable 5.2 and Claude Fable 5.1, and 5% on Claude Opus 5.5 and Claude Sonnet 5.5. ",(0,n.jsx)(r.strong,{children:"The extra cost of the write is worth paying if later requests read the prefix."})," Even one read is enough to save money, and every read after that saves more. If you send the prefix only once, you pay extra for the write and save nothing."]}),`
`,(0,n.jsx)(i,{question:"A bank's help app caches its long system prompt, with the default settings. One request writes the cache at 9:00. Three more start at 9:04, 9:08, and 9:12, all with the same system prompt. At what times does a request read the cache?",options:[{label:"At 9:04, 9:08, and 9:12",correct:!0,feedback:"Right: each read renews the cache for five minutes."},{label:"At 9:04 and 9:12 only",feedback:"The 9:04 read renews the cache, so the 9:08 request reads too."},{label:"At 9:04 and no later",feedback:"Each read renews the cache for five minutes, so later requests read too."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Put the instructions and documents you send every time at the start of the request. Put anything that changes, like the customer's question, at the end."}),`
`,(0,n.jsxs)(r.li,{children:["Add ",(0,n.jsx)(r.code,{children:"cache_control"})," to the last block you want to cache."]}),`
`,(0,n.jsxs)(r.li,{children:["Check ",(0,n.jsx)(r.code,{children:"usage"})," for a write on the first request and reads on later ones."]}),`
`,(0,n.jsx)(r.li,{children:"Caching pays when the prefix is long enough and is read again within five minutes."}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["QuickCheck","ResourceWidget"];export{i as default};