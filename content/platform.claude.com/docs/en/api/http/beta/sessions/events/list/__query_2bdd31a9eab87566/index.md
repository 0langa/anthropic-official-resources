# List Events

GET/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions/events/list).

##### Path parameters

session\_id: string

##### Query parameters



"created\_at[gt]": optional string

Return events created after this time (exclusive). Compared against the event's `processed_at` value.

formatdate-time



"created\_at[gte]": optional string

Return events created at or after this time (inclusive). Compared against the event's `processed_at` value.

formatdate-time



"created\_at[lt]": optional string

Return events created before this time (exclusive). Compared against the event's `processed_at` value.

formatdate-time



"created\_at[lte]": optional string

Return events created at or before this time (inclusive). Compared against the event's `processed_at` value.

formatdate-time



limit: optional number

formatint32



order: optional "asc" or "desc"

Sort direction for results, ordered by the event's `processed_at`. Defaults to `asc` (chronological).

One of the following:

"asc"

"desc"

page: optional string

Opaque pagination cursor from a previous response's `next_page`.



"types[]": optional array of [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Filter by event type. Values match the `type` field on returned events (for example, `user.message` or `agent.tool_use`). Omit to return all event types.

One of the following:

"user.message"

"user.interrupt"

"user.tool\_confirmation"

"user.custom\_tool\_result"

"agent.custom\_tool\_use"

"agent.message"

"agent.thinking"

"agent.mcp\_tool\_use"

"agent.mcp\_tool\_result"

"agent.tool\_use"

"agent.tool\_result"

"agent.thread\_message\_received"

"agent.thread\_message\_sent"

"agent.thread\_context\_compacted"

"session.error"

"session.status\_rescheduled"

"session.status\_running"

"session.status\_idle"

"session.status\_terminated"

"session.thread\_created"

"span.outcome\_evaluation\_start"

"span.outcome\_evaluation\_end"

"span.model\_request\_start"

"span.model\_request\_end"

"span.outcome\_evaluation\_ongoing"

"user.define\_outcome"

"session.thread\_status\_running"

"session.thread\_status\_idle"

"session.thread\_status\_terminated"

"user.tool\_result"

"session.thread\_status\_rescheduled"

"session.updated"

"system.message"

"session.usage"

"workflow\_run.created"

"workflow\_run.status\_running"

"workflow\_run.status\_idle"

"workflow\_run.status\_ended"

"workflow\_run.error"

"workflow\_run.phase\_started"

"workflow\_run.phase\_ended"

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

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

"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



data: optional array of [BetaManagedAgentsSessionEvent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Events for the session, ordered by `processed_at`.

One of the following:



BetaManagedAgentsUserMessageEvent object{ type: "user.message", id, content, processed\_at }

A user message event in the session conversation.

type: "user.message"

id: string

Unique identifier for this event.



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Array of content blocks comprising the user message.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsRedactedBlock object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"



processed\_at: optional string or null

Timestamp when the agent finished processing this message.

formatdate-time



BetaManagedAgentsUserInterruptEvent object{ type: "user.interrupt", id, processed\_at, session\_thread\_id }

An interrupt event that pauses agent execution and returns control to the user.

type: "user.interrupt"

id: string

Unique identifier for this event.



processed\_at: optional string or null

Timestamp when the interrupt was processed.

formatdate-time

session\_thread\_id: optional string or null

If absent, interrupts every non-archived thread in a multiagent session (or the primary alone in a single-agent session). If present, interrupts only the named thread.



BetaManagedAgentsUserToolConfirmationEvent object{ type: "user.tool\_confirmation", id, result, 4 more }

A tool confirmation event that approves or denies a pending tool execution.

type: "user.tool\_confirmation"

id: string

Unique identifier for this event.



result: "allow" or "deny"

The confirmation result: 'allow' or 'deny'.

One of the following:

"allow"

"deny"

tool\_use\_id: string

The id of the `agent.tool_use` or `agent.mcp_tool_use` event this result corresponds to, which can be found in the last `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list?version=2023-06-01) `stop_reason.event_ids` field.



deny\_message: optional string or null

Optional message providing context for a 'deny' decision. Only allowed when result is 'deny'.

maxLength10000



processed\_at: optional string or null

Timestamp when the confirmation was processed.

formatdate-time

session\_thread\_id: optional string or null

Set by the server to the subagent thread this confirmation was routed to. Omitted when it was routed to the primary thread.



BetaManagedAgentsUserCustomToolResultEvent object{ type: "user.custom\_tool\_result", id, custom\_tool\_use\_id, 4 more }

Event sent by the client providing the result of a custom tool execution.

type: "user.custom\_tool\_result"

id: string

Unique identifier for this event.

custom\_tool\_use\_id: string

The id of the `agent.custom_tool_use` event this result corresponds to. It is also listed in the last `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list?version=2023-06-01) `stop_reason.event_ids` field.



content: optional array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSearchResultBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The result content returned by the tool.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsSearchResultBlock object{ type: "search\_result", citations, content, 2 more }

A block containing a web search result.

type: "search\_result"



citations: [BetaManagedAgentsSearchResultCitations](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { enabled }

Citation settings for this search result.

enabled: boolean

Whether citations are enabled for this search result.



content: array of [BetaManagedAgentsSearchResultContent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

Array of text content blocks from the search result.

type: "text"



text: string

The text content.

minLength1



source: string

The URL source of the search result.

minLength1



title: string

The title of the search result.

minLength1

is\_error: optional boolean or null

Whether the tool execution resulted in an error.



processed\_at: optional string or null

Timestamp when this result was processed.

formatdate-time

session\_thread\_id: optional string or null

Set by the server to the subagent thread this result was routed to. Omitted when it was routed to the primary thread.



BetaManagedAgentsAgentCustomToolUseEvent object{ type: "agent.custom\_tool\_use", id, input, 3 more }

Event emitted when the agent calls a custom tool. The session goes idle until the client sends a `user.custom_tool_result` event with the result. The client can send it as soon as this event arrives, without waiting for `session.status_idle`.

type: "agent.custom\_tool\_use"

id: string

Unique identifier for this event.

input: map[unknown]

Input parameters for the tool call.

name: string

Name of the custom tool being called.



processed\_at: string

Timestamp when this tool use was processed.

formatdate-time

session\_thread\_id: optional string or null

When set, this event was cross-posted from a subagent's thread to surface its custom tool use on the primary thread's stream. Empty on the thread's own events. Informational only: the server routes the matching `user.custom_tool_result` by `custom_tool_use_id`, so clients do not send it back.



BetaManagedAgentsAgentMessageEvent object{ type: "agent.message", id, content, processed\_at }

An agent response event in the session conversation.

type: "agent.message"

id: string

Unique identifier for this event.



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Array of text blocks comprising the agent response.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsRedactedBlock object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"



processed\_at: string

Timestamp when this response was generated.

formatdate-time



BetaManagedAgentsAgentThinkingEvent object{ type: "agent.thinking", id, processed\_at }

Indicates the agent is making forward progress via extended thinking. A progress signal, not a content carrier.

type: "agent.thinking"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when this thinking was produced.

formatdate-time



BetaManagedAgentsAgentMCPToolUseEvent object{ type: "agent.mcp\_tool\_use", id, input, 6 more }

Event emitted when the agent invokes a tool provided by an MCP server.

type: "agent.mcp\_tool\_use"

id: string

Unique identifier for this event.

input: map[unknown]

Input parameters for the tool call.

mcp\_server\_name: string

Name of the MCP server providing the tool.

name: string

Name of the MCP tool being used.



processed\_at: string

Timestamp when this event was processed.

formatdate-time



evaluated\_permission: optional [BetaManagedAgentsAgentEvaluatedPermission](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The evaluated permission policy for this tool invocation.

One of the following:

"allow"

"ask"

"deny"



evaluation: optional [BetaManagedAgentsAgentToolEvaluation](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Which resolved permission\_policy produced evaluated\_permission: always\_allow, always\_ask, or auto (with the server's per-invocation judgement). Absent only when the server refused the call before any policy applied (for example, the named tool is not enabled in the session); such a refusal has evaluated\_permission deny. An event recorded before this field existed reads as the arm its evaluated\_permission implies (always\_allow for allow, always\_ask for ask).

One of the following:

session\_thread\_id: optional string or null

When set, this event was cross-posted from a subagent's thread to surface its permission request on the primary thread's stream. Empty on the thread's own events. Informational only: the server routes the matching `user.tool_confirmation` by `tool_use_id`, so clients do not send it back.



BetaManagedAgentsAgentMCPToolResultEvent object{ type: "agent.mcp\_tool\_result", id, mcp\_tool\_use\_id, 3 more }

Event representing the result of an MCP tool execution.

type: "agent.mcp\_tool\_result"

id: string

Unique identifier for this event.

mcp\_tool\_use\_id: string

The id of the `agent.mcp_tool_use` event this result corresponds to.



processed\_at: string

Timestamp when this event was processed.

formatdate-time



content: optional array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSearchResultBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The result content returned by the tool.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsSearchResultBlock object{ type: "search\_result", citations, content, 2 more }

A block containing a web search result.

type: "search\_result"



citations: [BetaManagedAgentsSearchResultCitations](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { enabled }

Citation settings for this search result.

enabled: boolean

Whether citations are enabled for this search result.



content: array of [BetaManagedAgentsSearchResultContent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

Array of text content blocks from the search result.

type: "text"



text: string

The text content.

minLength1



source: string

The URL source of the search result.

minLength1



title: string

The title of the search result.

minLength1

is\_error: optional boolean or null

Whether the tool execution resulted in an error.



BetaManagedAgentsAgentToolUseEvent object{ type: "agent.tool\_use", id, input, 5 more }

Event emitted when the agent invokes a built-in agent tool.

type: "agent.tool\_use"

id: string

Unique identifier for this event.

input: map[unknown]

Input parameters for the tool call.

name: string

Name of the agent tool being used.



processed\_at: string

Timestamp when this event was processed.

formatdate-time



evaluated\_permission: optional [BetaManagedAgentsAgentEvaluatedPermission](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The evaluated permission policy for this tool invocation.

One of the following:

"allow"

"ask"

"deny"



evaluation: optional [BetaManagedAgentsAgentToolEvaluation](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Which resolved permission\_policy produced evaluated\_permission: always\_allow, always\_ask, or auto (with the server's per-invocation judgement). Absent only when the server refused the call before any policy applied (for example, the named tool is not enabled in the session); such a refusal has evaluated\_permission deny. An event recorded before this field existed reads as the arm its evaluated\_permission implies (always\_allow for allow, always\_ask for ask).

One of the following:

session\_thread\_id: optional string or null

When set, this event was cross-posted from a subagent's thread to surface its permission request on the primary thread's stream. Empty on the thread's own events. Informational only: the server routes the matching `user.tool_confirmation` or `user.tool_result` by `tool_use_id`, so clients do not send it back.



BetaManagedAgentsAgentToolResultEvent object{ type: "agent.tool\_result", id, processed\_at, 3 more }

Event representing the result of an agent tool execution.

type: "agent.tool\_result"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

tool\_use\_id: string

The id of the `agent.tool_use` event this result corresponds to.



content: optional array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSearchResultBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The result content returned by the tool.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsSearchResultBlock object{ type: "search\_result", citations, content, 2 more }

A block containing a web search result.

type: "search\_result"



citations: [BetaManagedAgentsSearchResultCitations](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { enabled }

Citation settings for this search result.

enabled: boolean

Whether citations are enabled for this search result.



content: array of [BetaManagedAgentsSearchResultContent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

Array of text content blocks from the search result.

type: "text"



text: string

The text content.

minLength1



source: string

The URL source of the search result.

minLength1



title: string

The title of the search result.

minLength1

is\_error: optional boolean or null

Whether the tool execution resulted in an error.



BetaManagedAgentsAgentThreadMessageReceivedEvent object{ type: "agent.thread\_message\_received", id, content, 3 more }

Delivery event written to the target thread's input stream when an agent-to-agent message arrives.

type: "agent.thread\_message\_received"

id: string

Unique identifier for this event.



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Message content blocks.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsRedactedBlock object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"

from\_session\_thread\_id: string

Public `sthr_` ID of the thread that sent the message.



processed\_at: string

Timestamp when the message was received.

formatdate-time

from\_agent\_name: optional string or null

Name of the callable agent this message came from. Absent when received from the primary agent.



BetaManagedAgentsAgentThreadMessageSentEvent object{ type: "agent.thread\_message\_sent", id, content, 3 more }

Observability event emitted to the sender's output stream when an agent-to-agent message is sent.

type: "agent.thread\_message\_sent"

id: string

Unique identifier for this event.



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Message content blocks.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsRedactedBlock object{ type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

type: "redacted"



processed\_at: string

Timestamp when the message was sent.

formatdate-time

to\_session\_thread\_id: string

Public `sthr_` ID of the thread the message was sent to.

to\_agent\_name: optional string or null

Name of the callable agent this message was sent to. Absent when sent to the primary agent.



BetaManagedAgentsAgentThreadContextCompactedEvent object{ type: "agent.thread\_context\_compacted", id, processed\_at }

Indicates that context compaction (summarization) occurred during the session.

type: "agent.thread\_context\_compacted"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when compaction was processed.

formatdate-time



BetaManagedAgentsSessionErrorEvent object{ type: "session.error", id, error, processed\_at }

An error event indicating a problem occurred during session execution.

type: "session.error"

id: string

Unique identifier for this event.



error: [BetaManagedAgentsUnknownError](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsModelOverloadedError](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsModelRateLimitedError](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or 10 more

One of the following:



BetaManagedAgentsUnknownError object{ type: "unknown\_error", message, retry\_status }

An unknown or unexpected error occurred during session execution. A fallback variant; clients that don't recognize a new error code can match on `retry_status` and `message` alone.



BetaManagedAgentsModelOverloadedError object{ type: "model\_overloaded\_error", message, retry\_status }

The model is currently overloaded. Emitted after automatic retries are exhausted.



BetaManagedAgentsModelRateLimitedError object{ type: "model\_rate\_limited\_error", message, retry\_status }

The model request was rate-limited.



BetaManagedAgentsModelRequestFailedError object{ type: "model\_request\_failed\_error", message, retry\_status }

A model request failed for a reason other than overload or rate-limiting.



BetaManagedAgentsMCPConnectionFailedError object{ type: "mcp\_connection\_failed\_error", mcp\_server\_name, message, retry\_status }

Failed to connect to an MCP server.



BetaManagedAgentsMCPAuthenticationFailedError object{ type: "mcp\_authentication\_failed\_error", mcp\_server\_name, message, retry\_status }

Authentication to an MCP server failed.



BetaManagedAgentsBillingError object{ type: "billing\_error", message, retry\_status }

The caller's organization or workspace cannot make model requests — out of credits or spend limit reached. Retrying with the same credentials will not succeed; the caller must resolve the billing state.



BetaManagedAgentsCredentialHostUnreachableError object{ type: "credential\_host\_unreachable\_error", credential\_id, message, 2 more }

An `environment_variable` credential's `auth.networking.allowed_hosts` includes a host the environment's network policy does not permit.



BetaManagedAgentsRepositoryAuthenticationError object{ type: "repository\_authentication\_error", message, repository\_url, retry\_status }

The repository host rejected the credentials, or required credentials and received none.



BetaManagedAgentsRepositoryForbiddenError object{ type: "repository\_forbidden\_error", message, repository\_url, retry\_status }

The repository host refused access to the repository.



BetaManagedAgentsRepositoryNotFoundError object{ type: "repository\_not\_found\_error", message, repository\_url, retry\_status }

The repository host reported the repository as not found.



BetaManagedAgentsRepositoryCheckoutError object{ type: "repository\_checkout\_error", message, repository\_url, retry\_status }

The requested branch or commit does not exist in the repository.



BetaManagedAgentsRepositoryCloneError object{ type: "repository\_clone\_error", message, repository\_url, retry\_status }

The repository could not be cloned.



processed\_at: string

Timestamp when the error occurred.

formatdate-time



BetaManagedAgentsSessionStatusRescheduledEvent object{ type: "session.status\_rescheduled", id, processed\_at }

Indicates the session is recovering from an error state and is rescheduled for execution.

type: "session.status\_rescheduled"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp of status change.

formatdate-time



BetaManagedAgentsSessionStatusRunningEvent object{ type: "session.status\_running", id, processed\_at }

Indicates the session is actively running and the agent is working.

type: "session.status\_running"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp of status change.

formatdate-time



BetaManagedAgentsSessionStatusIdleEvent object{ type: "session.status\_idle", id, processed\_at, 2 more }

Indicates the agent has paused and is awaiting user input.

type: "session.status\_idle"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp of status change.

formatdate-time



stop\_details: [BetaManagedAgentsSessionRefusalStopDetails](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "refusal", category, explanation } or null

Structured information about why the session stopped. `null` when there is nothing more to report.

type: "refusal"



category: "cyber" or "bio" or "frontier\_llm" or 2 more or null

The policy category that triggered the refusal, or `null` when there is no named category. New values can be added over time.

One of the following:

"cyber"

"bio"

"frontier\_llm"

"reasoning\_extraction"

"general\_harms"

explanation: string or null

Human-readable explanation of the refusal, or `null` when none is available. The wording can change, so do not parse it.



stop\_reason: [BetaManagedAgentsSessionEndTurn](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSessionRequiresAction](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSessionRetriesExhausted](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or 2 more

One of the following:



BetaManagedAgentsSessionEndTurn object{ type: "end\_turn" }

The agent completed its turn naturally and is ready for the next user message.

type: "end\_turn"



BetaManagedAgentsSessionRequiresAction object{ type: "requires\_action", event\_ids }

The agent is idle waiting on one or more blocking user-input events (tool confirmation, custom tool result, etc.). Resolving all of them transitions the session back to running.

type: "requires\_action"

event\_ids: array of string

The ids of events the agent is blocked on. Resolving fewer than all re-emits `session.status_idle` with the remainder.



BetaManagedAgentsSessionRetriesExhausted object{ type: "retries\_exhausted" }

The turn ended because repeated errors exhausted the retry budget or an error escalated to `retry_status: 'exhausted'`.

type: "retries\_exhausted"



BetaManagedAgentsSessionBudgetReached object{ type: "budget\_reached" }

The agent stopped because the session's tracked list cost reached its budget, or because its usage includes a model with no list price (which the budget cannot measure). Raise the budget to continue — or, if raising is rejected because a model has no list price, remove the budget.

type: "budget\_reached"



BetaManagedAgentsSessionRefusal object{ type: "refusal" }

The turn ended because the model's response was refused, for example by a safety classifier.

type: "refusal"



BetaManagedAgentsSessionStatusTerminatedEvent object{ type: "session.status\_terminated", id, processed\_at }

Indicates the session has terminated, either due to an error or completion.

type: "session.status\_terminated"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp of status change.

formatdate-time



BetaManagedAgentsSessionThreadCreatedEvent object{ type: "session.thread\_created", id, agent\_name, 3 more }

Emitted when a child thread is created. Written to the parent thread's output stream so clients observing the session see child creation.

type: "session.thread\_created"

id: string

Unique identifier for this event.

agent\_name: string

Name of the callable agent the thread runs.



processed\_at: string

Timestamp when the thread was created.

formatdate-time

session\_thread\_id: string

Public `sthr_` ID of the newly created thread.

workflow\_run\_id: string or null

Identifier of the workflow run that created the thread, or `null` for any other thread.



BetaManagedAgentsSpanOutcomeEvaluationStartEvent object{ type: "span.outcome\_evaluation\_start", id, iteration, 2 more }

Emitted when an outcome evaluation cycle begins.

type: "span.outcome\_evaluation\_start"

id: string

Unique identifier for this event.



iteration: number

0-indexed revision cycle. 0 is the first evaluation; 1 is the re-evaluation after the first revision; etc.

formatint32

outcome\_id: string

The `outc_` ID of the outcome being evaluated.



processed\_at: string

Timestamp when outcome evaluation started.

formatdate-time



BetaManagedAgentsSpanOutcomeEvaluationEndEvent object{ type: "span.outcome\_evaluation\_end", id, explanation, 6 more }

Emitted when an outcome evaluation cycle completes. Carries the verdict and aggregate token usage. A verdict of `needs_revision` means another evaluation cycle follows; `satisfied`, `max_iterations_reached`, `failed`, or `interrupted` are terminal — no further evaluation cycles follow.

type: "span.outcome\_evaluation\_end"

id: string

Unique identifier for this event.

explanation: string

Human-readable explanation of the verdict. For `needs_revision`, describes which criteria failed and why.



iteration: number

0-indexed revision cycle, matching the corresponding `span.outcome_evaluation_start`.

formatint32

outcome\_evaluation\_start\_id: string

The id of the corresponding `span.outcome_evaluation_start` event.

outcome\_id: string

The `outc_` ID of the outcome being evaluated.



processed\_at: string

Timestamp when outcome evaluation ended.

formatdate-time

result: string

Evaluation verdict. 'satisfied': criteria met, session goes idle. 'needs\_revision': criteria not met, another revision cycle follows. 'max\_iterations\_reached': evaluation budget exhausted with criteria still unmet — one final acknowledgment turn follows before the session goes idle, but no further evaluation runs. 'failed': grader determined the rubric does not apply to the deliverables. 'interrupted': user sent an interrupt while evaluation was in progress.



usage: [BetaManagedAgentsSpanModelUsage](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, 2 more }

Aggregate token usage for this evaluation cycle. Sums across all grader model requests within the cycle.



cache\_creation\_input\_tokens: number

Tokens used to create prompt cache in this request.

formatint32



cache\_read\_input\_tokens: number

Tokens read from prompt cache in this request.

formatint32



input\_tokens: number

Input tokens consumed by this request.

formatint32



output\_tokens: number

Output tokens generated by this request.

formatint32



speed: optional "standard" or "fast" or null

Inference speed tier this request actually ran at. Mirrors `usage.speed` on /v1/messages. Only present when the fast-mode beta is active.

One of the following:

"standard"

"fast"



BetaManagedAgentsSpanModelRequestStartEvent object{ type: "span.model\_request\_start", id, processed\_at }

Emitted when a model request is initiated by the agent.

type: "span.model\_request\_start"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when the model request started.

formatdate-time



BetaManagedAgentsSpanModelRequestEndEvent object{ type: "span.model\_request\_end", id, is\_error, 3 more }

Emitted when a model request completes.

type: "span.model\_request\_end"

id: string

Unique identifier for this event.

is\_error: boolean or null

Whether the model request resulted in an error.

model\_request\_start\_id: string

The id of the corresponding `span.model_request_start` event.



model\_usage: [BetaManagedAgentsSpanModelUsage](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { cache\_creation\_input\_tokens, cache\_read\_input\_tokens, input\_tokens, 2 more }

Token usage for this model request.



cache\_creation\_input\_tokens: number

Tokens used to create prompt cache in this request.

formatint32



cache\_read\_input\_tokens: number

Tokens read from prompt cache in this request.

formatint32



input\_tokens: number

Input tokens consumed by this request.

formatint32



output\_tokens: number

Output tokens generated by this request.

formatint32



speed: optional "standard" or "fast" or null

Inference speed tier this request actually ran at. Mirrors `usage.speed` on /v1/messages. Only present when the fast-mode beta is active.

One of the following:

"standard"

"fast"



processed\_at: string

Timestamp when the model request completed.

formatdate-time



BetaManagedAgentsSpanOutcomeEvaluationOngoingEvent object{ type: "span.outcome\_evaluation\_ongoing", id, iteration, 2 more }

Periodic heartbeat emitted while an outcome evaluation cycle is in progress. Distinguishes 'evaluation is actively running' from 'evaluation is stuck' between the corresponding `span.outcome_evaluation_start` and `span.outcome_evaluation_end` events.

type: "span.outcome\_evaluation\_ongoing"

id: string

Unique identifier for this event.



iteration: number

0-indexed revision cycle, matching the corresponding `span.outcome_evaluation_start`.

formatint32

outcome\_id: string

The `outc_` ID of the outcome being evaluated.



processed\_at: string

Timestamp when this heartbeat was emitted.

formatdate-time



BetaManagedAgentsUserDefineOutcomeEvent object{ type: "user.define\_outcome", id, description, 4 more }

Echo of a `user.define_outcome` input event. Carries the server-generated `outcome_id` that subsequent `span.outcome_evaluation_*` events reference.

type: "user.define\_outcome"

id: string

Unique identifier for this event.

description: string

What the agent should produce. Copied from the input event.



max\_iterations: number or null

Evaluate-then-revise cycles before giving up. Default 3, max 20.

formatint32

outcome\_id: string

Server-generated `outc_` ID for this outcome. Referenced by `span.outcome_evaluation_*` events and the session's `outcome_evaluations` list.



processed\_at: string

Timestamp when the outcome was accepted.

formatdate-time



rubric: [BetaManagedAgentsFileRubric](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsTextRubric](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

How to grade the outcome. File rubrics are currently resolved to their text content; clients should handle both variants.

One of the following:



BetaManagedAgentsFileRubric object{ type: "file", file\_id }

Rubric referenced by a file uploaded via the Files API.

type: "file"

file\_id: string

ID of the rubric file.



BetaManagedAgentsTextRubric object{ type: "text", content }

Rubric content provided inline as text.

type: "text"

content: string

Rubric content. Plain text or markdown — the grader treats it as freeform text.



BetaManagedAgentsSessionDeletedEvent object{ type: "session.deleted", id, processed\_at }

Emitted when a session has been deleted. Terminates any active event stream — no further events will be emitted for this session.

type: "session.deleted"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when the session was deleted.

formatdate-time



BetaManagedAgentsSessionThreadStatusRunningEvent object{ type: "session.thread\_status\_running", id, agent\_name, 2 more }

A session thread has begun executing. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

type: "session.thread\_status\_running"

id: string

Unique identifier for this event.

agent\_name: string

Name of the agent the thread runs.



processed\_at: string

Timestamp of the status transition.

formatdate-time

session\_thread\_id: string

Public sthr\_ ID of the thread that started running.



BetaManagedAgentsSessionThreadStatusIdleEvent object{ type: "session.thread\_status\_idle", id, agent\_name, 4 more }

A session thread has yielded and is awaiting input. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

type: "session.thread\_status\_idle"

id: string

Unique identifier for this event.

agent\_name: string

Name of the agent the thread runs.



processed\_at: string

Timestamp of the status transition.

formatdate-time

session\_thread\_id: string

Public sthr\_ ID of the thread that went idle.



stop\_details: [BetaManagedAgentsSessionRefusalStopDetails](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "refusal", category, explanation } or null

Structured information about why the thread stopped. `null` when there is nothing more to report.

type: "refusal"



category: "cyber" or "bio" or "frontier\_llm" or 2 more or null

The policy category that triggered the refusal, or `null` when there is no named category. New values can be added over time.

One of the following:

"cyber"

"bio"

"frontier\_llm"

"reasoning\_extraction"

"general\_harms"

explanation: string or null

Human-readable explanation of the refusal, or `null` when none is available. The wording can change, so do not parse it.



stop\_reason: [BetaManagedAgentsSessionEndTurn](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSessionRequiresAction](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSessionRetriesExhausted](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or 2 more

One of the following:



BetaManagedAgentsSessionEndTurn object{ type: "end\_turn" }

The agent completed its turn naturally and is ready for the next user message.

type: "end\_turn"



BetaManagedAgentsSessionRequiresAction object{ type: "requires\_action", event\_ids }

The agent is idle waiting on one or more blocking user-input events (tool confirmation, custom tool result, etc.). Resolving all of them transitions the session back to running.

type: "requires\_action"

event\_ids: array of string

The ids of events the agent is blocked on. Resolving fewer than all re-emits `session.status_idle` with the remainder.



BetaManagedAgentsSessionRetriesExhausted object{ type: "retries\_exhausted" }

The turn ended because repeated errors exhausted the retry budget or an error escalated to `retry_status: 'exhausted'`.

type: "retries\_exhausted"



BetaManagedAgentsSessionBudgetReached object{ type: "budget\_reached" }

The agent stopped because the session's tracked list cost reached its budget, or because its usage includes a model with no list price (which the budget cannot measure). Raise the budget to continue — or, if raising is rejected because a model has no list price, remove the budget.

type: "budget\_reached"



BetaManagedAgentsSessionRefusal object{ type: "refusal" }

The turn ended because the model's response was refused, for example by a safety classifier.

type: "refusal"



BetaManagedAgentsSessionThreadStatusTerminatedEvent object{ type: "session.thread\_status\_terminated", id, agent\_name, 2 more }

A session thread has terminated and will accept no further input. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

type: "session.thread\_status\_terminated"

id: string

Unique identifier for this event.

agent\_name: string

Name of the agent the thread runs.



processed\_at: string

Timestamp of the status transition.

formatdate-time

session\_thread\_id: string

Public sthr\_ ID of the thread that terminated.



BetaManagedAgentsUserToolResultEvent object{ type: "user.tool\_result", id, tool\_use\_id, 4 more }

Event sent by the client providing the result of an agent-toolset tool execution. Only valid on `self_hosted` environments, where sandbox-routed tools are executed by the client rather than the server.

type: "user.tool\_result"

id: string

Unique identifier for this event.

tool\_use\_id: string

The id of the `agent.tool_use` event this result corresponds to, which can be found in the last `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list?version=2023-06-01) `stop_reason.event_ids` field.



content: optional array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSearchResultBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The result content returned by the tool.

One of the following:



BetaManagedAgentsTextBlock object{ type: "text", text }

Regular text content.

type: "text"



text: string

The text content.

minLength1



BetaManagedAgentsImageBlock object{ type: "image", source }

Image content specified directly as base64 data or as a reference via a URL.



BetaManagedAgentsDocumentBlock object{ type: "document", source, context, title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



BetaManagedAgentsSearchResultBlock object{ type: "search\_result", citations, content, 2 more }

A block containing a web search result.

type: "search\_result"



citations: [BetaManagedAgentsSearchResultCitations](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { enabled }

Citation settings for this search result.

enabled: boolean

Whether citations are enabled for this search result.



content: array of [BetaManagedAgentsSearchResultContent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

Array of text content blocks from the search result.

type: "text"



text: string

The text content.

minLength1



source: string

The URL source of the search result.

minLength1



title: string

The title of the search result.

minLength1

is\_error: optional boolean or null

Whether the tool execution resulted in an error.



processed\_at: optional string or null

Timestamp when this result was processed.

formatdate-time

session\_thread\_id: optional string or null

Set by the server to the subagent thread this result was routed to. Omitted when it was routed to the primary thread.



BetaManagedAgentsSessionThreadStatusRescheduledEvent object{ type: "session.thread\_status\_rescheduled", id, agent\_name, 2 more }

A session thread hit a transient error and is retrying automatically. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

type: "session.thread\_status\_rescheduled"

id: string

Unique identifier for this event.

agent\_name: string

Name of the agent the thread runs.



processed\_at: string

Timestamp of the status transition.

formatdate-time

session\_thread\_id: string

Public sthr\_ ID of the thread that is retrying.



BetaManagedAgentsSessionUpdatedEvent object{ type: "session.updated", id, processed\_at, 4 more }

Emitted when an UpdateSession request changed at least one field. Carries only the fields that changed; absent fields were not part of the update. The new configuration applies from the next turn.

type: "session.updated"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when the update was applied.

formatdate-time



agent: optional [BetaManagedAgentsSessionAgent](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "agent", id, description, 9 more } or null

The session's effective agent configuration after the update. Present only when the update changed `agent` (tools or mcp\_servers); when present it is the full materialised snapshot, not a diff.



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

The session's budget after the update: the new budget when set or replaced, or null when the update removed it. Present only when the update changed the budget.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.

metadata: optional map[string]

The session's full metadata bag after the update. Present when the update set non-empty metadata; absent when metadata was unchanged or cleared to empty.

title: optional string or null

The session's new title. Present only when the update changed it.



BetaManagedAgentsSystemMessageEvent object{ type: "system.message", id, content, processed\_at }

A mid-conversation system message event. Carries system-role content that is appended to the session as a `role: "system"` turn.

type: "system.message"

id: string

Unique identifier for this event.



content: array of [BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "text", text }

System content blocks. Text-only.

type: "text"



text: string

The text content.

minLength1



processed\_at: optional string or null

Timestamp when this system message was processed.

formatdate-time



BetaManagedAgentsSessionUsageEvent object{ type: "session.usage", id, processed\_at, 2 more }

Periodic snapshot of the session's cumulative usage and tracked list cost.

type: "session.usage"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when the snapshot was taken.

formatdate-time



usage: [BetaManagedAgentsSessionUsageSnapshot](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { active\_seconds, cache\_creation, cache\_read\_input\_tokens, 4 more }

The session's cumulative usage at the snapshot time.



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

The session's configured budget at the snapshot time, or null when the session has no budget.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



BetaManagedAgentsWorkflowRunCreatedEvent object{ type: "workflow\_run.created", id, description, 4 more }

A workflow run was created. A workflow run is background work that the session's agent starts. Emitted once per run, before the run's other `workflow_run.*` events.

type: "workflow\_run.created"

id: string

Unique identifier for this event.

description: string or null

Description that the agent gave the run, passed on as written, or `null` if it gave none.

name: string

Name that the agent gave the run, passed on as written, or a name that the server assigned.



phases: array of [BetaManagedAgentsWorkflowRunPhase](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { id, description, name }

The phases that the run's plan declares, in the plan's order. Can be empty.

id: string

Unique identifier for the phase.

description: string or null

Description that the agent gave the phase, passed on as written, or `null` if it gave none.

name: string

Name that the agent gave the phase, passed on as written.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



BetaManagedAgentsWorkflowRunStatusEndedEvent object{ type: "workflow\_run.status\_ended", id, processed\_at, 2 more }

A workflow run ended. Emitted once per run, as the last of the run's `workflow_run.*` events.

type: "workflow\_run.status\_ended"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when this event was processed.

formatdate-time



result: [BetaManagedAgentsWorkflowRunResult](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

How the run ended.

One of the following:



BetaManagedAgentsWorkflowRunResultCompleted object{ type: "completed" }

The run's plan, a program that the agent wrote, finished. This does not say whether the work succeeded.

type: "completed"



BetaManagedAgentsWorkflowRunResultError object{ type: "error", error }

The run failed or reached its time limit.

type: "error"



error: [BetaManagedAgentsWorkflowRunError](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Why the run did not finish.

One of the following:



BetaManagedAgentsWorkflowRunResultStopped object{ type: "stopped" }

The agent stopped the run.

type: "stopped"

workflow\_run\_id: string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



BetaManagedAgentsWorkflowRunPhaseStartedEvent object{ type: "workflow\_run.phase\_started", id, processed\_at, 2 more }

A workflow run's plan entered a phase.

type: "workflow\_run.phase\_started"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.

workflow\_run\_phase\_id: string

Identifier of the phase, as in `phases` on the run's `workflow_run.created` event.



BetaManagedAgentsWorkflowRunPhaseEndedEvent object{ type: "workflow\_run.phase\_ended", id, phase\_started\_id, 3 more }

A workflow run's plan left a phase, or the run's end closed it. Emitted once for every `workflow_run.phase_started` event, before the run's `workflow_run.status_ended` event. The event does not say whether the plan finished the phase's work, or why it left.

type: "workflow\_run.phase\_ended"

id: string

Unique identifier for this event.

phase\_started\_id: string

Identifier of the `workflow_run.phase_started` event that opened the phase.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.

workflow\_run\_phase\_id: string

Identifier of the phase, as in `phases` on the run's `workflow_run.created` event.



BetaManagedAgentsWorkflowRunStatusRunningEvent object{ type: "workflow\_run.status\_running", id, processed\_at, workflow\_run\_id }

A workflow run is running. Emitted when the run starts to execute, and each time it resumes after being idle. A run that starts idle emits `workflow_run.status_idle` first.

type: "workflow\_run.status\_running"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



BetaManagedAgentsWorkflowRunStatusIdleEvent object{ type: "workflow\_run.status\_idle", id, processed\_at, workflow\_run\_id }

A workflow run is idle. Emitted each time the run goes idle, whatever the cause. If the run ends while idle, no `workflow_run.status_running` comes between this event and its `workflow_run.status_ended`.

type: "workflow\_run.status\_idle"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



BetaManagedAgentsWorkflowRunErrorEvent object{ type: "workflow\_run.error", id, error, 2 more }

A workflow run met an error, or an error kept a run from being created. A run that ends with a `result.type` of `error` emits this event before its `workflow_run.status_ended`, with the same `error`.

type: "workflow\_run.error"

id: string

Unique identifier for this event.



error: [BetaManagedAgentsWorkflowRunError](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Why the run did not finish, or was not created.

One of the following:



BetaManagedAgentsTimeoutWorkflowRunError object{ type: "timeout\_error", message }

The run reached its time limit.

type: "timeout\_error"

message: string

Short explanation written by the server. It never contains content from the run or its agents.



BetaManagedAgentsProgramWorkflowRunError object{ type: "program\_error", message }

The plan, a program that the agent wrote, failed, or the server refused it.

type: "program\_error"

message: string

Short explanation written by the server. It never contains content from the run or its agents.



BetaManagedAgentsUnknownWorkflowRunError object{ type: "unknown\_error", message }

A failure that has no type of its own.

type: "unknown\_error"

message: string

Short explanation written by the server. It never contains content from the run or its agents.



BetaManagedAgentsThreadLimitWorkflowRunError object{ type: "thread\_limit\_error", message }

The run exceeded the limit on the number of threads that a run can create.

type: "thread\_limit\_error"

message: string

Short explanation written by the server. It never contains content from the run or its agents.



BetaManagedAgentsMaxWorkflowRunsWorkflowRunError object{ type: "max\_workflow\_runs\_error", message }

No run was created, because the session was at its limit of open workflow runs, which are runs that have not ended. Only `workflow_run.error` carries this type.

type: "max\_workflow\_runs\_error"

message: string

Short explanation written by the server. It never contains content from the run or its agents.



processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string or null

Identifier of the run that met the error, or `null` when the error kept a run from being created.

next\_page: optional string or null

Opaque cursor for the next page. Null when no more results.

List Events

cURL

```
curl https://api.anthropic.com/v1/sessions/$SESSION_ID/events \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "sevt_011CZkZGPp1iBcp4kaQSihUm",
      "content": [
        {
          "text": "Where is my order #1234?",
          "type": "text"
        }
      ],
      "type": "user.message",
      "processed_at": "2026-03-15T10:00:00Z"
    },
    {
      "id": "sevt_011CZkZHPq1jCdq5mbRTjiVn",
      "content": [
        {
          "text": "Let me look up order #1234 for you.",
          "type": "text"
        }
      ],
      "processed_at": "2026-03-15T10:00:00Z",
      "type": "agent.message"
    }
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "sevt_011CZkZGPp1iBcp4kaQSihUm",
      "content": [
        {
          "text": "Where is my order #1234?",
          "type": "text"
        }
      ],
      "type": "user.message",
      "processed_at": "2026-03-15T10:00:00Z"
    },
    {
      "id": "sevt_011CZkZHPq1jCdq5mbRTjiVn",
      "content": [
        {
          "text": "Let me look up order #1234 for you.",
          "type": "text"
        }
      ],
      "processed_at": "2026-03-15T10:00:00Z",
      "type": "agent.message"
    }
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

List Events/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions%2Fevents%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
