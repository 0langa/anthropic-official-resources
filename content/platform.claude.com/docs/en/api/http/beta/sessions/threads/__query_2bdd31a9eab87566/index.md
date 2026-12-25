# Threads

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions/threads).

##### Endpoints

##### [List Session Threads](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Thread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session Thread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/archive?version=2023-06-01)

POST/v1/sessions/{session\_id}/threads/{thread\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsInlineAgent object{ type: "inline", description, execution\_identity, 6 more }

An agent that has no Agent resource, and so no `id` or `version`. It is defined inline, in a workflow run's plan or when a session thread is spawned, and is not saved.

type: "inline"

description: string or null



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

The session's execution principal.

One of the following:



BetaManagedAgentsAWSRoleExecutionIdentity object{ type: "aws\_role", role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



BetaManagedAgentsServiceAccountExecutionIdentity object{ type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



mcp\_servers: array of [BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "url", name, url }

type: "url"

name: string

url: string



model: [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { id, effort, inference\_geo, speed }

Model identifier and configuration.

name: string

The name that the agent's definition gave, or one that the server assigned.



skills: array of [BetaManagedAgentsAnthropicSkill](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomSkill](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

One of the following:



BetaManagedAgentsAnthropicSkill object{ type: "anthropic", skill\_id, version }

A resolved Anthropic-managed skill.

type: "anthropic"

skill\_id: string

version: string



BetaManagedAgentsCustomSkill object{ type: "custom", skill\_id, version }

A resolved user-created custom skill.

type: "custom"

skill\_id: string

version: string

system: string or null



tools: array of [BetaManagedAgentsAgentToolset20260401](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsMCPToolset](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomTool](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

One of the following:



BetaManagedAgentsAgentToolset20260401 object{ type: "agent\_toolset\_20260401", configs, default\_config }



BetaManagedAgentsMCPToolset object{ type: "mcp\_toolset", configs, default\_config, mcp\_server\_name }



BetaManagedAgentsCustomTool object{ type: "custom", description, input\_schema, name }

A custom tool as returned in API responses.

type: "custom"

description: string



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "object", properties, required }

JSON Schema for custom tool input parameters.

type: "object"

properties: optional map[unknown] or null

required: optional array of string or null

name: string



BetaManagedAgentsSessionThread object{ type: "session\_thread", id, agent, 9 more }

An execution thread within a `session`. Each session has one primary thread plus zero or more child threads.

type: "session\_thread"

id: string

Unique identifier for this thread.



agent: [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsInlineAgent](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01)

Resolved agent definition for this thread. Snapshot of the agent at thread creation time.

One of the following:



BetaManagedAgentsSessionThreadAgent object{ type: "agent", id, description, 8 more }

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.



BetaManagedAgentsAdvisor object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: "advisor"

model: string

The advisor model id.



BetaManagedAgentsInlineAgent object{ type: "inline", description, execution\_identity, 6 more }

An agent that has no Agent resource, and so no `id` or `version`. It is defined inline, in a workflow run's plan or when a session thread is spawned, and is not saved.



archived\_at: string or null

When the thread was archived. Null if not archived.

formatdate-time



created\_at: string

When the thread was created.

formatdate-time

parent\_thread\_id: string or null

Parent thread that spawned this thread. Null for the primary thread.

session\_id: string

The session this thread belongs to.



stats: [BetaManagedAgentsSessionThreadStats](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01) { active\_seconds, duration\_seconds, startup\_seconds } or null

Timing statistics for this thread. Null until the thread's first status transition.



active\_seconds: optional number

Cumulative time in seconds the thread spent actively running. Excludes idle time.

formatdouble



duration\_seconds: optional number

Elapsed time since thread creation in seconds. For archived threads, frozen at the final update.

formatdouble



startup\_seconds: optional number

Time in seconds for the thread to begin running. Zero for child threads, which start immediately.

formatdouble



status: [BetaManagedAgentsSessionThreadStatus](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01)

Current execution status of the thread.

One of the following:

"running"

"idle"

"rescheduling"

"terminated"



updated\_at: string

When the thread was last updated.

formatdate-time



usage: [BetaManagedAgentsSessionThreadUsage](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01) { active\_seconds, cache\_creation, cache\_read\_input\_tokens, 4 more } or null

Cumulative token usage for this thread. Null until the thread's first idle transition.

workflow\_run\_id: string or null

Identifier of the workflow run that created the thread, or `null` for any other thread.



BetaManagedAgentsSessionThreadStats object{ active\_seconds, duration\_seconds, startup\_seconds }

Timing statistics for a session thread.



active\_seconds: optional number

Cumulative time in seconds the thread spent actively running. Excludes idle time.

formatdouble



duration\_seconds: optional number

Elapsed time since thread creation in seconds. For archived threads, frozen at the final update.

formatdouble



startup\_seconds: optional number

Time in seconds for the thread to begin running. Zero for child threads, which start immediately.

formatdouble



BetaManagedAgentsSessionThreadStatus = "running" or "idle" or "rescheduling" or "terminated"

One of the following:

"running"

"idle"

"rescheduling"

"terminated"



BetaManagedAgentsSessionThreadUsage object{ active\_seconds, cache\_creation, cache\_read\_input\_tokens, 4 more }

Cumulative token usage for a session thread across all turns.



active\_seconds: optional number

Cumulative time in seconds this thread spent in running status. Equal to `stats.active_seconds`; surfaced here so a thread's usage carries every quantity its cost is priced on.

formatdouble



cache\_creation: optional [BetaManagedAgentsCacheCreationUsage](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Tokens used to create prompt cache entries, broken down by cache TTL.



ephemeral\_1h\_input\_tokens: optional number

Tokens used to create 1-hour ephemeral cache entries.

formatint32



ephemeral\_5m\_input\_tokens: optional number

Tokens used to create 5-minute ephemeral cache entries.

formatint32



cache\_read\_input\_tokens: optional number

Total tokens read from prompt cache.

formatint32



input\_tokens: optional number

Total input tokens consumed across all turns.

formatint32



list\_cost: optional [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency } or null

Cumulative list cost of this thread across all turns, priced at public list rates. Absent until cost tracking is available for the thread. Each figure is rounded to the nearest cent independently and the session's aggregate `usage.list_cost` additionally includes session runtime, so per-thread costs do not sum exactly to the session figure; the session figure is authoritative and is what a budget is enforced against.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



output\_tokens: optional number

Total output tokens generated across all turns.

formatint32



server\_tool\_use: optional [BetaManagedAgentsServerToolUsage](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { web\_fetch\_requests, web\_search\_requests } or null

Cumulative server-executed tool usage across all turns of this thread. Absent until server-tool tracking is available for the thread.



web\_fetch\_requests: optional number

Number of server-executed web fetch requests.

formatint32



web\_search\_requests: optional number

Number of server-executed web search requests.

formatint32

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

#### Threads[Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events?version=2023-06-01)

##### [List Session Thread Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Session Thread Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/stream?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions%2Fthreads+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
