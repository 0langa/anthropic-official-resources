# Stream Session Thread Events

GET/v1/sessions/{session\_id}/threads/{thread\_id}/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/stream).

##### Path parameters

session\_id: string

thread\_id: string

##### Query parameters



"event\_deltas[]": optional array of [BetaManagedAgentsDeltaType](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

When set, this connection also receives streaming deltas (`event_start`, `event_delta`) while an event is being produced, before the event itself arrives. Deltas are best-effort; when the final event is produced it carries the complete content. A model request that ends early (an error or interrupt) produces no final event — its terminal `span.model_request_end` closes the preview. Accepts one or more event types to preview and may be repeated: `agent.message` streams `content_delta` fragments; `agent.thinking` is start-only — a signal that the agent has begun extended thinking, concluded by the `agent.thinking` event itself. Only previews of the requested event types are sent.

One of the following:

"agent.message"

"agent.thinking"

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

BetaManagedAgentsStreamSessionThreadEvents = [BetaManagedAgentsUserMessageEvent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsUserInterruptEvent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsUserToolConfirmationEvent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or 41 more

Server-sent event in a single thread's stream.

One of the following:



BetaManagedAgentsUserMessageEvent object{ type: "user.message", id, content, processed\_at }

A user message event in the session conversation.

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



BetaManagedAgentsUserCustomToolResultEvent object{ type: "user.custom\_tool\_result", id, custom\_tool\_use\_id, 4 more }

Event sent by the client providing the result of a custom tool execution.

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



BetaManagedAgentsAgentMCPToolResultEvent object{ type: "agent.mcp\_tool\_result", id, mcp\_tool\_use\_id, 3 more }

Event representing the result of an MCP tool execution.



BetaManagedAgentsAgentToolUseEvent object{ type: "agent.tool\_use", id, input, 5 more }

Event emitted when the agent invokes a built-in agent tool.



BetaManagedAgentsAgentToolResultEvent object{ type: "agent.tool\_result", id, processed\_at, 3 more }

Event representing the result of an agent tool execution.



BetaManagedAgentsAgentThreadMessageReceivedEvent object{ type: "agent.thread\_message\_received", id, content, 3 more }

Delivery event written to the target thread's input stream when an agent-to-agent message arrives.



BetaManagedAgentsAgentThreadMessageSentEvent object{ type: "agent.thread\_message\_sent", id, content, 3 more }

Observability event emitted to the sender's output stream when an agent-to-agent message is sent.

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



BetaManagedAgentsStartEvent object{ type: "event\_start", event }

Opens a preview of a buffered event. Carries the previewed event's type and id only. Followed by zero or more event\_delta events with the same event id, normally concluded by the buffered event carrying that id. If the producing model request ends without that event (an error or interrupt mid-stream), its terminal span.model\_request\_end closes the preview. Only sent on stream connections that opt in via event\_deltas; never appears in event history.



BetaManagedAgentsDeltaEvent object{ type: "event\_delta", delta, event\_id }

An incremental update to an event that is still being streamed. Deltas are best-effort and may stop early; when the buffered event with id == event\_id is produced it carries the complete content. A model request that ends early (an error or interrupt) produces no buffered event — its terminal span.model\_request\_end closes the preview. Only sent on stream connections that opt in via event\_deltas; never appears in event history.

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



BetaManagedAgentsWorkflowRunCreatedEvent object{ type: "workflow\_run.created", id, description, 4 more }

A workflow run was created. A workflow run is background work that the session's agent starts. Emitted once per run, before the run's other `workflow_run.*` events.



BetaManagedAgentsWorkflowRunStatusEndedEvent object{ type: "workflow\_run.status\_ended", id, processed\_at, 2 more }

A workflow run ended. Emitted once per run, as the last of the run's `workflow_run.*` events.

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

processed\_at: string

Timestamp when this event was processed.

formatdate-time

workflow\_run\_id: string or null

Identifier of the run that met the error, or `null` when the error kept a run from being created.

Stream Session Thread Events

cURL

```
curl https://api.anthropic.com/v1/sessions/$SESSION_ID/threads/$THREAD_ID/stream \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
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
}
```

##### Response examples

Response 200



```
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
}
```

Stream Session Thread Events/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions%2Fthreads%2Fevents%2Fstream+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
