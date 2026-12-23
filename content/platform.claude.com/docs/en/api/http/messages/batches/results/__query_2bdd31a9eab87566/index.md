# Retrieve Message Batch results

Streams the results of a Message Batch as a `.jsonl` file.

GET/v1/messages/batches/{message\_batch\_id}/results

API versionAPI version: 2023-06-01

StabilityStability: Stable

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/messages/batches/results).

Streams the results of a Message Batch as a `.jsonl` file.

Each line in the file is a JSON object containing the result of a single request in the Message Batch. Results are not guaranteed to be in the same order as requests. Use the `custom_id` field to match results to requests.

Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)

##### Path parameters

message\_batch\_id: string

ID of the Message Batch.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



MessageBatchIndividualResponse object{ custom\_id, result }

This is a single line in the response `.jsonl` file and does not represent the response as a whole.



custom\_id: string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.



result: [MessageBatchResult](https://platform.claude.com/docs/en/api/http/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



MessageBatchSucceededResult object{ type: "succeeded", message }



type: "succeeded"

defaultsucceeded



message: [Message](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01) { type: "message", id, container, 8 more }



MessageBatchErroredResult object{ type: "errored", error }



type: "errored"

defaulterrored



error: [ErrorResponse](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01) { type: "error", error, request\_id }



type: "error"

defaulterror



error: [ErrorObject](https://platform.claude.com/docs/en/api/http/$shared?version=2023-06-01)

One of the following:

request\_id: string or null



MessageBatchCanceledResult object{ type: "canceled" }



type: "canceled"

defaultcanceled



MessageBatchExpiredResult object{ type: "expired" }



type: "expired"

defaultexpired

Retrieve Message Batch results

cURL

```
curl https://api.anthropic.com/v1/messages/batches/$MESSAGE_BATCH_ID/results \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Retrieve Message Batch results/

Returns

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fmessages%2Fbatches%2Fresults+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
