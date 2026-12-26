Lesson 8 of 11 · Give Claude the right contextSend Claude hundreds of requests in one batch

# Send Claude hundreds of requests in one batch

Lesson 88 min

Sign in to save your progressYou can keep reading without an account, but completed lessons won’t be saved.

Not now[Sign in](https://academy.claude.com/login?returnTo=%2Fcourses%2Fgive-claude-the-right-context%2Fsend-many-requests-in-one-batch)

If your app sends Claude hundreds of requests and the replies aren't needed right away, send them to the API together, in one Message Batch. Each request in a batch costs 50% less than a standard request (see [batch pricing(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/batch-processing)). Batches suit work like summarizing a large set of documents, labeling data, or testing a prompt against hundreds of examples. In exchange for the lower price, the replies can take up to 24 hours to arrive, and they come back in any order.

Using a batch takes three steps:

1. Send all the requests in one call.
2. Get the results once Claude finishes.
3. Check which requests succeeded or failed, and send the failed ones again.

## Choose between a batch and standard requests[](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch)

Send a Message Batch when your app can wait for Claude's replies. Most batches finish within an hour, but a batch can take up to 24 hours. If a person is waiting for a reply, such as a customer in a chat window, send a standard request instead.

The Message Batches API works on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). It isn't available on Amazon Bedrock, Microsoft Foundry, or Claude Models on Google Cloud (Google managed). Amazon Bedrock and Google Cloud each have their own way to send requests as a batch.



If your organization has a [zero data retention agreement(opens in new tab)](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) with Anthropic, that agreement doesn't cover the Message Batches API, because Anthropic stores the requests and results in each batch.

Quick check

Which of these should your app send as a Message Batch?

A reply to a customer in a chat window  Summaries of 5,000 product reviews for a weekly report  An answer to a question a user just typed  A reply shown word by word as Claude writes it

## Send all the requests in one call[](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch)

In this example, your app summarizes 400 support tickets, so the batch contains one request for each ticket. Each request in a batch must include two parts:

- **`custom_id`:** an ID you choose for the request. Each result comes back with this ID, so you can tell which ticket a summary belongs to.
- **`params`:** the request itself, with the same fields you pass to `client.messages.create()`, such as `model`, `max_tokens` and `messages`.

Any ID works, as long as it's unique within the batch, 1 to 64 characters long, and made only of letters, numbers, hyphens and underscores. The ticket's own ID, such as `tkt-20931`, is the easiest choice, because each result then points straight to its ticket.

The code below makes one request for each ticket, then sends them all with one call to `client.messages.batches.create()`:

python

```
import anthropic
from anthropic.types.message_create_params import (
    MessageCreateParamsNonStreaming,
)
from anthropic.types.messages.batch_create_params import Request

client = anthropic.Anthropic()

# tickets maps each ticket ID to its text
requests = []
for ticket_id, text in tickets.items():
    prompt = f"Summarize this support ticket in one sentence:\n\n{text}"
    requests.append(
        Request(
            custom_id=ticket_id,  # the ID for this request
            params=MessageCreateParamsNonStreaming(  # what goes to Claude
                model="claude-opus-5-5",
                max_tokens=4096,
                messages=[{"role": "user", "content": prompt}],
            ),
        )
    )

batch = client.messages.batches.create(requests=requests)
# The next steps use batch.id to check on the batch and get its results
```

## Get the results once Claude finishes[](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch)

`batches.create()` returns right away, before Claude has answered any requests. Claude answers them later. The batch's `processing_status` starts as `in_progress` and changes to `ended` when every request has finished. To check the status, call `client.messages.batches.retrieve()` with the batch's ID. The code below checks once a minute, then fetches the results with `client.messages.batches.results()` once the status is `ended`:

python

```
import time

# Check once a minute until the batch ends
while True:
    batch = client.messages.batches.retrieve(batch.id)
    if batch.processing_status == "ended":
        break
    time.sleep(60)

# Store each result under its ticket ID
results = {}
for result in client.messages.batches.results(batch.id):
    results[result.custom_id] = result.result
```

The code stores each result under its `custom_id`, so you can look up any ticket's result by the ticket's ID. Results stay available for 29 days after you create the batch.

![Lines join five requests to five results by ticket ID. The results are in a different order, and the first request's result is fourth.](https://academy.claude.com/assets/media/96872f26de37ff7f9899c8f091f455bd62e1faf4fbd6bb6d47841b766deb55c5.png)

*Example ticket IDs, with results in a made-up order.*



To [cancel a batch(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/batch-processing) that's still in progress, call `client.messages.batches.cancel()` with the batch's ID.

## Check which requests succeeded or failed[](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch)

The batch returns one result for every request, including requests that failed. Each result's `type` says what happened:

<table class="w-full text-body"><thead><tr><th class="border-b border-strong p-sm text-left font-medium">The result's <code class="cds-inline-code">type</code></th><th class="border-b border-strong p-sm text-left font-medium">What happened</th></tr></thead><tbody><tr><td class="border-b p-sm"><code class="cds-inline-code">succeeded</code></td><td class="border-b p-sm">Claude replied</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">errored</code></td><td class="border-b p-sm">The request hit an error</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">expired</code></td><td class="border-b p-sm">The 24 hours ran out before Claude got the request</td></tr><tr><td class="border-b p-sm"><code class="cds-inline-code">canceled</code></td><td class="border-b p-sm">You canceled the batch before Claude got the request</td></tr></tbody></table>

You don't pay for `errored`, `expired`, or `canceled` requests. Two kinds of result need a closer look:

1. **A refusal.** Claude Opus 5.5 has [safety classifiers(opens in new tab)](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) that can decline a request in some areas, such as cybersecurity and biology. A declined request still comes back as `succeeded`, so check that its `stop_reason` isn't `"refusal"` before you use the reply.
2. **An error.** Each `errored` result includes an error type.
   - If the error type is `invalid_request_error`, read the error message in the result. Usually, something in the request's format or content isn't valid, such as a missing `max_tokens` or a field that batches don't support, like `stream`. But the error message might instead say that your account reached a spend limit that you set. Fix the problem before you send the request again.
   - If the error type is `api_error` or `overloaded_error`, the problem was on Anthropic's side, so send the request again unchanged.
   - For any other error type, such as `not_found_error` or `billing_error`, [look up what the error means(opens in new tab)](https://platform.claude.com/docs/en/api/errors). Then check the request and your account settings before you send the request again.

To send failed requests again, put them in a new batch.

Quick check

Your batch has ended. How do you find out which requests failed?

Check the type of each result  Look for requests with no result  Check the batch's processing\_status  Read Claude's reply in each result

## Key takeaways[](https://academy.claude.com/courses/give-claude-the-right-context/send-many-requests-in-one-batch)

- Send requests as a Message Batch when your app doesn't need the replies right away. Each request in a batch costs less than a standard request.
- A batch can take up to 24 hours, so check its status and get the results once it has ended.
- The batch returns one result for every request, so check each result's type to find the requests that failed.
- A refusal still comes back as `succeeded`, so check `stop_reason` before you use a reply.
- Fix the cause of an `invalid_request_error` before you send the request again in a new batch.

Was this helpful?
