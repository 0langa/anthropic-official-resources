import{n as e,r as t}from"../../../../../react-m2eh7lvh.js";var n=t();function r(t){let r={a:"a",code:"code",em:"em",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...e(),...t.components},{Callout:i,ImageFigure:o,QuickCheck:s}=r;return i||a("Callout",!0),o||a("ImageFigure",!0),s||a("QuickCheck",!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:["If your app sends Claude hundreds of requests and the replies aren't needed right away, send them to the API together, in one Message Batch. Each request in a batch costs 50% less than a standard request (see ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/batch-processing#pricing",children:"batch pricing"}),"). Batches suit work like summarizing a large set of documents, labeling data, or testing a prompt against hundreds of examples. In exchange for the lower price, the replies can take up to 24 hours to arrive, and they come back in any order."]}),`
`,(0,n.jsx)(r.p,{children:"Using a batch takes three steps:"}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:"Send all the requests in one call."}),`
`,(0,n.jsx)(r.li,{children:"Get the results once Claude finishes."}),`
`,(0,n.jsx)(r.li,{children:"Check which requests succeeded or failed, and send the failed ones again."}),`
`]}),`
`,(0,n.jsx)(r.h2,{id:"choose-between-a-batch-and-standard-requests",children:"Choose between a batch and standard requests"}),`
`,(0,n.jsx)(r.p,{children:"Send a Message Batch when your app can wait for Claude's replies. Most batches finish within an hour, but a batch can take up to 24 hours. If a person is waiting for a reply, such as a customer in a chat window, send a standard request instead."}),`
`,(0,n.jsx)(r.p,{children:"The Message Batches API works on the Claude API, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). It isn't available on Amazon Bedrock, Microsoft Foundry, or Claude Models on Google Cloud (Google managed). Amazon Bedrock and Google Cloud each have their own way to send requests as a batch."}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["If your organization has a ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#feature-eligibility",children:"zero data retention agreement"})," with Anthropic, that agreement doesn't cover the Message Batches API, because Anthropic stores the requests and results in each batch."]})}),`
`,(0,n.jsx)(s,{question:"Which of these should your app send as a Message Batch?",options:[{label:"A reply to a customer in a chat window",feedback:"The customer is waiting, so send a standard request."},{label:"Summaries of 5,000 product reviews for a weekly report",correct:!0,feedback:"Right: the report can wait, so each request costs less in a batch."},{label:"An answer to a question a user just typed",feedback:"The user is waiting for the answer, so send a standard request."},{label:"A reply shown word by word as Claude writes it",feedback:"Batches don't support streaming."}]}),`
`,(0,n.jsx)(r.h2,{id:"send-all-the-requests-in-one-call",children:"Send all the requests in one call"}),`
`,(0,n.jsx)(r.p,{children:"In this example, your app summarizes 400 support tickets, so the batch contains one request for each ticket. Each request in a batch must include two parts:"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:"custom_id"}),":"]})," an ID you choose for the request. Each result comes back with this ID, so you can tell which ticket a summary belongs to."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:"params"}),":"]})," the request itself, with the same fields you pass to ",(0,n.jsx)(r.code,{children:"client.messages.create()"}),", such as ",(0,n.jsx)(r.code,{children:"model"}),", ",(0,n.jsx)(r.code,{children:"max_tokens"})," and ",(0,n.jsx)(r.code,{children:"messages"}),"."]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["Any ID works, as long as it's unique within the batch, 1 to 64 characters long, and made only of letters, numbers, hyphens and underscores. The ticket's own ID, such as ",(0,n.jsx)(r.code,{children:"tkt-20931"}),", is the easiest choice, because each result then points straight to its ticket."]}),`
`,(0,n.jsxs)(r.p,{children:["The code below makes one request for each ticket, then sends them all with one call to ",(0,n.jsx)(r.code,{children:"client.messages.batches.create()"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import anthropic
from anthropic.types.message_create_params import (
    MessageCreateParamsNonStreaming,
)
from anthropic.types.messages.batch_create_params import Request

client = anthropic.Anthropic()

# tickets maps each ticket ID to its text
requests = []
for ticket_id, text in tickets.items():
    prompt = f"Summarize this support ticket in one sentence:\\n\\n{text}"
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
`})}),`
`,(0,n.jsx)(r.h2,{id:"get-the-results-once-claude-finishes",children:"Get the results once Claude finishes"}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:"batches.create()"})," returns right away, before Claude has answered any requests. Claude answers them later. The batch's ",(0,n.jsx)(r.code,{children:"processing_status"})," starts as ",(0,n.jsx)(r.code,{children:"in_progress"})," and changes to ",(0,n.jsx)(r.code,{children:"ended"})," when every request has finished. To check the status, call ",(0,n.jsx)(r.code,{children:"client.messages.batches.retrieve()"})," with the batch's ID. The code below checks once a minute, then fetches the results with ",(0,n.jsx)(r.code,{children:"client.messages.batches.results()"})," once the status is ",(0,n.jsx)(r.code,{children:"ended"}),":"]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:"language-python",children:`import time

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
`})}),`
`,(0,n.jsxs)(r.p,{children:["The code stores each result under its ",(0,n.jsx)(r.code,{children:"custom_id"}),", so you can look up any ticket's result by the ticket's ID. Results stay available for 29 days after you create the batch."]}),`
`,(0,n.jsx)(o,{src:"./results-in-any-order.png",alt:"Lines join five requests to five results by ticket ID. The results are in a different order, and the first request's result is fourth.",children:(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"Example ticket IDs, with results in a made-up order."})})}),`
`,(0,n.jsx)(i,{type:"note",children:(0,n.jsxs)(r.p,{children:["To ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/batch-processing#canceling-a-message-batch",children:"cancel a batch"})," that's still in progress, call ",(0,n.jsx)(r.code,{children:"client.messages.batches.cancel()"})," with the batch's ID."]})}),`
`,(0,n.jsx)(r.h2,{id:"check-which-requests-succeeded-or-failed",children:"Check which requests succeeded or failed"}),`
`,(0,n.jsxs)(r.p,{children:["The batch returns one result for every request, including requests that failed. Each result's ",(0,n.jsx)(r.code,{children:"type"})," says what happened:"]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsxs)(r.th,{children:["The result's ",(0,n.jsx)(r.code,{children:"type"})]}),(0,n.jsx)(r.th,{children:"What happened"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"succeeded"})}),(0,n.jsx)(r.td,{children:"Claude replied"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"errored"})}),(0,n.jsx)(r.td,{children:"The request hit an error"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"expired"})}),(0,n.jsx)(r.td,{children:"The 24 hours ran out before Claude got the request"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"canceled"})}),(0,n.jsx)(r.td,{children:"You canceled the batch before Claude got the request"})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:["You don't pay for ",(0,n.jsx)(r.code,{children:"errored"}),", ",(0,n.jsx)(r.code,{children:"expired"}),", or ",(0,n.jsx)(r.code,{children:"canceled"})," requests. Two kinds of result need a closer look:"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"A refusal."})," Claude Opus 5.5 has ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback",children:"safety classifiers"})," that can decline a request in some areas, such as cybersecurity and biology. A declined request still comes back as ",(0,n.jsx)(r.code,{children:"succeeded"}),", so check that its ",(0,n.jsx)(r.code,{children:"stop_reason"})," isn't ",(0,n.jsx)(r.code,{children:'"refusal"'})," before you use the reply."]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"An error."})," Each ",(0,n.jsx)(r.code,{children:"errored"})," result includes an error type.",`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["If the error type is ",(0,n.jsx)(r.code,{children:"invalid_request_error"}),", read the error message in the result. Usually, something in the request's format or content isn't valid, such as a missing ",(0,n.jsx)(r.code,{children:"max_tokens"})," or a field that batches don't support, like ",(0,n.jsx)(r.code,{children:"stream"}),". But the error message might instead say that your account reached a spend limit that you set. Fix the problem before you send the request again."]}),`
`,(0,n.jsxs)(r.li,{children:["If the error type is ",(0,n.jsx)(r.code,{children:"api_error"})," or ",(0,n.jsx)(r.code,{children:"overloaded_error"}),", the problem was on Anthropic's side, so send the request again unchanged."]}),`
`,(0,n.jsxs)(r.li,{children:["For any other error type, such as ",(0,n.jsx)(r.code,{children:"not_found_error"})," or ",(0,n.jsx)(r.code,{children:"billing_error"}),", ",(0,n.jsx)(r.a,{href:"https://platform.claude.com/docs/en/api/errors",children:"look up what the error means"}),". Then check the request and your account settings before you send the request again."]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"To send failed requests again, put them in a new batch."}),`
`,(0,n.jsx)(s,{question:"Your batch has ended. How do you find out which requests failed?",options:[{label:"Check the type of each result",correct:!0,feedback:"Right: every request returns a result, and its type says whether it succeeded."},{label:"Look for requests with no result",feedback:"The batch returns a result for every request, including the ones that failed."},{label:"Check the batch's processing_status",feedback:"That only says the batch has ended, not how each request went."},{label:"Read Claude's reply in each result",feedback:"A failed request has no reply to read."}]}),`
`,(0,n.jsx)(r.h2,{id:"key-takeaways",children:"Key takeaways"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Send requests as a Message Batch when your app doesn't need the replies right away. Each request in a batch costs less than a standard request."}),`
`,(0,n.jsx)(r.li,{children:"A batch can take up to 24 hours, so check its status and get the results once it has ended."}),`
`,(0,n.jsx)(r.li,{children:"The batch returns one result for every request, so check each result's type to find the requests that failed."}),`
`,(0,n.jsxs)(r.li,{children:["A refusal still comes back as ",(0,n.jsx)(r.code,{children:"succeeded"}),", so check ",(0,n.jsx)(r.code,{children:"stop_reason"})," before you use a reply."]}),`
`,(0,n.jsxs)(r.li,{children:["Fix the cause of an ",(0,n.jsx)(r.code,{children:"invalid_request_error"})," before you send the request again in a new batch."]}),`
`]})]})}function i(t={}){let{wrapper:i}={...e(),...t.components};return i?(0,n.jsx)(i,{...t,children:(0,n.jsx)(r,{...t})}):r(t)}function a(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}i.uses=["Callout","ImageFigure","QuickCheck"];export{i as default};