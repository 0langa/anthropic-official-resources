Lesson 6 of 11 · Give Claude the right contextUse prompt caching for system prompts and documents

# Use prompt caching for system prompts and documents

Lesson 610 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fcache-the-part-every-request-shares)

A support app that answers questions about customer returns sends Claude the store's entire returns policy along with every question. The policy is about 3,000 tokens long, while the customer's question about the policy is only about a dozen. A different customer asks something else, and the app sends the entire policy again.

If you had to answer those questions yourself (without Claude), you would keep the policy open in front of you instead of getting a new copy for every customer. Prompt caching lets the API do something like that, which is quicker and much cheaper. **All you do is put the policy at the start of the request, before the question, and mark where the policy ends.**

## Identify the part of the request you send every time[](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)

For this example, look at the request the support app sends to Claude each time a customer asks a question. The instructions and the policy come first, and then the question comes last. The instructions and the policy are the same in every request, so you want the API to store both and reuse them.

Instead of telling the API to "store the policy", **you mark where to stop.** The API caches everything from the start of the request up to and including the marked block, and that cached text is called the prefix. The next request that begins with the exact same thing that is in the cache reads the prefix in the cache instead of treating it as a brand new thing to process. Reading the prefix costs a fraction of the normal price.

## Cache a system prompt[](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)

A system prompt holds the instructions you send before the actual messages. Sometimes you write the system prompt as a list of text blocks. To mark where the cached text ends, **add a field called `cache_control` to the last block you want to cache.** In this example, that block is the store's returns policy, which the code calls `POLICY`:

python

```
response = client.messages.create(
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
```

The customer's question, "Can I return opened headphones?", goes in the messages, after the `cache_control` marker, because the question is different each time. The `type` field is required, even though `ephemeral` is the only cache type.

What's the actual effect of caching, and how can you tell if it's working? When a request reads the prefix from the cache, you pay less for the tokens in the prefix, and the request is quicker to process. To check that caching is working, look at the `usage` field in the reply. Here are example numbers for two questions in a row:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">Field in <code class="cds-inline-code">usage</code></th><th class="border-b border-strong p-sm text-left font-medium">First question</th><th class="border-b border-strong p-sm text-left font-medium">Second question</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">cache_creation_input_tokens</code> (written)</td><td class="border-b p-sm">3,010</td><td class="border-b p-sm">0</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">cache_read_input_tokens</code> (read)</td><td class="border-b p-sm">0</td><td class="border-b p-sm">3,010</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">input_tokens</code> (after the marker)</td><td class="border-b p-sm">9</td><td class="border-b p-sm">12</td></tr></tbody></table>

On the first question, the prefix isn't in the cache yet. The API processes the entire prompt and writes the 3,010 tokens of the prefix to the cache as Claude starts replying. On the second question, the prefix is already in the cache, so the API reads those 3,010 tokens and writes nothing. The last row counts the tokens after the marker, which are only the customer's question.

## Cache documents too[](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)

You can also use prompt caching to cache documents, and not just text. In this example, the support app sends the store's returns policy and warranty as two documents in the user message. **Add the `cache_control` marker to the last document, and put the customer's question after that document:**

python

```
content = [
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
```

One marker is enough for both documents, because the API caches everything from the start of the request through the marked document. If the request also has a system prompt, the API caches the system prompt too. A request's parts always come in the same order: tools, then the system prompt, then the messages. So the system prompt comes before the marked document and doesn't need its own marker.

Quick check

A fire inspector has written 30 inspection reports. Your app asks Claude to check each report against a long fire safety manual, and it sends a separate request for each report. The manual is in the system prompt and has the cache\_control marker. The cache is empty when the app sends the first request. What is the earliest moment the other requests can read the cache?

When the app sends the first request  When Claude finishes replying to the first request  When five minutes have passed  When Claude starts replying to the first request

## Keep text that changes out of the cache[](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)

**The API reads the cache only when the prefix is exactly the same as last time.** If any text in the prefix changes, the API writes a new prefix to the cache instead of reading the old one.

For example, the support app might add the customer's name and recent orders to the start of the system prompt, so Claude can personalize the answer. Each customer has a different name and different orders, so each customer's requests have a different prefix. The API can't reuse the cached policy from one customer to the next. To fix this, put the customer's name and orders after the marker, next to the customer's question.

In the interactive below, the support app sends one request for each of two customers. Move the marker and the customer's name and orders, and see what the second request does.

Simulation: choose which block gets the cache\_control marker, and where a customer's name and orders go in the request. Then see whether a second request, for a different customer, reads the prefix from the cache.

Add `cache_control` to any block.

System promptPrefix

Instructions

Returns policylong enough to cache`cache_control`

User message

Customer's name and orderschanges

Customer's questionchanges

Move name and orders

The prefix is the same in both requests, so the second request reads it from the cache. The prefix includes Instructions and Returns policy.

<table class="mt-3 w-full table-fixed border-collapse text-sm wrap-anywhere"><caption class="pb-1 text-start text-xs text-secondary">The usage field for two requests in a row, for two different customers, starting with an empty cache</caption><thead><tr><th class="w-1/2 pb-2 text-start align-bottom font-medium md:w-3/5" scope="col">Field in usage</th><th class="px-1 pb-2 text-center font-medium" scope="col">First request</th><th class="px-1 pb-2 text-center font-medium" scope="col">Second request</th></tr></thead><tbody><tr class="h-11 border-t"><th class="pe-1 text-start font-mono text-xs font-normal" scope="row">cache_creation_<wbr/>input_tokens<wbr/></th><td class="px-1 text-center"><span class="inline-block rounded-sm border border-current px-1.5 text-xs font-semibold leading-5 text-accent bg-accent">Prefix</span></td><td class="px-1 text-center"><span class="font-mono text-secondary">0</span></td></tr><tr class="h-11 border-t"><th class="pe-1 text-start font-mono text-xs font-normal" scope="row">cache_read_<wbr/>input_tokens<wbr/></th><td class="px-1 text-center"><span class="font-mono text-secondary">0</span></td><td class="px-1 text-center"><span class="inline-block rounded-sm border border-current px-1.5 text-xs font-semibold leading-5 text-accent bg-accent">Prefix</span></td></tr></tbody></table>

## Check that caching will save you money[](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)

Prompt caching is for long text, so each model has a minimum prefix length. The minimum is 512 tokens on Claude Opus 5.5, and as many as 4,096 tokens on some older models. If your prefix is shorter than the minimum, Claude answers the request as usual, without caching. **You can tell because both cache numbers in `usage` are 0.**

Time also matters. The cache expires five minutes after the start of the most recent request that used the cache. Each read restarts the five minutes. If more than five minutes go by without a request, the next request that actually uses the prefix writes the prefix to the cache again.

Writing to the cache costs a little extra, but reading from the cache saves a lot. A write costs 25% more than normal input. A read costs 10% of the normal price on most models, and less on some newer ones, such as 2.5% on Claude Fable 5.2 and Claude Fable 5.1, and 5% on Claude Opus 5.5 and Claude Sonnet 5.5. **The extra cost of the write is worth paying if later requests read the prefix.** Even one read is enough to save money, and every read after that saves more. If you send the prefix only once, you pay extra for the write and save nothing.

Quick check

A bank's help app caches its long system prompt, with the default settings. One request writes the cache at 9:00. Three more start at 9:04, 9:08, and 9:12, all with the same system prompt. At what times does a request read the cache?

At 9:04, 9:08, and 9:12  At 9:04 and 9:12 only  At 9:04 and no later

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/cache-the-part-every-request-shares)

- Put the instructions and documents you send every time at the start of the request. Put anything that changes, like the customer's question, at the end.
- Add `cache_control` to the last block you want to cache.
- Check `usage` for a write on the first request and reads on later ones.
- Caching pays when the prefix is long enough and is read again within five minutes.

Was this helpful?
