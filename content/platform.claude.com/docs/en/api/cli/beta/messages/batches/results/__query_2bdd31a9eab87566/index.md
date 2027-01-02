# Retrieve Message Batch results

Streams the results of a Message Batch as a `.jsonl` file.

$ ant beta:messages:batches results

GET/v1/messages/batches/{message\_batch\_id}/results

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/messages/batches/results).

Streams the results of a Message Batch as a `.jsonl` file.

Each line in the file is a JSON object containing the result of a single request in the Message Batch. Results are not guaranteed to be in the same order as requests. Use the `custom_id` field to match results to requests.

Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)

##### Parameters

--message-batch-id: string⁠Path parameter

ID of the Message Batch.



--beta: optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/cli/beta?version=2023-06-01)⁠Header parameter

Optional header to specify the beta version(s) you want to use.

One of the following:

"message-batches-2024-09-24"

"prompt-caching-2024-07-31"

"computer-use-2024-10-22"

"computer-use-2025-01-24"

"pdfs-2024-09-25"

"token-counting-2024-11-01"

"token-efficient-tools-2025-02-19"

"output-128k-2025-02-19"

"files-api-2025-04-14"

"mcp-client-2025-04-04"

"mcp-client-2025-11-20"

"dev-full-thinking-2025-05-14"

"interleaved-thinking-2025-05-14"

"code-execution-2025-05-22"

"extended-cache-ttl-2025-04-11"

"context-1m-2025-08-07"

"context-management-2025-06-27"

"model-context-window-exceeded-2025-08-26"

"skills-2025-10-02"

"fast-mode-2026-02-01"

"output-300k-2026-03-24"

"user-profiles-2026-03-24"

"user-profiles-2026-08-18"

"user-profiles-2026-09-04"

"advisor-tool-2026-03-01"

"managed-agents-2026-04-01"

"cache-diagnosis-2026-04-07"

"dreaming-2026-04-21"

"thinking-token-count-2026-05-13"

"server-side-fallback-2026-06-01"

"server-side-fallback-2026-07-01"

"fallback-credit-2026-06-01"

"fallback-credit-2026-07-01"

"agent-memory-2026-07-22"

"mid-conversation-tool-changes-2026-07-01"

"compact-2026-01-12"

"computer-use-2025-11-24"

"mcp-tunnels-2026-06-22"

"structured-outputs-2025-11-13"

"task-budgets-2026-03-13"

"thinking-display-updates-2026-08-18"

"ce-user-management-2026-07-13"

"mid-conversation-output-config-2026-07-01"

"thinking-binding-controls-2026-08-01"

"mid-conversation-system-clear-at-2026-08-21"

"compact-2026-09-04"

"inline-tools-2026-09-15"

"mcp-client-2026-09-15"

"ce-plugins-2026-09-01"

"spend-limit-reads-2026-09-26"

"telemetry-destinations-2026-08-11"

"webhooks-2026-10-07"



--workspace-id: optional string⁠Header parameter

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



beta\_message\_batch\_individual\_response: object{ custom\_id, result }

This is a single line in the response `.jsonl` file and does not represent the response as a whole.



custom\_id: string

Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.

Must be unique for each request within the Message Batch.



result: [BetaMessageBatchSucceededResult](https://platform.claude.com/docs/en/api/cli/beta/messages/batches?version=2023-06-01) or [BetaMessageBatchErroredResult](https://platform.claude.com/docs/en/api/cli/beta/messages/batches?version=2023-06-01) or [BetaMessageBatchCanceledResult](https://platform.claude.com/docs/en/api/cli/beta/messages/batches?version=2023-06-01) or [BetaMessageBatchExpiredResult](https://platform.claude.com/docs/en/api/cli/beta/messages/batches?version=2023-06-01)

Processing result for this request.

Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration.

One of the following:



beta\_message\_batch\_succeeded\_result: object{ type: "succeeded", message }

type: "succeeded"



message: object{ type: "message", id, container, 10 more }



beta\_message\_batch\_errored\_result: object{ type: "errored", error }

type: "errored"



error: object{ type: "error", error, request\_id }

type: "error"



error: [BetaInvalidRequestError](https://platform.claude.com/docs/en/api/cli/beta?version=2023-06-01) or [BetaAuthenticationError](https://platform.claude.com/docs/en/api/cli/beta?version=2023-06-01) or [BetaBillingError](https://platform.claude.com/docs/en/api/cli/beta?version=2023-06-01) or 6 more

One of the following:

request\_id: string



beta\_message\_batch\_canceled\_result: object{ type: "canceled" }

type: "canceled"



beta\_message\_batch\_expired\_result: object{ type: "expired" }

type: "expired"

Retrieve Message Batch results

CLI

```
ant beta:messages:batches results \
  --api-key my-anthropic-api-key \
  --message-batch-id message_batch_id
```

Retrieve Message Batch results/

Returns

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fmessages%2Fbatches%2Fresults+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
