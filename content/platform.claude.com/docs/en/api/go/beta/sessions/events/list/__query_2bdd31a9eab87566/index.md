# List Events

client.Beta.Sessions.Events.List(ctx, sessionID, params) (\*PageCursor[[BetaManagedAgentsSessionEventUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)], error)

GET/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list).

##### Parameters

sessionID string⁠Path parameter



params BetaSessionEventListParams



CreatedAtGt param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01)] OptionalQuery parameter

Return events created after this time (exclusive). Compared against the event's `processed_at` value.

formatdate-time



CreatedAtGte param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01)] OptionalQuery parameter

Return events created at or after this time (inclusive). Compared against the event's `processed_at` value.

formatdate-time



CreatedAtLt param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01)] OptionalQuery parameter

Return events created before this time (exclusive). Compared against the event's `processed_at` value.

formatdate-time



CreatedAtLte param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01)] OptionalQuery parameter

Return events created at or before this time (inclusive). Compared against the event's `processed_at` value.

formatdate-time



Limit param.Opt[int64] OptionalQuery parameter

formatint32



Order [BetaSessionEventListParamsOrder](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01) OptionalQuery parameter

Sort direction for results, ordered by the event's `processed_at`. Defaults to `asc` (chronological).

const BetaSessionEventListParamsOrderAsc [BetaSessionEventListParamsOrder](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01) = "asc"

const BetaSessionEventListParamsOrderDesc [BetaSessionEventListParamsOrder](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01) = "desc"

Page param.Opt[string] OptionalQuery parameter

Opaque pagination cursor from a previous response's `next_page`.



Types [][BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) OptionalQuery parameter

Filter by event type. Values match the `type` field on returned events (for example, `user.message` or `agent.tool_use`). Omit to return all event types.

const BetaManagedAgentsSessionEventTypeUserMessage [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "user.message"

const BetaManagedAgentsSessionEventTypeUserInterrupt [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "user.interrupt"

const BetaManagedAgentsSessionEventTypeUserToolConfirmation [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "user.tool\_confirmation"

const BetaManagedAgentsSessionEventTypeUserCustomToolResult [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "user.custom\_tool\_result"

const BetaManagedAgentsSessionEventTypeAgentCustomToolUse [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.custom\_tool\_use"

const BetaManagedAgentsSessionEventTypeAgentMessage [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.message"

const BetaManagedAgentsSessionEventTypeAgentThinking [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.thinking"

const BetaManagedAgentsSessionEventTypeAgentMCPToolUse [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.mcp\_tool\_use"

const BetaManagedAgentsSessionEventTypeAgentMCPToolResult [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.mcp\_tool\_result"

const BetaManagedAgentsSessionEventTypeAgentToolUse [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.tool\_use"

const BetaManagedAgentsSessionEventTypeAgentToolResult [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.tool\_result"

const BetaManagedAgentsSessionEventTypeAgentThreadMessageReceived [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.thread\_message\_received"

const BetaManagedAgentsSessionEventTypeAgentThreadMessageSent [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.thread\_message\_sent"

const BetaManagedAgentsSessionEventTypeAgentThreadContextCompacted [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "agent.thread\_context\_compacted"

const BetaManagedAgentsSessionEventTypeSessionError [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.error"

const BetaManagedAgentsSessionEventTypeSessionStatusRescheduled [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.status\_rescheduled"

const BetaManagedAgentsSessionEventTypeSessionStatusRunning [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.status\_running"

const BetaManagedAgentsSessionEventTypeSessionStatusIdle [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.status\_idle"

const BetaManagedAgentsSessionEventTypeSessionStatusTerminated [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.status\_terminated"

const BetaManagedAgentsSessionEventTypeSessionThreadCreated [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.thread\_created"

const BetaManagedAgentsSessionEventTypeSpanOutcomeEvaluationStart [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "span.outcome\_evaluation\_start"

const BetaManagedAgentsSessionEventTypeSpanOutcomeEvaluationEnd [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "span.outcome\_evaluation\_end"

const BetaManagedAgentsSessionEventTypeSpanModelRequestStart [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "span.model\_request\_start"

const BetaManagedAgentsSessionEventTypeSpanModelRequestEnd [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "span.model\_request\_end"

const BetaManagedAgentsSessionEventTypeSpanOutcomeEvaluationOngoing [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "span.outcome\_evaluation\_ongoing"

const BetaManagedAgentsSessionEventTypeUserDefineOutcome [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "user.define\_outcome"

const BetaManagedAgentsSessionEventTypeSessionThreadStatusRunning [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.thread\_status\_running"

const BetaManagedAgentsSessionEventTypeSessionThreadStatusIdle [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.thread\_status\_idle"

const BetaManagedAgentsSessionEventTypeSessionThreadStatusTerminated [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.thread\_status\_terminated"

const BetaManagedAgentsSessionEventTypeUserToolResult [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "user.tool\_result"

const BetaManagedAgentsSessionEventTypeSessionThreadStatusRescheduled [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.thread\_status\_rescheduled"

const BetaManagedAgentsSessionEventTypeSessionUpdated [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.updated"

const BetaManagedAgentsSessionEventTypeSystemMessage [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "system.message"

const BetaManagedAgentsSessionEventTypeSessionUsage [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "session.usage"

const BetaManagedAgentsSessionEventTypeWorkflowRunCreated [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.created"

const BetaManagedAgentsSessionEventTypeWorkflowRunStatusRunning [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.status\_running"

const BetaManagedAgentsSessionEventTypeWorkflowRunStatusIdle [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.status\_idle"

const BetaManagedAgentsSessionEventTypeWorkflowRunStatusEnded [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.status\_ended"

const BetaManagedAgentsSessionEventTypeWorkflowRunError [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.error"

const BetaManagedAgentsSessionEventTypeWorkflowRunPhaseStarted [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.phase\_started"

const BetaManagedAgentsSessionEventTypeWorkflowRunPhaseEnded [BetaManagedAgentsSessionEventType](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01) = "workflow\_run.phase\_ended"



Betas [][AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) OptionalHeader parameter

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

const AnthropicBetaMessageBatches2024\_09\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "message-batches-2024-09-24"

const AnthropicBetaPromptCaching2024\_07\_31 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "prompt-caching-2024-07-31"

const AnthropicBetaComputerUse2024\_10\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2024-10-22"

const AnthropicBetaComputerUse2025\_01\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2025-01-24"

const AnthropicBetaPDFs2024\_09\_25 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "pdfs-2024-09-25"

const AnthropicBetaTokenCounting2024\_11\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "token-counting-2024-11-01"

const AnthropicBetaTokenEfficientTools2025\_02\_19 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "token-efficient-tools-2025-02-19"

const AnthropicBetaOutput128k2025\_02\_19 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "output-128k-2025-02-19"

const AnthropicBetaFilesAPI2025\_04\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "files-api-2025-04-14"

const AnthropicBetaMCPClient2025\_04\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2025-04-04"

const AnthropicBetaMCPClient2025\_11\_20 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2025-11-20"

const AnthropicBetaDevFullThinking2025\_05\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "dev-full-thinking-2025-05-14"

const AnthropicBetaInterleavedThinking2025\_05\_14 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "interleaved-thinking-2025-05-14"

const AnthropicBetaCodeExecution2025\_05\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "code-execution-2025-05-22"

const AnthropicBetaExtendedCacheTTL2025\_04\_11 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "extended-cache-ttl-2025-04-11"

const AnthropicBetaContext1m2025\_08\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "context-1m-2025-08-07"

const AnthropicBetaContextManagement2025\_06\_27 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "context-management-2025-06-27"

const AnthropicBetaModelContextWindowExceeded2025\_08\_26 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "model-context-window-exceeded-2025-08-26"

const AnthropicBetaSkills2025\_10\_02 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "skills-2025-10-02"

const AnthropicBetaFastMode2026\_02\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fast-mode-2026-02-01"

const AnthropicBetaOutput300k2026\_03\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "output-300k-2026-03-24"

const AnthropicBetaUserProfiles2026\_03\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-03-24"

const AnthropicBetaUserProfiles2026\_08\_18 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-08-18"

const AnthropicBetaUserProfiles2026\_09\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "user-profiles-2026-09-04"

const AnthropicBetaAdvisorTool2026\_03\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "advisor-tool-2026-03-01"

const AnthropicBetaManagedAgents2026\_04\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "managed-agents-2026-04-01"

const AnthropicBetaCacheDiagnosis2026\_04\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "cache-diagnosis-2026-04-07"

const AnthropicBetaDreaming2026\_04\_21 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "dreaming-2026-04-21"

const AnthropicBetaThinkingTokenCount2026\_05\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-token-count-2026-05-13"

const AnthropicBetaServerSideFallback2026\_06\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "server-side-fallback-2026-06-01"

const AnthropicBetaServerSideFallback2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "server-side-fallback-2026-07-01"

const AnthropicBetaFallbackCredit2026\_06\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fallback-credit-2026-06-01"

const AnthropicBetaFallbackCredit2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "fallback-credit-2026-07-01"

const AnthropicBetaAgentMemory2026\_07\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "agent-memory-2026-07-22"

const AnthropicBetaMidConversationToolChanges2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-tool-changes-2026-07-01"

const AnthropicBetaCompact2026\_01\_12 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "compact-2026-01-12"

const AnthropicBetaComputerUse2025\_11\_24 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "computer-use-2025-11-24"

const AnthropicBetaMCPTunnels2026\_06\_22 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-tunnels-2026-06-22"

const AnthropicBetaStructuredOutputs2025\_11\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "structured-outputs-2025-11-13"

const AnthropicBetaTaskBudgets2026\_03\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "task-budgets-2026-03-13"

const AnthropicBetaThinkingDisplayUpdates2026\_08\_18 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-display-updates-2026-08-18"

const AnthropicBetaCEUserManagement2026\_07\_13 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "ce-user-management-2026-07-13"

const AnthropicBetaMidConversationOutputConfig2026\_07\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-output-config-2026-07-01"

const AnthropicBetaThinkingBindingControls2026\_08\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "thinking-binding-controls-2026-08-01"

const AnthropicBetaMidConversationSystemClearAt2026\_08\_21 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mid-conversation-system-clear-at-2026-08-21"

const AnthropicBetaCompact2026\_09\_04 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "compact-2026-09-04"

const AnthropicBetaInlineTools2026\_09\_15 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "inline-tools-2026-09-15"

const AnthropicBetaMCPClient2026\_09\_15 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "mcp-client-2026-09-15"

const AnthropicBetaCEPlugins2026\_09\_01 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "ce-plugins-2026-09-01"

const AnthropicBetaSpendLimitReads2026\_09\_26 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "spend-limit-reads-2026-09-26"

const AnthropicBetaTelemetryDestinations2026\_08\_11 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "telemetry-destinations-2026-08-11"

const AnthropicBetaWebhooks2026\_10\_07 [AnthropicBeta](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) = "webhooks-2026-10-07"



WorkspaceID param.Opt[string] OptionalHeader parameter

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



type BetaManagedAgentsSessionEventUnion interface{…}

Union type for all event types in a session.

One of the following:



type BetaManagedAgentsUserMessageEvent struct { Type: "user.message"; ID; Content; ProcessedAt }

A user message event in the session conversation.



type BetaManagedAgentsUserInterruptEvent struct { Type: "user.interrupt"; ID; ProcessedAt; SessionThreadID }

An interrupt event that pauses agent execution and returns control to the user.

Type BetaManagedAgentsUserInterruptEventType

ID string

Unique identifier for this event.



ProcessedAt Time Optional

Timestamp when the interrupt was processed.

formatdate-time

SessionThreadID string Optional

If absent, interrupts every non-archived thread in a multiagent session (or the primary alone in a single-agent session). If present, interrupts only the named thread.



type BetaManagedAgentsUserToolConfirmationEvent struct { Type: "user.tool\_confirmation"; ID; Result; /\* 4 more \*/ }

A tool confirmation event that approves or denies a pending tool execution.

Type BetaManagedAgentsUserToolConfirmationEventType

ID string

Unique identifier for this event.



Result BetaManagedAgentsUserToolConfirmationEventResult

The confirmation result: 'allow' or 'deny'.

One of the following:

const BetaManagedAgentsUserToolConfirmationEventResultAllow BetaManagedAgentsUserToolConfirmationEventResult = "allow"

const BetaManagedAgentsUserToolConfirmationEventResultDeny BetaManagedAgentsUserToolConfirmationEventResult = "deny"

ToolUseID string

The id of the `agent.tool_use` or `agent.mcp_tool_use` event this result corresponds to, which can be found in the last `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list?version=2023-06-01) `stop_reason.event_ids` field.



DenyMessage string Optional

Optional message providing context for a 'deny' decision. Only allowed when result is 'deny'.

maxLength10000



ProcessedAt Time Optional

Timestamp when the confirmation was processed.

formatdate-time

SessionThreadID string Optional

Set by the server to the subagent thread this confirmation was routed to. Omitted when it was routed to the primary thread.



type BetaManagedAgentsUserCustomToolResultEvent struct { Type: "user.custom\_tool\_result"; ID; CustomToolUseID; /\* 4 more \*/ }

Event sent by the client providing the result of a custom tool execution.



type BetaManagedAgentsAgentCustomToolUseEvent struct { Type: "agent.custom\_tool\_use"; ID; Input; /\* 3 more \*/ }

Event emitted when the agent calls a custom tool. The session goes idle until the client sends a `user.custom_tool_result` event with the result. The client can send it as soon as this event arrives, without waiting for `session.status_idle`.

Type BetaManagedAgentsAgentCustomToolUseEventType

ID string

Unique identifier for this event.

Input map[string]any

Input parameters for the tool call.

Name string

Name of the custom tool being called.



ProcessedAt Time

Timestamp when this tool use was processed.

formatdate-time

SessionThreadID string Optional

When set, this event was cross-posted from a subagent's thread to surface its custom tool use on the primary thread's stream. Empty on the thread's own events. Informational only: the server routes the matching `user.custom_tool_result` by `custom_tool_use_id`, so clients do not send it back.



type BetaManagedAgentsAgentMessageEvent struct { Type: "agent.message"; ID; Content; ProcessedAt }

An agent response event in the session conversation.

Type BetaManagedAgentsAgentMessageEventType

ID string

Unique identifier for this event.



Content []BetaManagedAgentsAgentMessageEventContentUnion

Array of text blocks comprising the agent response.

One of the following:



type BetaManagedAgentsTextBlock struct { Type: "text"; Text }

Regular text content.

Type BetaManagedAgentsTextBlockType



Text string

The text content.

minLength1



type BetaManagedAgentsRedactedBlock struct { Type: "redacted" }

Placeholder for content withheld by Anthropic model policy.

Type BetaManagedAgentsRedactedBlockType



ProcessedAt Time

Timestamp when this response was generated.

formatdate-time



type BetaManagedAgentsAgentThinkingEvent struct { Type: "agent.thinking"; ID; ProcessedAt }

Indicates the agent is making forward progress via extended thinking. A progress signal, not a content carrier.

Type BetaManagedAgentsAgentThinkingEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when this thinking was produced.

formatdate-time



type BetaManagedAgentsAgentMCPToolUseEvent struct { Type: "agent.mcp\_tool\_use"; ID; Input; /\* 6 more \*/ }

Event emitted when the agent invokes a tool provided by an MCP server.



type BetaManagedAgentsAgentMCPToolResultEvent struct { Type: "agent.mcp\_tool\_result"; ID; MCPToolUseID; /\* 3 more \*/ }

Event representing the result of an MCP tool execution.



type BetaManagedAgentsAgentToolUseEvent struct { Type: "agent.tool\_use"; ID; Input; /\* 5 more \*/ }

Event emitted when the agent invokes a built-in agent tool.



type BetaManagedAgentsAgentToolResultEvent struct { Type: "agent.tool\_result"; ID; ProcessedAt; /\* 3 more \*/ }

Event representing the result of an agent tool execution.



type BetaManagedAgentsAgentThreadMessageReceivedEvent struct { Type: "agent.thread\_message\_received"; ID; Content; /\* 3 more \*/ }

Delivery event written to the target thread's input stream when an agent-to-agent message arrives.



type BetaManagedAgentsAgentThreadMessageSentEvent struct { Type: "agent.thread\_message\_sent"; ID; Content; /\* 3 more \*/ }

Observability event emitted to the sender's output stream when an agent-to-agent message is sent.



type BetaManagedAgentsAgentThreadContextCompactedEvent struct { Type: "agent.thread\_context\_compacted"; ID; ProcessedAt }

Indicates that context compaction (summarization) occurred during the session.

Type BetaManagedAgentsAgentThreadContextCompactedEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when compaction was processed.

formatdate-time



type BetaManagedAgentsSessionErrorEvent struct { Type: "session.error"; ID; Error; ProcessedAt }

An error event indicating a problem occurred during session execution.



type BetaManagedAgentsSessionStatusRescheduledEvent struct { Type: "session.status\_rescheduled"; ID; ProcessedAt }

Indicates the session is recovering from an error state and is rescheduled for execution.

Type BetaManagedAgentsSessionStatusRescheduledEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp of status change.

formatdate-time



type BetaManagedAgentsSessionStatusRunningEvent struct { Type: "session.status\_running"; ID; ProcessedAt }

Indicates the session is actively running and the agent is working.

Type BetaManagedAgentsSessionStatusRunningEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp of status change.

formatdate-time



type BetaManagedAgentsSessionStatusIdleEvent struct { Type: "session.status\_idle"; ID; ProcessedAt; /\* 2 more \*/ }

Indicates the agent has paused and is awaiting user input.



type BetaManagedAgentsSessionStatusTerminatedEvent struct { Type: "session.status\_terminated"; ID; ProcessedAt }

Indicates the session has terminated, either due to an error or completion.

Type BetaManagedAgentsSessionStatusTerminatedEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp of status change.

formatdate-time



type BetaManagedAgentsSessionThreadCreatedEvent struct { Type: "session.thread\_created"; ID; AgentName; /\* 3 more \*/ }

Emitted when a child thread is created. Written to the parent thread's output stream so clients observing the session see child creation.

Type BetaManagedAgentsSessionThreadCreatedEventType

ID string

Unique identifier for this event.

AgentName string

Name of the callable agent the thread runs.



ProcessedAt Time

Timestamp when the thread was created.

formatdate-time

SessionThreadID string

Public `sthr_` ID of the newly created thread.

WorkflowRunID string

Identifier of the workflow run that created the thread, or `null` for any other thread.



type BetaManagedAgentsSpanOutcomeEvaluationStartEvent struct { Type: "span.outcome\_evaluation\_start"; ID; Iteration; /\* 2 more \*/ }

Emitted when an outcome evaluation cycle begins.

Type BetaManagedAgentsSpanOutcomeEvaluationStartEventType

ID string

Unique identifier for this event.



Iteration int64

0-indexed revision cycle. 0 is the first evaluation; 1 is the re-evaluation after the first revision; etc.

formatint32

OutcomeID string

The `outc_` ID of the outcome being evaluated.



ProcessedAt Time

Timestamp when outcome evaluation started.

formatdate-time



type BetaManagedAgentsSpanOutcomeEvaluationEndEvent struct { Type: "span.outcome\_evaluation\_end"; ID; Explanation; /\* 6 more \*/ }

Emitted when an outcome evaluation cycle completes. Carries the verdict and aggregate token usage. A verdict of `needs_revision` means another evaluation cycle follows; `satisfied`, `max_iterations_reached`, `failed`, or `interrupted` are terminal — no further evaluation cycles follow.



type BetaManagedAgentsSpanModelRequestStartEvent struct { Type: "span.model\_request\_start"; ID; ProcessedAt }

Emitted when a model request is initiated by the agent.

Type BetaManagedAgentsSpanModelRequestStartEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when the model request started.

formatdate-time



type BetaManagedAgentsSpanModelRequestEndEvent struct { Type: "span.model\_request\_end"; ID; IsError; /\* 3 more \*/ }

Emitted when a model request completes.



type BetaManagedAgentsSpanOutcomeEvaluationOngoingEvent struct { Type: "span.outcome\_evaluation\_ongoing"; ID; Iteration; /\* 2 more \*/ }

Periodic heartbeat emitted while an outcome evaluation cycle is in progress. Distinguishes 'evaluation is actively running' from 'evaluation is stuck' between the corresponding `span.outcome_evaluation_start` and `span.outcome_evaluation_end` events.

Type BetaManagedAgentsSpanOutcomeEvaluationOngoingEventType

ID string

Unique identifier for this event.



Iteration int64

0-indexed revision cycle, matching the corresponding `span.outcome_evaluation_start`.

formatint32

OutcomeID string

The `outc_` ID of the outcome being evaluated.



ProcessedAt Time

Timestamp when this heartbeat was emitted.

formatdate-time



type BetaManagedAgentsUserDefineOutcomeEvent struct { Type: "user.define\_outcome"; ID; Description; /\* 4 more \*/ }

Echo of a `user.define_outcome` input event. Carries the server-generated `outcome_id` that subsequent `span.outcome_evaluation_*` events reference.



type BetaManagedAgentsSessionDeletedEvent struct { Type: "session.deleted"; ID; ProcessedAt }

Emitted when a session has been deleted. Terminates any active event stream — no further events will be emitted for this session.

Type BetaManagedAgentsSessionDeletedEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when the session was deleted.

formatdate-time



type BetaManagedAgentsSessionThreadStatusRunningEvent struct { Type: "session.thread\_status\_running"; ID; AgentName; /\* 2 more \*/ }

A session thread has begun executing. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

Type BetaManagedAgentsSessionThreadStatusRunningEventType

ID string

Unique identifier for this event.

AgentName string

Name of the agent the thread runs.



ProcessedAt Time

Timestamp of the status transition.

formatdate-time

SessionThreadID string

Public sthr\_ ID of the thread that started running.



type BetaManagedAgentsSessionThreadStatusIdleEvent struct { Type: "session.thread\_status\_idle"; ID; AgentName; /\* 4 more \*/ }

A session thread has yielded and is awaiting input. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.



type BetaManagedAgentsSessionThreadStatusTerminatedEvent struct { Type: "session.thread\_status\_terminated"; ID; AgentName; /\* 2 more \*/ }

A session thread has terminated and will accept no further input. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

Type BetaManagedAgentsSessionThreadStatusTerminatedEventType

ID string

Unique identifier for this event.

AgentName string

Name of the agent the thread runs.



ProcessedAt Time

Timestamp of the status transition.

formatdate-time

SessionThreadID string

Public sthr\_ ID of the thread that terminated.



type BetaManagedAgentsUserToolResultEvent struct { Type: "user.tool\_result"; ID; ToolUseID; /\* 4 more \*/ }

Event sent by the client providing the result of an agent-toolset tool execution. Only valid on `self_hosted` environments, where sandbox-routed tools are executed by the client rather than the server.



type BetaManagedAgentsSessionThreadStatusRescheduledEvent struct { Type: "session.thread\_status\_rescheduled"; ID; AgentName; /\* 2 more \*/ }

A session thread hit a transient error and is retrying automatically. Emitted on the thread's own stream and cross-posted to the primary stream for child threads.

Type BetaManagedAgentsSessionThreadStatusRescheduledEventType

ID string

Unique identifier for this event.

AgentName string

Name of the agent the thread runs.



ProcessedAt Time

Timestamp of the status transition.

formatdate-time

SessionThreadID string

Public sthr\_ ID of the thread that is retrying.



type BetaManagedAgentsSessionUpdatedEvent struct { Type: "session.updated"; ID; ProcessedAt; /\* 4 more \*/ }

Emitted when an UpdateSession request changed at least one field. Carries only the fields that changed; absent fields were not part of the update. The new configuration applies from the next turn.



type BetaManagedAgentsSystemMessageEvent struct { Type: "system.message"; ID; Content; ProcessedAt }

A mid-conversation system message event. Carries system-role content that is appended to the session as a `role: "system"` turn.

Type BetaManagedAgentsSystemMessageEventType

ID string

Unique identifier for this event.



Content [][BetaManagedAgentsSystemContentBlock](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

System content blocks. Text-only.

Type BetaManagedAgentsSystemContentBlockType



Text string

The text content.

minLength1



ProcessedAt Time Optional

Timestamp when this system message was processed.

formatdate-time



type BetaManagedAgentsSessionUsageEvent struct { Type: "session.usage"; ID; ProcessedAt; /\* 2 more \*/ }

Periodic snapshot of the session's cumulative usage and tracked list cost.

Type BetaManagedAgentsSessionUsageEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when the snapshot was taken.

formatdate-time



Usage [BetaManagedAgentsSessionUsageSnapshot](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

The session's cumulative usage at the snapshot time.



Budget [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

The session's configured budget at the snapshot time, or null when the session has no budget.

Type BetaManagedAgentsBudgetLimitType



MaxListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



type BetaManagedAgentsWorkflowRunCreatedEvent struct { Type: "workflow\_run.created"; ID; Description; /\* 4 more \*/ }

A workflow run was created. A workflow run is background work that the session's agent starts. Emitted once per run, before the run's other `workflow_run.*` events.

Type WorkflowRunCreated

ID string

Unique identifier for this event.

Description string

Description that the agent gave the run, passed on as written, or `null` if it gave none.

Name string

Name that the agent gave the run, passed on as written, or a name that the server assigned.



Phases [][BetaManagedAgentsWorkflowRunPhase](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

The phases that the run's plan declares, in the plan's order. Can be empty.

ID string

Unique identifier for the phase.

Description string

Description that the agent gave the phase, passed on as written, or `null` if it gave none.

Name string

Name that the agent gave the phase, passed on as written.



ProcessedAt Time

Timestamp when this event was processed.

formatdate-time

WorkflowRunID string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



type BetaManagedAgentsWorkflowRunStatusEndedEvent struct { Type: "workflow\_run.status\_ended"; ID; ProcessedAt; /\* 2 more \*/ }

A workflow run ended. Emitted once per run, as the last of the run's `workflow_run.*` events.



type BetaManagedAgentsWorkflowRunPhaseStartedEvent struct { Type: "workflow\_run.phase\_started"; ID; ProcessedAt; /\* 2 more \*/ }

A workflow run's plan entered a phase.

Type WorkflowRunPhaseStarted

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when this event was processed.

formatdate-time

WorkflowRunID string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.

WorkflowRunPhaseID string

Identifier of the phase, as in `phases` on the run's `workflow_run.created` event.



type BetaManagedAgentsWorkflowRunPhaseEndedEvent struct { Type: "workflow\_run.phase\_ended"; ID; PhaseStartedID; /\* 3 more \*/ }

A workflow run's plan left a phase, or the run's end closed it. Emitted once for every `workflow_run.phase_started` event, before the run's `workflow_run.status_ended` event. The event does not say whether the plan finished the phase's work, or why it left.

Type WorkflowRunPhaseEnded

ID string

Unique identifier for this event.

PhaseStartedID string

Identifier of the `workflow_run.phase_started` event that opened the phase.



ProcessedAt Time

Timestamp when this event was processed.

formatdate-time

WorkflowRunID string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.

WorkflowRunPhaseID string

Identifier of the phase, as in `phases` on the run's `workflow_run.created` event.



type BetaManagedAgentsWorkflowRunStatusRunningEvent struct { Type: "workflow\_run.status\_running"; ID; ProcessedAt; WorkflowRunID }

A workflow run is running. Emitted when the run starts to execute, and each time it resumes after being idle. A run that starts idle emits `workflow_run.status_idle` first.

Type WorkflowRunStatusRunning

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when this event was processed.

formatdate-time

WorkflowRunID string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



type BetaManagedAgentsWorkflowRunStatusIdleEvent struct { Type: "workflow\_run.status\_idle"; ID; ProcessedAt; WorkflowRunID }

A workflow run is idle. Emitted each time the run goes idle, whatever the cause. If the run ends while idle, no `workflow_run.status_running` comes between this event and its `workflow_run.status_ended`.

Type WorkflowRunStatusIdle

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when this event was processed.

formatdate-time

WorkflowRunID string

Identifier of the run. The same value is on all of the run's `workflow_run.*` events.



type BetaManagedAgentsWorkflowRunErrorEvent struct { Type: "workflow\_run.error"; ID; Error; /\* 2 more \*/ }

A workflow run met an error, or an error kept a run from being created. A run that ends with a `result.type` of `error` emits this event before its `workflow_run.status_ended`, with the same `error`.

Type WorkflowRunError

ID string

Unique identifier for this event.



Error [BetaManagedAgentsWorkflowRunErrorUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

Why the run did not finish, or was not created.

One of the following:



ProcessedAt Time

Timestamp when this event was processed.

formatdate-time

WorkflowRunID string

Identifier of the run that met the error, or `null` when the error kept a run from being created.

List Events

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Beta.Sessions.Events.List(
		context.TODO(),
		"sesn_011CZkZAtmR3yMPDzynEDxu7",
		anthropic.BetaSessionEventListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fsessions%2Fevents%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
