# Beta

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta).

##### Models



AnthropicBeta = string or "message-batches-2024-09-24" or "prompt-caching-2024-07-31" or "computer-use-2024-10-22" or 49 more

One of the following:

string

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

BetaAPIError object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



BetaAuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BetaBillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error

BetaCurrency = "USD"



BetaError = [BetaInvalidRequestError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or [BetaAuthenticationError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or [BetaBillingError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) or 6 more

One of the following:



BetaInvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



BetaAuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BetaBillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



BetaPermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



BetaNotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



BetaRateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited



BetaGatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



BetaAPIError object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



BetaOverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded



BetaErrorResponse object{ type: "error", error, request\_id }



type: "error"

defaulterror



error: [BetaError](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

One of the following:



BetaInvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



BetaAuthenticationError object{ type: "authentication\_error", message }



type: "authentication\_error"

defaultauthentication\_error



message: string

defaultAuthentication error



BetaBillingError object{ type: "billing\_error", message }



type: "billing\_error"

defaultbilling\_error



message: string

defaultBilling error



BetaPermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



BetaNotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



BetaRateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited



BetaGatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



BetaAPIError object{ type: "api\_error", message }



type: "api\_error"

defaultapi\_error



message: string

defaultInternal server error



BetaOverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded

request\_id: string or null



BetaGatewayTimeoutError object{ type: "timeout\_error", message }



type: "timeout\_error"

defaulttimeout\_error



message: string

defaultRequest timeout



BetaInvalidRequestError object{ type: "invalid\_request\_error", message }



type: "invalid\_request\_error"

defaultinvalid\_request\_error



message: string

defaultInvalid request



BetaMonetaryAmount object{ amount, currency }

A monetary amount in a specific currency.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



BetaNotFoundError object{ type: "not\_found\_error", message }



type: "not\_found\_error"

defaultnot\_found\_error



message: string

defaultNot found



BetaOverloadedError object{ type: "overloaded\_error", message }



type: "overloaded\_error"

defaultoverloaded\_error



message: string

defaultOverloaded



BetaPermissionError object{ type: "permission\_error", message }



type: "permission\_error"

defaultpermission\_error



message: string

defaultPermission denied



BetaRateLimitError object{ type: "rate\_limit\_error", message }



type: "rate\_limit\_error"

defaultrate\_limit\_error



message: string

defaultRate limited

#### Beta[Models](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01)

##### [List Models](https://platform.claude.com/docs/en/api/http/beta/models/list?version=2023-06-01)

GET/v1/models

List available models.

##### [Get a Model](https://platform.claude.com/docs/en/api/http/beta/models/retrieve?version=2023-06-01)

GET/v1/models/{model\_id}

Get a specific model.

#### Beta[Messages](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01)

##### [Create a Message](https://platform.claude.com/docs/en/api/http/beta/messages/create?version=2023-06-01)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/http/beta/messages/count_tokens?version=2023-06-01)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

#### BetaMessages[Batches](https://platform.claude.com/docs/en/api/http/beta/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/create?version=2023-06-01)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/retrieve?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/http/beta/messages/batches/list?version=2023-06-01)

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/cancel?version=2023-06-01)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/http/beta/messages/batches/delete?version=2023-06-01)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/http/beta/messages/batches/results?version=2023-06-01)

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

#### Beta[Agents](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

##### [Create Agent](https://platform.claude.com/docs/en/api/http/beta/agents/create?version=2023-06-01)

POST/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Agents](https://platform.claude.com/docs/en/api/http/beta/agents/list?version=2023-06-01)

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Agent](https://platform.claude.com/docs/en/api/http/beta/agents/retrieve?version=2023-06-01)

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Agent](https://platform.claude.com/docs/en/api/http/beta/agents/update?version=2023-06-01)

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Agent](https://platform.claude.com/docs/en/api/http/beta/agents/archive?version=2023-06-01)

POST/v1/agents/{agent\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaAgents[Versions](https://platform.claude.com/docs/en/api/http/beta/agents/versions?version=2023-06-01)

##### [List Agent Versions](https://platform.claude.com/docs/en/api/http/beta/agents/versions/list?version=2023-06-01)

GET/v1/agents/{agent\_id}/versions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Beta[Environments](https://platform.claude.com/docs/en/api/http/beta/environments?version=2023-06-01)

##### [Create Environment](https://platform.claude.com/docs/en/api/http/beta/environments/create?version=2023-06-01)

POST/v1/environments

Create a new environment with the specified configuration.

##### [List Environments](https://platform.claude.com/docs/en/api/http/beta/environments/list?version=2023-06-01)

GET/v1/environments

List environments with pagination support.

##### [Get Environment](https://platform.claude.com/docs/en/api/http/beta/environments/retrieve?version=2023-06-01)

GET/v1/environments/{environment\_id}

Retrieve a specific environment by ID.

##### [Update Environment](https://platform.claude.com/docs/en/api/http/beta/environments/update?version=2023-06-01)

POST/v1/environments/{environment\_id}

Update an existing environment's configuration.

##### [Delete Environment](https://platform.claude.com/docs/en/api/http/beta/environments/delete?version=2023-06-01)

DELETE/v1/environments/{environment\_id}

Delete an environment by ID. Returns a confirmation of the deletion.

##### [Archive Environment](https://platform.claude.com/docs/en/api/http/beta/environments/archive?version=2023-06-01)

POST/v1/environments/{environment\_id}/archive

Archive an environment by ID. Archived environments cannot be used to create new sessions.

#### BetaEnvironments[Work](https://platform.claude.com/docs/en/api/http/beta/environments/work?version=2023-06-01)

##### [Get Work Item](https://platform.claude.com/docs/en/api/http/beta/environments/work/retrieve?version=2023-06-01)

GET/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Poll for Work](https://platform.claude.com/docs/en/api/http/beta/environments/work/poll?version=2023-06-01)

GET/v1/environments/{environment\_id}/work/poll

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Acknowledge Work](https://platform.claude.com/docs/en/api/http/beta/environments/work/ack?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}/ack

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Record Heartbeat](https://platform.claude.com/docs/en/api/http/beta/environments/work/heartbeat?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}/heartbeat

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Stop Work](https://platform.claude.com/docs/en/api/http/beta/environments/work/stop?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}/stop

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [List Work Items](https://platform.claude.com/docs/en/api/http/beta/environments/work/list?version=2023-06-01)

GET/v1/environments/{environment\_id}/work

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Update Work Item](https://platform.claude.com/docs/en/api/http/beta/environments/work/update?version=2023-06-01)

POST/v1/environments/{environment\_id}/work/{work\_id}

Note: these endpoints are called automatically by the pre-built environment worker provided in the SDKs and CLI, for orchestrating sessions with self-hosted sandbox environments. They are included here as a reference; you do not need to invoke them directly.

##### [Get Queue Statistics](https://platform.claude.com/docs/en/api/http/beta/environments/work/stats?version=2023-06-01)

GET/v1/environments/{environment\_id}/work/stats

Get statistics about the work queue for an environment.

#### Beta[Sessions](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

##### [Create Session](https://platform.claude.com/docs/en/api/http/beta/sessions/create?version=2023-06-01)

POST/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Sessions](https://platform.claude.com/docs/en/api/http/beta/sessions/list?version=2023-06-01)

GET/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session](https://platform.claude.com/docs/en/api/http/beta/sessions/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session](https://platform.claude.com/docs/en/api/http/beta/sessions/update?version=2023-06-01)

POST/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session](https://platform.claude.com/docs/en/api/http/beta/sessions/delete?version=2023-06-01)

DELETE/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session](https://platform.claude.com/docs/en/api/http/beta/sessions/archive?version=2023-06-01)

POST/v1/sessions/{session\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaSessions[Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

##### [List Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Send Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events/send?version=2023-06-01)

POST/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events/stream?version=2023-06-01)

GET/v1/sessions/{session\_id}/events/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaSessions[Resources](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01)

##### [Add Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/add?version=2023-06-01)

POST/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Session Resources](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/update?version=2023-06-01)

POST/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/delete?version=2023-06-01)

DELETE/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaSessions[Threads](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01)

##### [List Session Threads](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Thread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session Thread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/archive?version=2023-06-01)

POST/v1/sessions/{session\_id}/threads/{thread\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaSessionsThreads[Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events?version=2023-06-01)

##### [List Session Thread Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Session Thread Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/stream?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Beta[Deployments](https://platform.claude.com/docs/en/api/http/beta/deployments?version=2023-06-01)

##### [Create Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/create?version=2023-06-01)

POST/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Deployments](https://platform.claude.com/docs/en/api/http/beta/deployments/list?version=2023-06-01)

GET/v1/deployments

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/retrieve?version=2023-06-01)

GET/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/update?version=2023-06-01)

POST/v1/deployments/{deployment\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/archive?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Run Deployment Now](https://platform.claude.com/docs/en/api/http/beta/deployments/run?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/run

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Pause Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/pause?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/pause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Unpause Deployment](https://platform.claude.com/docs/en/api/http/beta/deployments/unpause?version=2023-06-01)

POST/v1/deployments/{deployment\_id}/unpause

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Beta[Deployment Runs](https://platform.claude.com/docs/en/api/http/beta/deployment_runs?version=2023-06-01)

##### [List Deployment Runs](https://platform.claude.com/docs/en/api/http/beta/deployment_runs/list?version=2023-06-01)

GET/v1/deployment\_runs

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Deployment Run](https://platform.claude.com/docs/en/api/http/beta/deployment_runs/retrieve?version=2023-06-01)

GET/v1/deployment\_runs/{deployment\_run\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Beta[Vaults](https://platform.claude.com/docs/en/api/http/beta/vaults?version=2023-06-01)

##### [Create a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/create?version=2023-06-01)

POST/v1/vaults

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Vaults](https://platform.claude.com/docs/en/api/http/beta/vaults/list?version=2023-06-01)

GET/v1/vaults

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/retrieve?version=2023-06-01)

GET/v1/vaults/{vault\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/update?version=2023-06-01)

POST/v1/vaults/{vault\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/delete?version=2023-06-01)

DELETE/v1/vaults/{vault\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/archive?version=2023-06-01)

POST/v1/vaults/{vault\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaVaults[Credentials](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

##### [Create a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/create?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Credentials](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/list?version=2023-06-01)

GET/v1/vaults/{vault\_id}/credentials

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/retrieve?version=2023-06-01)

GET/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/update?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/delete?version=2023-06-01)

DELETE/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/archive?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Validate an MCP OAuth Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/mcp_oauth_validate?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}/mcp\_oauth\_validate

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Beta[Memory Stores](https://platform.claude.com/docs/en/api/http/beta/memory_stores?version=2023-06-01)

##### [Create a Memory Store](https://platform.claude.com/docs/en/api/http/beta/memory_stores/create?version=2023-06-01)

POST/v1/memory\_stores

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Memory Stores](https://platform.claude.com/docs/en/api/http/beta/memory_stores/list?version=2023-06-01)

GET/v1/memory\_stores

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory Store](https://platform.claude.com/docs/en/api/http/beta/memory_stores/retrieve?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Memory Store](https://platform.claude.com/docs/en/api/http/beta/memory_stores/update?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Memory Store](https://platform.claude.com/docs/en/api/http/beta/memory_stores/delete?version=2023-06-01)

DELETE/v1/memory\_stores/{memory\_store\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive a Memory Store](https://platform.claude.com/docs/en/api/http/beta/memory_stores/archive?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}/archive

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaMemory Stores[Memories](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories?version=2023-06-01)

##### [Create a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/create?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}/memories

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Memories](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/list?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}/memories

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/retrieve?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/update?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Memory](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memories/delete?version=2023-06-01)

DELETE/v1/memory\_stores/{memory\_store\_id}/memories/{memory\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### BetaMemory Stores[Memory Versions](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memory_versions?version=2023-06-01)

##### [List Memory Versions](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memory_versions/list?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Memory Version](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memory_versions/retrieve?version=2023-06-01)

GET/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Redact a Memory Version](https://platform.claude.com/docs/en/api/http/beta/memory_stores/memory_versions/redact?version=2023-06-01)

POST/v1/memory\_stores/{memory\_store\_id}/memory\_versions/{memory\_version\_id}/redact

Requires `anthropic-beta: agent-memory-2026-07-22` or `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Beta[Files](https://platform.claude.com/docs/en/api/http/beta/files?version=2023-06-01)

##### [Upload File](https://platform.claude.com/docs/en/api/http/beta/files/upload?version=2023-06-01)

POST/v1/files

##### [List Files](https://platform.claude.com/docs/en/api/http/beta/files/list?version=2023-06-01)

GET/v1/files

##### [Download File](https://platform.claude.com/docs/en/api/http/beta/files/download?version=2023-06-01)

GET/v1/files/{file\_id}/content

##### [Get File Metadata](https://platform.claude.com/docs/en/api/http/beta/files/retrieve_metadata?version=2023-06-01)

GET/v1/files/{file\_id}

##### [Delete File](https://platform.claude.com/docs/en/api/http/beta/files/delete?version=2023-06-01)

DELETE/v1/files/{file\_id}

#### Beta[Skills](https://platform.claude.com/docs/en/api/http/beta/skills?version=2023-06-01)

##### [Create Skill](https://platform.claude.com/docs/en/api/http/beta/skills/create?version=2023-06-01)

POST/v1/skills

##### [List Skills](https://platform.claude.com/docs/en/api/http/beta/skills/list?version=2023-06-01)

GET/v1/skills

##### [Get Skill](https://platform.claude.com/docs/en/api/http/beta/skills/retrieve?version=2023-06-01)

GET/v1/skills/{skill\_id}

##### [Delete Skill](https://platform.claude.com/docs/en/api/http/beta/skills/delete?version=2023-06-01)

DELETE/v1/skills/{skill\_id}

#### BetaSkills[Versions](https://platform.claude.com/docs/en/api/http/beta/skills/versions?version=2023-06-01)

##### [Create Skill Version](https://platform.claude.com/docs/en/api/http/beta/skills/versions/create?version=2023-06-01)

POST/v1/skills/{skill\_id}/versions

##### [List Skill Versions](https://platform.claude.com/docs/en/api/http/beta/skills/versions/list?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions

##### [Download Skill Version Content](https://platform.claude.com/docs/en/api/http/beta/skills/versions/download?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions/{version}/content

Download a skill version's content as a zip archive.

##### [Get Skill Version](https://platform.claude.com/docs/en/api/http/beta/skills/versions/retrieve?version=2023-06-01)

GET/v1/skills/{skill\_id}/versions/{version}

##### [Delete Skill Version](https://platform.claude.com/docs/en/api/http/beta/skills/versions/delete?version=2023-06-01)

DELETE/v1/skills/{skill\_id}/versions/{version}

#### Beta[User Profiles](https://platform.claude.com/docs/en/api/http/beta/user_profiles?version=2023-06-01)

##### [Create User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/create?version=2023-06-01)

POST/v1/user\_profiles

##### [List User Profiles](https://platform.claude.com/docs/en/api/http/beta/user_profiles/list?version=2023-06-01)

GET/v1/user\_profiles

##### [Get User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/retrieve?version=2023-06-01)

GET/v1/user\_profiles/{user\_profile\_id}

##### [Update User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/update?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}

##### [Delete User Profile](https://platform.claude.com/docs/en/api/http/beta/user_profiles/delete?version=2023-06-01)

DELETE/v1/user\_profiles/{user\_profile\_id}

##### [Create Enrollment URL](https://platform.claude.com/docs/en/api/http/beta/user_profiles/create_enrollment_url?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/enrollment\_url

#### BetaUser Profiles[Action URLs](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls?version=2023-06-01)

##### [Create Action URL](https://platform.claude.com/docs/en/api/http/beta/user_profiles/action_urls/create?version=2023-06-01)

POST/v1/user\_profiles/{user\_profile\_id}/action\_urls

#### Beta[Dreams](https://platform.claude.com/docs/en/api/http/beta/dreams?version=2023-06-01)

##### [Create a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/create?version=2023-06-01)

POST/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Start an asynchronous job that uses past sessions to produce a reorganized version of a memory store and get back the dream to poll for the result.

##### [List Dreams](https://platform.claude.com/docs/en/api/http/beta/dreams/list?version=2023-06-01)

GET/v1/dreams

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the dreams in the workspace, newest first.

##### [Get a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/retrieve?version=2023-06-01)

GET/v1/dreams/{dream\_id}

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Get a dream by ID to check its status, output memory store, and token usage.

##### [Cancel a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/cancel?version=2023-06-01)

POST/v1/dreams/{dream\_id}/cancel

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Stop a `pending` or `running` dream.

##### [Archive a Dream](https://platform.claude.com/docs/en/api/http/beta/dreams/archive?version=2023-06-01)

POST/v1/dreams/{dream\_id}/archive

Requires `anthropic-beta: dreaming-2026-04-21`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Hide a `completed`, `failed`, or `canceled` dream from the default list of dreams.

#### Beta[Tunnels](https://platform.claude.com/docs/en/api/http/beta/tunnels?version=2023-06-01)

##### [Create Tunnel](https://platform.claude.com/docs/en/api/http/beta/tunnels/create?version=2023-06-01)

POST/v1/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel](https://platform.claude.com/docs/en/api/http/beta/tunnels/retrieve?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnels](https://platform.claude.com/docs/en/api/http/beta/tunnels/list?version=2023-06-01)

GET/v1/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel](https://platform.claude.com/docs/en/api/http/beta/tunnels/archive?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Reveal Tunnel Token](https://platform.claude.com/docs/en/api/http/beta/tunnels/reveal_token?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/reveal\_token

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Rotate Tunnel Token](https://platform.claude.com/docs/en/api/http/beta/tunnels/rotate_token?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/rotate\_token

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

#### BetaTunnels[Certificates](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates?version=2023-06-01)

##### [Create Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/create?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/retrieve?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnel Certificates](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/list?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/archive?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

#### Beta[Organization](https://platform.claude.com/docs/en/api/http/beta/organization?version=2023-06-01)

##### [Get Current Organization](https://platform.claude.com/docs/en/api/http/beta/organization/retrieve?version=2023-06-01)

GET/v1/organizations/me

Retrieve information about the organization associated with the authenticated API key.

#### BetaOrganization[API Keys](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys?version=2023-06-01)

##### [List API Keys](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys/list?version=2023-06-01)

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys/retrieve?version=2023-06-01)

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/http/beta/organization/api_keys/update?version=2023-06-01)

POST/v1/organizations/api\_keys/{api\_key\_id}

#### BetaOrganization[External Keys](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys?version=2023-06-01)

##### [Create External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/create?version=2023-06-01)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/list?version=2023-06-01)

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/retrieve?version=2023-06-01)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/update?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/delete?version=2023-06-01)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/http/beta/organization/external_keys/validate?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

#### BetaOrganizationFederation[Issuers](https://platform.claude.com/docs/en/api/http/beta/organization/federation/issuers?version=2023-06-01)

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/http/beta/organization/federation/issuers/create?version=2023-06-01)

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/http/beta/organization/federation/issuers/list?version=2023-06-01)

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/http/beta/organization/federation/issuers/retrieve?version=2023-06-01)

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/http/beta/organization/federation/issuers/update?version=2023-06-01)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/http/beta/organization/federation/issuers/archive?version=2023-06-01)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### BetaOrganizationFederation[Rules](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules?version=2023-06-01)

##### [Create Federation Rule](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/create?version=2023-06-01)

POST/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rules](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/list?version=2023-06-01)

GET/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Rule](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/retrieve?version=2023-06-01)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Rule](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/update?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Rule](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/archive?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### BetaOrganizationFederationRules[Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces?version=2023-06-01)

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces/add?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces/list?version=2023-06-01)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces/remove?version=2023-06-01)

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### BetaOrganization[Invites](https://platform.claude.com/docs/en/api/http/beta/organization/invites?version=2023-06-01)

##### [Create Invite](https://platform.claude.com/docs/en/api/http/beta/organization/invites/create?version=2023-06-01)

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/http/beta/organization/invites/list?version=2023-06-01)

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/http/beta/organization/invites/retrieve?version=2023-06-01)

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/http/beta/organization/invites/delete?version=2023-06-01)

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

#### BetaOrganization[Service Accounts](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts?version=2023-06-01)

##### [Create Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/create?version=2023-06-01)

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/list?version=2023-06-01)

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/retrieve?version=2023-06-01)

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/update?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/archive?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### BetaOrganizationService Accounts[Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces/add?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces/list?version=2023-06-01)

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces/remove?version=2023-06-01)

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### BetaOrganization[Users](https://platform.claude.com/docs/en/api/http/beta/organization/users?version=2023-06-01)

##### [List Users](https://platform.claude.com/docs/en/api/http/beta/organization/users/list?version=2023-06-01)

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/http/beta/organization/users/retrieve?version=2023-06-01)

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/http/beta/organization/users/update?version=2023-06-01)

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/http/beta/organization/users/remove?version=2023-06-01)

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

#### BetaOrganization[Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces?version=2023-06-01)

##### [List Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/list?version=2023-06-01)

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/create?version=2023-06-01)

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/retrieve?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/update?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/archive?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/archive

#### BetaOrganizationWorkspaces[Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits/list?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits/update?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### BetaOrganizationWorkspaces[Members](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/members/list?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/members/add?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/members/retrieve?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/members/update?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/members/remove?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### BetaOrganizationWorkspaces[Service Accounts](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/service_accounts/list?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/service_accounts/add?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/service_accounts/update?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/service_accounts/remove?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### BetaOrganization[Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits?version=2023-06-01)

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits/list?version=2023-06-01)

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

#### BetaOrganization[Compliance Settings](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings?version=2023-06-01)

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings/retrieve?version=2023-06-01)

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/http/beta/organization/compliance_settings/update?version=2023-06-01)

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

#### BetaOrganization[Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/usage_report?version=2023-06-01)

##### [Get Messages Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/usage_report/retrieve_messages?version=2023-06-01)

GET/v1/organizations/usage\_report/messages

##### [Get Claude Code Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/usage_report/retrieve_claude_code?version=2023-06-01)

GET/v1/organizations/usage\_report/claude\_code

Retrieve daily aggregated usage metrics for Claude Code users.
Enables organizations to analyze developer productivity and build custom dashboards.

#### BetaOrganization[Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/cost_report?version=2023-06-01)

##### [Get Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/cost_report/retrieve?version=2023-06-01)

GET/v1/organizations/cost\_report

#### BetaOrganization[MCP Tunnels](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels?version=2023-06-01)

##### [List Tunnels](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/list?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Get Tunnel](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/retrieve?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels/{tunnel\_id}

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Archive Tunnel](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/archive?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Reveal Tunnel Token](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/reveal_token?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/reveal\_token

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Rotate Tunnel Token](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/rotate_token?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/rotate\_token

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

#### BetaOrganizationMCP Tunnels[Tunnel Certificates](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates?version=2023-06-01)

##### [Create Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/create?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [List Tunnel Certificates](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/list?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Get Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/retrieve?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels/{tunnel\_id}/certificates/{certificate\_id}

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Archive Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/archive?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/certificates/{certificate\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

#### BetaOrganizationAnalytics[Summaries](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/summaries?version=2023-06-01)

##### [Get Activity Summaries](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/summaries/list?version=2023-06-01)

GET/v1/organizations/analytics/summaries

Get organization-wide activity summaries for a date range.

#### BetaOrganizationAnalytics[Users](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/users?version=2023-06-01)

##### [List User Activity](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/users/list?version=2023-06-01)

GET/v1/organizations/analytics/users

Get per-user activity for a given day, with cursor-based pagination.

#### BetaOrganizationAnalyticsAppsChat[Projects](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/apps/chat/projects?version=2023-06-01)

##### [Get Chat Project Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/apps/chat/projects/list?version=2023-06-01)

GET/v1/organizations/analytics/apps/chat/projects

Get per-project activity for a given day, with cursor-based pagination.

#### BetaOrganizationAnalytics[Connectors](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/connectors?version=2023-06-01)

##### [Get Connector Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/connectors/list?version=2023-06-01)

GET/v1/organizations/analytics/connectors

Get per-connector usage for a given day, with cursor-based pagination.

#### BetaOrganizationAnalytics[Plugins](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/plugins?version=2023-06-01)

##### [Get Plugin Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/plugins/list?version=2023-06-01)

GET/v1/organizations/analytics/plugins

Get per-plugin install + invocation usage for a given day, with pagination.

#### BetaOrganizationAnalytics[Skills](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/skills?version=2023-06-01)

##### [Get Skill Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/skills/list?version=2023-06-01)

GET/v1/organizations/analytics/skills

Get per-skill usage for a given day, with cursor-based pagination.

#### BetaOrganizationAnalytics[Artifacts](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/artifacts?version=2023-06-01)

##### [Get Artifact Activity](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/artifacts/list?version=2023-06-01)

GET/v1/organizations/analytics/artifacts

Get artifact-creation activity for a given day, broken out by MIME type.

#### BetaOrganizationAnalytics[Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/usage_report?version=2023-06-01)

##### [Get Token Usage Over Time](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/usage_report/list?version=2023-06-01)

GET/v1/organizations/analytics/usage\_report

Get token usage over time across a date range.

#### BetaOrganizationAnalytics[User Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_usage_report?version=2023-06-01)

##### [Get Per-User Token Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_usage_report/list?version=2023-06-01)

GET/v1/organizations/analytics/user\_usage\_report

Get per-user token usage across a date range.

#### BetaOrganizationAnalytics[Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/cost_report?version=2023-06-01)

##### [Get Cost Over Time](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/cost_report/list?version=2023-06-01)

GET/v1/organizations/analytics/cost\_report

Get cost in USD over time across a date range.

#### BetaOrganizationAnalytics[User Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_cost_report?version=2023-06-01)

##### [Get Per-User Cost](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_cost_report/list?version=2023-06-01)

GET/v1/organizations/analytics/user\_cost\_report

Get per-user cost in USD across a date range.

#### BetaOrganization[Spend Limits](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

##### [Set Spend Limit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/set?version=2023-06-01)

POST/v1/organizations/spend\_limits

Set a spend limit.

##### [Get Spend Limit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/retrieve?version=2023-06-01)

GET/v1/organizations/spend\_limits/{spend\_limit\_id}

Retrieve a spend limit by ID.

##### [Delete Spend Limit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/delete?version=2023-06-01)

DELETE/v1/organizations/spend\_limits/{spend\_limit\_id}

Delete a spend limit.

##### [List Spend Limits](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/list?version=2023-06-01)

GET/v1/organizations/spend\_limits

Requires `anthropic-beta: spend-limit-reads-2026-09-26`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's spend limits.

#### BetaOrganizationSpend Limits[Effective](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/effective?version=2023-06-01)

##### [List Effective Spend Limits](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/effective/list?version=2023-06-01)

GET/v1/organizations/spend\_limits/effective

List each member's effective spend limit and period-to-date spend.

#### BetaOrganizationSpend Limits[Increase Requests](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01)

##### [List Spend Limit Increase Requests](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/list?version=2023-06-01)

GET/v1/organizations/spend\_limit\_increase\_requests

List spend limit increase requests, most recent first.

##### [Get Spend Limit Increase Request](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/retrieve?version=2023-06-01)

GET/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}

Retrieve a spend limit increase request.

##### [Approve Spend Limit Increase Request](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/approve?version=2023-06-01)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/approve

Approve a pending spend limit increase request.

##### [Deny Spend Limit Increase Request](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/deny?version=2023-06-01)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/deny

Deny a pending spend limit increase request.

#### BetaOrganization[RBAC Groups](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups?version=2023-06-01)

##### [Create RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/create?version=2023-06-01)

POST/v1/organizations/rbac\_groups

Create an RBAC Group in the Claude Enterprise tenant. Groups created via the API have source type `"direct"`.

##### [List RBAC Groups](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/list?version=2023-06-01)

GET/v1/organizations/rbac\_groups

List RBAC Groups in the Claude Enterprise tenant.

##### [Get RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/retrieve?version=2023-06-01)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}

Retrieve an RBAC Group by ID.

##### [Update RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/update?version=2023-06-01)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}

Update an RBAC Group's name. Groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Delete RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/delete?version=2023-06-01)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while an organization in the tenant uses SCIM provisioning.

#### BetaOrganizationRBAC Groups[Members](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members?version=2023-06-01)

##### [List RBAC Group Members](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/list?version=2023-06-01)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

List members of an RBAC Group.

##### [Add RBAC Group Member](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/add?version=2023-06-01)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Remove RBAC Group Member](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/remove?version=2023-06-01)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}/members/{user\_id}

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

#### BetaOrganization[RBAC Roles](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles?version=2023-06-01)

##### [List RBAC Roles](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/list?version=2023-06-01)

GET/v1/organizations/rbac\_roles

List RBAC Roles in the organization.

##### [Get RBAC Role](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/retrieve?version=2023-06-01)

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}

Retrieve an RBAC Role by ID.

#### BetaOrganizationRBAC Roles[Permissions](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions?version=2023-06-01)

##### [List RBAC Role Permissions](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/permissions/list?version=2023-06-01)

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}/permissions

List the permissions an RBAC Role grants.

#### BetaOrganization[Plugins](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01)

##### [Create Plugin](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/create?version=2023-06-01)

POST/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization-owned Plugin and its first version by uploading the
version's files.

##### [Get Plugin](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/retrieve?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a Plugin by ID.

##### [Update Plugin](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/update?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads are stored but no longer change what is served, and pinning cannot currently
be undone, here or in claude.ai.

##### [List Plugins](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/list?version=2023-06-01)

GET/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the Plugins created under the organization, newest first: those in the
organization's own plugin marketplaces and those in members' personal plugin
marketplaces.

##### [Delete Plugin](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/delete?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Permanently delete a Plugin and every version it holds, exactly as when an
administrator deletes it in claude.ai. The Plugin may belong to the organization or
to a member, including a member who has since left the organization.

#### BetaOrganizationPlugins[Versions](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions?version=2023-06-01)

##### [Create Plugin Version](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/create?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

##### [List Plugin Versions](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/list?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List a Plugin's versions, newest first.

##### [Get Plugin Version](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/retrieve?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

##### [Download Plugin Version Archive](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/download?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}/content

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Download one version's `.zip` archive, exactly as stored. Each download of a
Plugin from a member's personal plugin marketplace is recorded on the Compliance API
activity feed.

#### BetaOrganizationPlugins[Installation Settings](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings?version=2023-06-01)

##### [List Plugin Installation Settings](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings/list?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/installation\_settings

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

##### [Set Plugin Installation Setting](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings/set?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

##### [Remove Plugin Installation Setting](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings/remove?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

#### BetaOrganizationPlugins[Shares](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/shares?version=2023-06-01)

##### [List Plugin Shares](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/shares/list?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/shares

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

#### BetaOrganization[Plugin Marketplaces](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces?version=2023-06-01)

##### [List Plugin Marketplaces](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/list?version=2023-06-01)

GET/v1/organizations/plugin\_marketplaces

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the plugin marketplaces Plugins live in, newest first: the organization's own
and its members' personal ones.

##### [Get Plugin Marketplace](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/retrieve?version=2023-06-01)

GET/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a plugin marketplace by ID.

##### [Update Plugin Marketplace](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/update?version=2023-06-01)

POST/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set the default installation setting of one of the organization's own plugin
marketplaces. Every Plugin in it without a setting of its own gets this default as
its organization-wide setting, including Plugins added later.

##### [Validate Plugin Marketplace Repository](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/validate_repository?version=2023-06-01)

POST/v1/organizations/plugin\_marketplaces/validate\_repository

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace held in a public GitHub repository would
synchronize into claude.ai, without connecting or storing it.

##### [Validate Plugin Marketplace Archive](https://platform.claude.com/docs/en/api/http/beta/organization/plugin_marketplaces/validate_archive?version=2023-06-01)

POST/v1/organizations/plugin\_marketplaces/validate\_archive

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace, uploaded as a `.zip` of the marketplace
directory, would synchronize into claude.ai, without connecting or storing it.

#### BetaOrganization[Telemetry Destinations](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

##### [Create a Telemetry Destination](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/create?version=2023-06-01)

POST/v1/organizations/telemetry\_destinations

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Register an OpenTelemetry destination for the organization.

##### [List Telemetry Destinations](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/list?version=2023-06-01)

GET/v1/organizations/telemetry\_destinations

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's destinations, newest first, optionally only those that cover given workspaces.

##### [Retrieve a Telemetry Destination](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/retrieve?version=2023-06-01)

GET/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Read a destination's configuration, state, and most recent delivery results.

##### [Update a Telemetry Destination](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/update?version=2023-06-01)

POST/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Change a telemetry destination's settings, its state, or which workspaces it covers.

##### [Delete a Telemetry Destination](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/delete?version=2023-06-01)

DELETE/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Delete a destination and its workspace list.

##### [Test a Telemetry Destination](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/test?version=2023-06-01)

POST/v1/organizations/telemetry\_destinations/{destination\_id}/test

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Send one test span, named `anthropic.test`, to the destination with its registered headers, once and without retries, and report the destination's answer. The response is 200 whether or not the destination answered with a 2xx status: its `result` has the type `success`, or the type `failure` and the reason in `error`. The destination's configuration, `state` and `delivery_health` do not change. A disabled destination can be tested too. Wait 10 seconds between tests of one destination; a request that comes sooner may be answered with status 429.

#### BetaOrganizationTelemetry Destinations[Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces?version=2023-06-01)

##### [List Telemetry Destination Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces/list?version=2023-06-01)

GET/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the workspaces on a destination's workspace list, newest entry first.

##### [Add a Telemetry Destination Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces/add?version=2023-06-01)

POST/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces/{workspace\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add one workspace to a destination's workspace list.

##### [Remove a Telemetry Destination Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/workspaces/remove?version=2023-06-01)

DELETE/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces/{workspace\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove one workspace from a destination's workspace list.

#### BetaOrganization[Webhooks](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks?version=2023-06-01)

##### [Create Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/create?version=2023-06-01)

POST/v1/organizations/webhooks

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization webhook endpoint.

##### [List Organization Webhook Endpoints](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/list?version=2023-06-01)

GET/v1/organizations/webhooks

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's webhook endpoints.

##### [Get Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/retrieve?version=2023-06-01)

GET/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve an organization webhook endpoint by ID.

##### [Update Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/update?version=2023-06-01)

POST/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Update an organization webhook endpoint. Only the fields you send are changed.

##### [Delete Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/delete?version=2023-06-01)

DELETE/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Delete an organization webhook endpoint.

##### [Regenerate Organization Webhook Endpoint Signing Secret](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/regenerate_signing_secret?version=2023-06-01)

POST/v1/organizations/webhooks/{webhook\_endpoint\_id}/regenerate\_signing\_secret

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Replace an organization webhook endpoint's signing secret. The old secret stops
working immediately. The new secret is returned only in this response.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
