# Update Agent

client.Beta.Agents.Update(ctx, agentID, params) (\*[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01), error)

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/agents/update).

##### Parameters

agentID string⁠Path parameter

Unique identifier of the agent to update.



params BetaAgentUpdateParams



Description param.Opt[string] Optional

Description. Omit to preserve; send empty string or null to clear.

maxLength2048

ExecutionIdentity [BetaManagedAgentsExecutionIdentityParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Execution principal for runs of this agent. Full replacement. Omit to preserve; send null or `{"type": "service_account"}` to restore the default.



MCPServers [][BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

MCP servers. Full replacement. Omit to preserve; send empty array or `null` to clear. Names must be unique. Maximum 20. Every server must be referenced by an `mcp_toolset` in the agent's resulting `tools`; unreferenced servers are rejected. See the [MCP connector guide](https://platform.claude.com/docs/en/managed-agents/mcp-connector).

Type BetaManagedAgentsURLMCPServerParamsType



Name string

Unique name for this server, referenced by mcp\_toolset configurations. 1-255 characters.

minLength1

maxLength255



URL string

Endpoint URL for the MCP server.

maxLength2048

Metadata map[string]string Optional

Metadata patch. Set a key to a string to upsert it, or to null to delete it. Omit the field to preserve. The stored bag is limited to 16 keys (up to 64 chars each) with values up to 512 chars.



Model [BetaManagedAgentsModelConfigParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Model identifier. Accepts the [model string](https://platform.claude.com/docs/en/about-claude/models/overview), e.g. `claude-opus-5-5`, or a `model_config` object for additional configuration control. Omit to preserve. Cannot be cleared.



type BetaManagedAgentsModelConfigParams struct { ID; Effort; InferenceGeo; Speed }

An object that defines additional configuration control over model use



ID [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Effort BetaManagedAgentsModelConfigParamsEffortUnion Optional

How hard Claude works on each inference call. Accepts a bare level string (`"high"`) or `{"type": "high"}`. On create, omitting it resolves the per-model default; on update, omitting it leaves the stored value unchanged.

One of the following:



type BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevel string

How hard Claude works on each turn. Higher levels favor reasoning depth over latency. Not all models accept every level; invalid combinations are rejected at create time.

One of the following:

const BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevelLow BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevel = "low"

Low effort. Favors latency over reasoning depth.

const BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevelMedium BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevel = "medium"

Medium effort. Balances latency and reasoning depth.

const BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevelHigh BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevel = "high"

High effort. Favors reasoning depth.

const BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevelXhigh BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevel = "xhigh"

Extra-high effort. Not all models accept this level.

const BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevelMax BetaManagedAgentsModelConfigParamsEffortBetaManagedAgentsEffortLevel = "max"

Maximum effort. Favors reasoning depth over latency.



type BetaManagedAgentsEffortLow struct { Type: "low" }

Low effort. Favors latency over reasoning depth.

Type BetaManagedAgentsEffortLowType



type BetaManagedAgentsEffortMedium struct { Type: "medium" }

Medium effort. Balances latency and reasoning depth.

Type BetaManagedAgentsEffortMediumType



type BetaManagedAgentsEffortHigh struct { Type: "high" }

High effort. Favors reasoning depth.

Type BetaManagedAgentsEffortHighType



type BetaManagedAgentsEffortXhigh struct { Type: "xhigh" }

Extra-high effort. Not all models accept this level.

Type BetaManagedAgentsEffortXhighType



type BetaManagedAgentsEffortMax struct { Type: "max" }

Maximum effort. Favors reasoning depth over latency.

Type BetaManagedAgentsEffortMaxType

InferenceGeo string Optional

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo. On update, `model` is whole-object replacement — omitting inference\_geo clears it.



Speed BetaManagedAgentsModelConfigParamsSpeed Optional

Inference speed mode. Defaults to `standard`.

One of the following:

const BetaManagedAgentsModelConfigParamsSpeedStandard BetaManagedAgentsModelConfigParamsSpeed = "standard"

const BetaManagedAgentsModelConfigParamsSpeedFast BetaManagedAgentsModelConfigParamsSpeed = "fast"

Multiagent [BetaManagedAgentsMultiagentParamsUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Multiagent orchestration configuration. Full replacement. Omit to preserve; send null to clear.



Name param.Opt[string] Optional

Human-readable name. Must be non-empty. Omit to preserve. Cannot be cleared.

maxLength256



Skills [][BetaManagedAgentsSkillParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Skills. Full replacement. Omit to preserve; send empty array or null to clear.



type BetaManagedAgentsAnthropicSkillParams struct { Type: "anthropic"; SkillID; Version }

An Anthropic-managed skill.

Type BetaManagedAgentsAnthropicSkillParamsType



SkillID string

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



Version string Optional

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



type BetaManagedAgentsCustomSkillParams struct { Type: "custom"; SkillID; Version }

A user-created custom skill.

Type BetaManagedAgentsCustomSkillParamsType



SkillID string

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



Version string Optional

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



System param.Opt[string] Optional

System prompt. Omit to preserve; send empty string or null to clear.

maxLength100000



Tools []BetaAgentUpdateParamsToolUnion Optional

Tool configurations available to the agent. Full replacement. Omit to preserve; send empty array or null to clear. Maximum of 256 tools across all toolsets allowed.



type BetaManagedAgentsAgentToolset20260401Params struct { Type: "agent\_toolset\_20260401"; Configs; DefaultConfig }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.

Type BetaManagedAgentsAgentToolset20260401ParamsType



Configs [][BetaManagedAgentsAgentToolConfigParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Per-tool configuration overrides.

One of the following:



type BetaManagedAgentsBashToolConfigParams struct { Type: "bash"; Name; Enabled; PermissionPolicy }

Configuration override for the bash tool.



type BetaManagedAgentsEditToolConfigParams struct { Type: "edit"; Name; Enabled; PermissionPolicy }

Configuration override for the edit tool.



type BetaManagedAgentsReadToolConfigParams struct { Type: "read"; Name; Enabled; PermissionPolicy }

Configuration override for the read tool.



type BetaManagedAgentsWriteToolConfigParams struct { Type: "write"; Name; Enabled; PermissionPolicy }

Configuration override for the write tool.



type BetaManagedAgentsGlobToolConfigParams struct { Type: "glob"; Name; Enabled; PermissionPolicy }

Configuration override for the glob tool.



type BetaManagedAgentsGrepToolConfigParams struct { Type: "grep"; Name; Enabled; PermissionPolicy }

Configuration override for the grep tool.



type BetaManagedAgentsWebFetchToolConfigParams struct { Type: "web\_fetch"; Name; AllowedDomains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.



type BetaManagedAgentsWebSearchToolConfigParams struct { Type: "web\_search"; Name; AllowedDomains; /\* 4 more \*/ }

Configuration override for the web\_search tool.



DefaultConfig [BetaManagedAgentsAgentToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Default configuration applied to all tools in this set.

Enabled bool Optional

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.



PermissionPolicy BetaManagedAgentsAgentToolsetDefaultConfigParamsPermissionPolicyUnion Optional

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



type BetaManagedAgentsAlwaysAllowPolicy struct { Type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

Type BetaManagedAgentsAlwaysAllowPolicyType



type BetaManagedAgentsAlwaysAskPolicy struct { Type: "always\_ask" }

Tool calls require user confirmation before execution.

Type BetaManagedAgentsAlwaysAskPolicyType



type BetaManagedAgentsAutoPolicy struct { Type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

Type Auto



type BetaManagedAgentsMCPToolsetParams struct { Type: "mcp\_toolset"; MCPServerName; Configs; DefaultConfig }

Configuration for tools from an MCP server defined in `mcp_servers`.

Type BetaManagedAgentsMCPToolsetParamsType



MCPServerName string

Name of the MCP server. Must match a server name from the mcp\_servers array. 1-255 characters.

minLength1

maxLength255



Configs [][BetaManagedAgentsMCPToolConfigParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Per-tool configuration overrides.



Name string

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

Enabled bool Optional

Whether this tool is enabled. Overrides the `default_config` setting.



PermissionPolicy BetaManagedAgentsMCPToolConfigParamsPermissionPolicyUnion Optional

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



type BetaManagedAgentsAlwaysAllowPolicy struct { Type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

Type BetaManagedAgentsAlwaysAllowPolicyType



type BetaManagedAgentsAlwaysAskPolicy struct { Type: "always\_ask" }

Tool calls require user confirmation before execution.

Type BetaManagedAgentsAlwaysAskPolicyType



type BetaManagedAgentsAutoPolicy struct { Type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

Type Auto



DefaultConfig [BetaManagedAgentsMCPToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Default configuration for all tools from this server.

Enabled bool Optional

Whether tools are enabled by default. Defaults to true if not specified.



PermissionPolicy BetaManagedAgentsMCPToolsetDefaultConfigParamsPermissionPolicyUnion Optional

Default permission policy for tools from this server.

One of the following:



type BetaManagedAgentsAlwaysAllowPolicy struct { Type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

Type BetaManagedAgentsAlwaysAllowPolicyType



type BetaManagedAgentsAlwaysAskPolicy struct { Type: "always\_ask" }

Tool calls require user confirmation before execution.

Type BetaManagedAgentsAlwaysAskPolicyType



type BetaManagedAgentsAutoPolicy struct { Type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

Type Auto



type BetaManagedAgentsCustomToolParams struct { Type: "custom"; Description; InputSchema; Name }

A custom tool that is executed by the API client rather than the agent. When the agent calls this tool, an `agent.custom_tool_use` event is emitted and the session goes idle, waiting for the client to provide the result via a `user.custom_tool_result` event.

Type BetaManagedAgentsCustomToolParamsType



Description string

Description of what the tool does, shown to the agent to help it decide when to use the tool.

minLength1



InputSchema [BetaManagedAgentsCustomToolInputSchemaParam](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

JSON Schema defining the expected input parameters for the tool.

Type Object

Properties map[string]any Optional

Required []string Optional



Name string

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.

minLength1

maxLength128



Version param.Opt[int64] Optional

The agent's current version, used to prevent concurrent overwrites. Obtain this value from a create or retrieve response. Must be at least 1 if specified. When supplied, the request fails if it does not match the server's current version; omit to apply the update unconditionally.

formatint32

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

type BetaManagedAgentsAgent struct { Type: "agent"; ID; ArchivedAt; /\* 13 more \*/ }

A Managed Agents `agent`.

Type BetaManagedAgentsAgentType

ID string



ArchivedAt Time

When the agent was archived. Null if not archived.

formatdate-time



CreatedAt Time

A timestamp in RFC 3339 format

formatdate-time

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



type BetaManagedAgentsAWSRoleExecutionIdentity struct { Type: "aws\_role"; RoleARN }

An AWS IAM role principal as returned in API responses.

Type AWSRole

RoleARN string

The IAM role's ARN.



type BetaManagedAgentsServiceAccountExecutionIdentity struct { Type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

Type ServiceAccount



MCPServers [][BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Type BetaManagedAgentsMCPServerURLDefinitionType

Name string

URL string

Metadata map[string]string



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.



Multiagent [BetaManagedAgentsMultiagentUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:

Name string



Skills []BetaManagedAgentsAgentSkillUnion

One of the following:



type BetaManagedAgentsAnthropicSkill struct { Type: "anthropic"; SkillID; Version }

A resolved Anthropic-managed skill.

Type BetaManagedAgentsAnthropicSkillType

SkillID string

Version string



type BetaManagedAgentsCustomSkill struct { Type: "custom"; SkillID; Version }

A resolved user-created custom skill.

Type BetaManagedAgentsCustomSkillType

SkillID string

Version string

System string



Tools []BetaManagedAgentsAgentToolUnion

One of the following:



type BetaManagedAgentsAgentToolset20260401 struct { Type: "agent\_toolset\_20260401"; Configs; DefaultConfig }



type BetaManagedAgentsMCPToolset struct { Type: "mcp\_toolset"; Configs; DefaultConfig; MCPServerName }



type BetaManagedAgentsCustomTool struct { Type: "custom"; Description; InputSchema; Name }

A custom tool as returned in API responses.

Type BetaManagedAgentsCustomToolType

Description string



InputSchema [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

JSON Schema for custom tool input parameters.

Type Object

Properties map[string]any Optional

Required []string Optional

Name string



UpdatedAt Time

A timestamp in RFC 3339 format

formatdate-time



Version int64

The agent's current version. Starts at 1 and increments when the agent is modified.

formatint32

Update Agent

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
	betaManagedAgentsAgent, err := client.Beta.Agents.Update(
		context.TODO(),
		"agent_011CZkYpogX7uDKUyvBTophP",
		anthropic.BetaAgentUpdateParams{
			Description: anthropic.String("updated"),
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaManagedAgentsAgent.ID)
}
```

Response 200



```
{
  "id": "agent_011CZkYpogX7uDKUyvBTophP",
  "archived_at": null,
  "created_at": "2026-03-15T10:00:00Z",
  "description": "A general-purpose starter agent.",
  "execution_identity": {
    "type": "service_account"
  },
  "mcp_servers": [
    {
      "name": "example-mcp",
      "type": "url",
      "url": "https://example-server.modelcontextprotocol.io/sse"
    }
  ],
  "metadata": {
    "foo": "bar"
  },
  "model": {
    "id": "claude-opus-5-5",
    "effort": {
      "type": "low"
    },
    "inference_geo": "inference_geo",
    "speed": "standard"
  },
  "multiagent": null,
  "name": "My First Agent",
  "skills": [
    {
      "skill_id": "xlsx",
      "type": "anthropic",
      "version": "1"
    },
    {
      "skill_id": "skill_011CZkZFNu9hAbo3jZPRgTmx",
      "type": "custom",
      "version": "2"
    }
  ],
  "system": "You are a general-purpose agent that can research, write code, run commands, and use connected tools to complete the user's task end to end.",
  "tools": [
    {
      "configs": [],
      "default_config": {
        "enabled": true,
        "permission_policy": {
          "type": "always_ask"
        }
      },
      "type": "agent_toolset_20260401"
    }
  ],
  "type": "agent",
  "updated_at": "2026-03-15T10:00:00Z",
  "version": 1
}
```

##### Response examples

Response 200



```
{
  "id": "agent_011CZkYpogX7uDKUyvBTophP",
  "archived_at": null,
  "created_at": "2026-03-15T10:00:00Z",
  "description": "A general-purpose starter agent.",
  "execution_identity": {
    "type": "service_account"
  },
  "mcp_servers": [
    {
      "name": "example-mcp",
      "type": "url",
      "url": "https://example-server.modelcontextprotocol.io/sse"
    }
  ],
  "metadata": {
    "foo": "bar"
  },
  "model": {
    "id": "claude-opus-5-5",
    "effort": {
      "type": "low"
    },
    "inference_geo": "inference_geo",
    "speed": "standard"
  },
  "multiagent": null,
  "name": "My First Agent",
  "skills": [
    {
      "skill_id": "xlsx",
      "type": "anthropic",
      "version": "1"
    },
    {
      "skill_id": "skill_011CZkZFNu9hAbo3jZPRgTmx",
      "type": "custom",
      "version": "2"
    }
  ],
  "system": "You are a general-purpose agent that can research, write code, run commands, and use connected tools to complete the user's task end to end.",
  "tools": [
    {
      "configs": [],
      "default_config": {
        "enabled": true,
        "permission_policy": {
          "type": "always_ask"
        }
      },
      "type": "agent_toolset_20260401"
    }
  ],
  "type": "agent",
  "updated_at": "2026-03-15T10:00:00Z",
  "version": 1
}
```

Update Agent/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fagents%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
