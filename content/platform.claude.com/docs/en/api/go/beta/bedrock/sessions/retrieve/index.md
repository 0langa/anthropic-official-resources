---
title: Get Session (Amazon Bedrock)
url: https://platform.claude.com/docs/en/api/go/beta/bedrock/sessions/retrieve
---

# Get Session (Amazon Bedrock)

`client.Beta.Bedrock.Sessions.Get(ctx, sessionID, query) (*BetaManagedAgentsBedrockSession, error)`

**GET** `/anthropic/v1/sessions/{session_id}`

Get Session

## Parameters

- `sessionID string` (path parameter)

  Unique identifier of the session to retrieve.

- `query BetaBedrockSessionGetParams`

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

    - `const AnthropicBetaComputerUse2024_10_22 AnthropicBeta = "computer-use-2024-10-22"`

    - `const AnthropicBetaComputerUse2025_01_24 AnthropicBeta = "computer-use-2025-01-24"`

    - `const AnthropicBetaOutput128k2025_02_19 AnthropicBeta = "output-128k-2025-02-19"`

    - `const AnthropicBetaMCPClient2025_04_04 AnthropicBeta = "mcp-client-2025-04-04"`

    - `const AnthropicBetaMCPClient2025_11_20 AnthropicBeta = "mcp-client-2025-11-20"`

    - `const AnthropicBetaDevFullThinking2025_05_14 AnthropicBeta = "dev-full-thinking-2025-05-14"`

    - `const AnthropicBetaInterleavedThinking2025_05_14 AnthropicBeta = "interleaved-thinking-2025-05-14"`

    - `const AnthropicBetaCodeExecution2025_05_22 AnthropicBeta = "code-execution-2025-05-22"`

    - `const AnthropicBetaContext1m2025_08_07 AnthropicBeta = "context-1m-2025-08-07"`

    - `const AnthropicBetaContextManagement2025_06_27 AnthropicBeta = "context-management-2025-06-27"`

    - `const AnthropicBetaModelContextWindowExceeded2025_08_26 AnthropicBeta = "model-context-window-exceeded-2025-08-26"`

    - `const AnthropicBetaFastMode2026_02_01 AnthropicBeta = "fast-mode-2026-02-01"`

    - `const AnthropicBetaOutput300k2026_03_24 AnthropicBeta = "output-300k-2026-03-24"`

    - `const AnthropicBetaUserProfiles2026_03_24 AnthropicBeta = "user-profiles-2026-03-24"`

    - `const AnthropicBetaUserProfiles2026_08_18 AnthropicBeta = "user-profiles-2026-08-18"`

    - `const AnthropicBetaUserProfiles2026_09_04 AnthropicBeta = "user-profiles-2026-09-04"`

    - `const AnthropicBetaAdvisorTool2026_03_01 AnthropicBeta = "advisor-tool-2026-03-01"`

    - `const AnthropicBetaManagedAgents2026_04_01 AnthropicBeta = "managed-agents-2026-04-01"`

    - `const AnthropicBetaDreaming2026_04_21 AnthropicBeta = "dreaming-2026-04-21"`

    - `const AnthropicBetaThinkingTokenCount2026_05_13 AnthropicBeta = "thinking-token-count-2026-05-13"`

    - `const AnthropicBetaServerSideFallback2026_06_01 AnthropicBeta = "server-side-fallback-2026-06-01"`

    - `const AnthropicBetaServerSideFallback2026_07_01 AnthropicBeta = "server-side-fallback-2026-07-01"`

    - `const AnthropicBetaFallbackCredit2026_06_01 AnthropicBeta = "fallback-credit-2026-06-01"`

    - `const AnthropicBetaFallbackCredit2026_07_01 AnthropicBeta = "fallback-credit-2026-07-01"`

    - `const AnthropicBetaAgentMemory2026_07_22 AnthropicBeta = "agent-memory-2026-07-22"`

    - `const AnthropicBetaMidConversationToolChanges2026_07_01 AnthropicBeta = "mid-conversation-tool-changes-2026-07-01"`

    - `const AnthropicBetaCompact2026_01_12 AnthropicBeta = "compact-2026-01-12"`

    - `const AnthropicBetaComputerUse2025_11_24 AnthropicBeta = "computer-use-2025-11-24"`

    - `const AnthropicBetaMCPTunnels2026_06_22 AnthropicBeta = "mcp-tunnels-2026-06-22"`

    - `const AnthropicBetaStructuredOutputs2025_11_13 AnthropicBeta = "structured-outputs-2025-11-13"`

    - `const AnthropicBetaTaskBudgets2026_03_13 AnthropicBeta = "task-budgets-2026-03-13"`

    - `const AnthropicBetaThinkingDisplayUpdates2026_08_18 AnthropicBeta = "thinking-display-updates-2026-08-18"`

    - `const AnthropicBetaMidConversationOutputConfig2026_07_01 AnthropicBeta = "mid-conversation-output-config-2026-07-01"`

    - `const AnthropicBetaThinkingBindingControls2026_08_01 AnthropicBeta = "thinking-binding-controls-2026-08-01"`

    - `const AnthropicBetaMidConversationSystemClearAt2026_08_21 AnthropicBeta = "mid-conversation-system-clear-at-2026-08-21"`

    - `const AnthropicBetaCompact2026_09_04 AnthropicBeta = "compact-2026-09-04"`

    - `const AnthropicBetaInlineTools2026_09_15 AnthropicBeta = "inline-tools-2026-09-15"`

    - `const AnthropicBetaMCPClient2026_09_15 AnthropicBeta = "mcp-client-2026-09-15"`

    - `const AnthropicBetaCEPlugins2026_09_01 AnthropicBeta = "ce-plugins-2026-09-01"`

    - `const AnthropicBetaSpendLimitReads2026_09_26 AnthropicBeta = "spend-limit-reads-2026-09-26"`

    - `const AnthropicBetaTelemetryDestinations2026_08_11 AnthropicBeta = "telemetry-destinations-2026-08-11"`

    - `const AnthropicBetaWebhooks2026_10_07 AnthropicBeta = "webhooks-2026-10-07"`

    - `const AnthropicBetaAdminUserSignOut2026_10_08 AnthropicBeta = "admin-user-sign-out-2026-10-08"`

    - `const AnthropicBetaMessageThreads2026_08_12 AnthropicBeta = "message-threads-2026-08-12"`

    - `const AnthropicBetaAnalyticsUsageCost2026_08_24 AnthropicBeta = "analytics-usage-cost-2026-08-24"`

    - `const AnthropicBetaExperimentalClaudeTag2026_10_21 AnthropicBeta = "experimental-claude-tag-2026-10-21"`

    - `const AnthropicBetaAdminIPAllowlist2026_10_22 AnthropicBeta = "admin-ip-allowlist-2026-10-22"`

    - `const AnthropicBetaCEClaudeCodeManagedSettings2026_10_06 AnthropicBeta = "ce-claude-code-managed-settings-2026-10-06"`

    - `const AnthropicBetaCEConnectors2026_09_16 AnthropicBeta = "ce-connectors-2026-09-16"`

    - `const AnthropicBetaCEProjectTags2026_10_09 AnthropicBeta = "ce-project-tags-2026-10-09"`

    - `const AnthropicBetaEfs2026_10_01 AnthropicBeta = "efs-2026-10-01"`

    - `const AnthropicBetaGoogleManagedDataControls2026_09_01 AnthropicBeta = "google-managed-data-controls-2026-09-01"`

    - `const AnthropicBetaMCPClient2026_11_21 AnthropicBeta = "mcp-client-2026-11-21"`

    - `const AnthropicBetaPlatformEFSAttestation2026_11_05 AnthropicBeta = "platform-efs-attestation-2026-11-05"`

    - `const AnthropicBetaResumption2026_10_08 AnthropicBeta = "resumption-2026-10-08"`

    - `const AnthropicBetaThinkingDisplayTitles2026_12_01 AnthropicBeta = "thinking-display-titles-2026-12-01"`

    - `const AnthropicBetaUserProfilesBilling2026_10_01 AnthropicBeta = "user-profiles-billing-2026-10-01"`

## Returns

- `type BetaManagedAgentsBedrockSession`

  A Managed Agents `session` on Amazon Bedrock.

  - `Type Session`

  - `ID string`

    Unique identifier of the session.

    maxLength: 64, pattern: ^sesn_(local_)?01[1-9A-HJ-NP-Za-km-z]{22,}$

  - `Agent BetaManagedAgentsBedrockSessionAgent`

    The session's copy of its agent.

    - `Type Agent`

    - `ID string`

      Unique identifier of the agent.

    - `Description string`

      Description of what the agent does. Null if unset.

    - `MCPServers []BetaManagedAgentsGatewayMCPServerUnion`

      MCP servers the agent connects to.

      - `type BetaManagedAgentsAWSAgentCoreGatewayMCPServer`

        MCP server connection through an Amazon Bedrock AgentCore gateway as returned in API responses.

        - `Type AWSAgentcoreGateway`

        - `GatewayARN string`

          ARN of the gateway.

        - `Name string`

          Unique name of this server, referenced by mcp_toolset configurations.

    - `Model BetaManagedAgentsModelConfig`

      Model the agent uses.

      - `ID BetaManagedAgentsModel`

        The model that will power your agent.

        See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

        - `const BetaManagedAgentsModelClaudeOpus5_6 BetaManagedAgentsModel = "claude-opus-5-6"`

          Powerful intelligence for coding, knowledge work, and long-running agents

        - `const BetaManagedAgentsModelClaudeSonnet5_6 BetaManagedAgentsModel = "claude-sonnet-5-6"`

          Efficient model for coding and agents

        - `const BetaManagedAgentsModelClaudeFable5_2 BetaManagedAgentsModel = "claude-fable-5-2"`

          Built for the most ambitious work in coding, enterprise workflows, and the sciences

        - `const BetaManagedAgentsModelClaudeHaiku5_5 BetaManagedAgentsModel = "claude-haiku-5-5"`

          Fastest model for high-volume, real-time tasks

        - `const BetaManagedAgentsModelClaudeSonnet5_5 BetaManagedAgentsModel = "claude-sonnet-5-5"`

          Efficient model for coding and agents

        - `const BetaManagedAgentsModelClaudeOpus5_5 BetaManagedAgentsModel = "claude-opus-5-5"`

          Powerful intelligence for coding, knowledge work, and long-running agents

        - `const BetaManagedAgentsModelClaudeFable5_1 BetaManagedAgentsModel = "claude-fable-5-1"`

          Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

        - `const BetaManagedAgentsModelClaudeSonnet5 BetaManagedAgentsModel = "claude-sonnet-5"`

          Efficient model for coding and agents

        - `const BetaManagedAgentsModelClaudeFable5 BetaManagedAgentsModel = "claude-fable-5"`

          Next generation of intelligence for the hardest knowledge work and coding problems

        - `const BetaManagedAgentsModelClaudeOpus5 BetaManagedAgentsModel = "claude-opus-5"`

          Powerful intelligence for long-running agents and coding

        - `const BetaManagedAgentsModelClaudeOpus4_8 BetaManagedAgentsModel = "claude-opus-4-8"`

          Powerful intelligence for long-running agents and coding

        - `const BetaManagedAgentsModelClaudeOpus4_7 BetaManagedAgentsModel = "claude-opus-4-7"`

          Powerful intelligence for long-running agents and coding

        - `const BetaManagedAgentsModelClaudeOpus4_6 BetaManagedAgentsModel = "claude-opus-4-6"`

          Powerful intelligence for long-running agents and coding

        - `const BetaManagedAgentsModelClaudeSonnet4_6 BetaManagedAgentsModel = "claude-sonnet-4-6"`

          Best combination of speed and intelligence

        - `const BetaManagedAgentsModelClaudeHaiku4_5 BetaManagedAgentsModel = "claude-haiku-4-5"`

        - `const BetaManagedAgentsModelClaudeHaiku4_5_20251001 BetaManagedAgentsModel = "claude-haiku-4-5-20251001"`

        - `const BetaManagedAgentsModelClaudeOpus4_5 BetaManagedAgentsModel = "claude-opus-4-5"`

          **Deprecated**: Will reach end-of-life on January 22, 2027. Please migrate to claude-opus-5-5. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.

          Powerful intelligence for long-running agents and coding

        - `const BetaManagedAgentsModelClaudeOpus4_5_20251101 BetaManagedAgentsModel = "claude-opus-4-5-20251101"`

          **Deprecated**: Will reach end-of-life on January 22, 2027. Please migrate to claude-opus-5-5. Visit https://docs.anthropic.com/en/docs/resources/model-deprecations for more information.

          Powerful intelligence for long-running agents and coding

      - `Effort BetaManagedAgentsModelConfigEffortUnion Optional`

        How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.

        - `type BetaManagedAgentsEffortLow`

          Low effort. Favors latency over reasoning depth.

          - `Type Low`

        - `type BetaManagedAgentsEffortMedium`

          Medium effort. Balances latency and reasoning depth.

          - `Type Medium`

        - `type BetaManagedAgentsEffortHigh`

          High effort. Favors reasoning depth.

          - `Type High`

        - `type BetaManagedAgentsEffortXhigh`

          Extra-high effort. Not all models accept this level.

          - `Type Xhigh`

        - `type BetaManagedAgentsEffortMax`

          Maximum effort. Favors reasoning depth over latency.

          - `Type Max`

      - `InferenceGeo string Optional`

        Geographic region for model inference. When unset, requests fall through to the workspace's default_inference_geo.

      - `Speed BetaManagedAgentsModelConfigSpeed Optional`

        Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time.

        - `const BetaManagedAgentsModelConfigSpeedStandard BetaManagedAgentsModelConfigSpeed = "standard"`

        - `const BetaManagedAgentsModelConfigSpeedFast BetaManagedAgentsModelConfigSpeed = "fast"`

    - `Multiagent BetaManagedAgentsBedrockSessionMultiagentUnion`

      Resolved multiagent orchestration configuration. Null when the agent is single-threaded.

      - `type BetaManagedAgentsBedrockSessionMultiagentCoordinator`

        Resolved coordinator topology with full agent definitions for each roster member.

        - `Type Coordinator`

        - `Agents []BetaManagedAgentsBedrockSessionRosterEntryUnion`

          Full `agent` definitions the coordinator may spawn as session threads.

          - `type BetaManagedAgentsBedrockSessionThreadAgent`

            Resolved `agent` definition for a single `session_thread` on Amazon Bedrock. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from the session's `agent`.

            - `Type Agent`

            - `ID string`

              Unique identifier of the agent.

            - `Description string`

              Description of what the agent does. Null if unset.

            - `MCPServers []BetaManagedAgentsGatewayMCPServerUnion`

              MCP servers the agent connects to.

              - `type BetaManagedAgentsAWSAgentCoreGatewayMCPServer`

                MCP server connection through an Amazon Bedrock AgentCore gateway as returned in API responses.

            - `Model BetaManagedAgentsModelConfig`

              Model the agent uses.

            - `Name string`

              Human-readable name of the agent.

            - `Skills []BetaManagedAgentsSandboxSkillUnion`

              Folders of skills available to the agent, with `{session_id}` filled in.

              - `type BetaManagedAgentsSandboxPathSkill`

                A folder in the session's sandbox that contains skills, as returned in API responses.

                - `Type SandboxPath`

                - `Path string`

                  Absolute path of the folder.

              - `type BetaManagedAgentsS3MountSkill`

                An S3 folder that contains skills, as returned in API responses.

                - `Type S3Mount`

                - `MountPath string`

                  Where the folder is mounted in the sandbox.

                - `Region string`

                  AWS Region of the bucket.

                - `S3URI string`

                  The S3 folder, with exactly one trailing `/`. `{session_id}` is returned as written.

            - `System string`

              System prompt. Null if unset.

            - `Tools []BetaManagedAgentsBedrockAgentToolUnion`

              Tool configurations available to the agent.

              - `type BetaManagedAgentsAgentToolset20260401`

                - `Type AgentToolset20260401`

                - `Configs []BetaManagedAgentsAgentToolConfigUnion`

                  - `type BetaManagedAgentsBashToolConfig`

                    Configuration for the bash tool.

                    - `Type Bash`

                    - `Enabled bool`

                    - `Name Bash`

                    - `PermissionPolicy BetaManagedAgentsBashToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                        - `Type AlwaysAllow`

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                        - `Type AlwaysAsk`

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                        - `Type Auto`

                  - `type BetaManagedAgentsEditToolConfig`

                    Configuration for the edit tool.

                    - `Type Edit`

                    - `Enabled bool`

                    - `Name Edit`

                    - `PermissionPolicy BetaManagedAgentsEditToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                  - `type BetaManagedAgentsReadToolConfig`

                    Configuration for the read tool.

                    - `Type Read`

                    - `Enabled bool`

                    - `Name Read`

                    - `PermissionPolicy BetaManagedAgentsReadToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                  - `type BetaManagedAgentsWriteToolConfig`

                    Configuration for the write tool.

                    - `Type Write`

                    - `Enabled bool`

                    - `Name Write`

                    - `PermissionPolicy BetaManagedAgentsWriteToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                  - `type BetaManagedAgentsGlobToolConfig`

                    Configuration for the glob tool.

                    - `Type Glob`

                    - `Enabled bool`

                    - `Name Glob`

                    - `PermissionPolicy BetaManagedAgentsGlobToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                  - `type BetaManagedAgentsGrepToolConfig`

                    Configuration for the grep tool.

                    - `Type Grep`

                    - `Enabled bool`

                    - `Name Grep`

                    - `PermissionPolicy BetaManagedAgentsGrepToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                  - `type BetaManagedAgentsWebFetchToolConfig`

                    Configuration for the web_fetch tool.

                    - `Type WebFetch`

                    - `Enabled bool`

                    - `Name WebFetch`

                    - `PermissionPolicy BetaManagedAgentsWebFetchToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                    - `URLSources BetaManagedAgentsWebFetchURLSources`

                      Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.

                      - `ClientToolResults BetaManagedAgentsWebFetchURLSourceToolFilterUnion`

                        Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

                        - `type BetaManagedAgentsWebFetchURLSourceAll`

                          Every URL from this source may be fetched. This is the default.

                          - `Type All`

                        - `type BetaManagedAgentsWebFetchURLSourceNone`

                          This source contributes no URLs that may be fetched.

                          - `Type None`

                        - `type BetaManagedAgentsWebFetchURLSourceOnly`

                          Only the named tools' results contribute URLs that may be fetched.

                          - `Type Only`

                          - `Tools []BetaManagedAgentsWebFetchURLSourceToolReference`

                            The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

                            - `Type ToolReference`

                              Must be "tool_reference".

                            - `Name string`

                              Name of the tool. Compared exactly, so upper and lower case letters are different.

                              minLength: 1, maxLength: 128

                        - `type BetaManagedAgentsWebFetchURLSourceExcept`

                          Every tool's results contribute URLs that may be fetched, except the named tools' results.

                          - `Type Except`

                          - `Tools []BetaManagedAgentsWebFetchURLSourceToolReference`

                            The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

                            - `Type ToolReference`

                              Must be "tool_reference".

                            - `Name string`

                              Name of the tool. Compared exactly, so upper and lower case letters are different.

                              minLength: 1, maxLength: 128

                      - `ServerToolResults BetaManagedAgentsWebFetchURLSourceToolFilterUnion`

                        Which of the web_search and web_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

                      - `UserInput BetaManagedAgentsWebFetchURLSourceUserInputUnion`

                        Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.

                        - `type BetaManagedAgentsWebFetchURLSourceAll`

                          Every URL from this source may be fetched. This is the default.

                        - `type BetaManagedAgentsWebFetchURLSourceNone`

                          This source contributes no URLs that may be fetched.

                    - `AllowedDomains []string Optional`

                    - `BlockedDomains []string Optional`

                    - `MaxContentTokens int64 Optional`

                      format: int32

                  - `type BetaManagedAgentsWebSearchToolConfig`

                    Configuration for the web_search tool.

                    - `Type WebSearch`

                    - `Enabled bool`

                    - `Name WebSearch`

                    - `PermissionPolicy BetaManagedAgentsWebSearchToolConfigPermissionPolicyUnion`

                      Permission policy for tool execution.

                      - `type BetaManagedAgentsAlwaysAllowPolicy`

                        Tool calls are automatically approved without user confirmation.

                      - `type BetaManagedAgentsAlwaysAskPolicy`

                        Tool calls require user confirmation before execution.

                      - `type BetaManagedAgentsAutoPolicy`

                        The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                    - `AllowedDomains []string Optional`

                    - `BlockedDomains []string Optional`

                    - `UserLocation BetaManagedAgentsUserLocation Optional`

                      Approximate user location for search result localization.

                      - `Type Approximate`

                        Location precision. Only "approximate" is supported.

                      - `City string Optional`

                        City name.

                        minLength: 1, maxLength: 255

                      - `Country string Optional`

                        Two-letter ISO 3166-1 country code, uppercase.

                        pattern: ^[A-Z]{2}$

                      - `Region string Optional`

                        Region or state name.

                        minLength: 1, maxLength: 255

                      - `Timezone string Optional`

                        IANA timezone identifier, e.g. "America/Los_Angeles".

                        minLength: 1, maxLength: 255

                - `DefaultConfig BetaManagedAgentsAgentToolsetDefaultConfig`

                  Resolved default configuration for agent tools.

                  - `Enabled bool`

                  - `PermissionPolicy BetaManagedAgentsAgentToolsetDefaultConfigPermissionPolicyUnion`

                    Permission policy for tool execution.

                    - `type BetaManagedAgentsAlwaysAllowPolicy`

                      Tool calls are automatically approved without user confirmation.

                    - `type BetaManagedAgentsAlwaysAskPolicy`

                      Tool calls require user confirmation before execution.

                    - `type BetaManagedAgentsAutoPolicy`

                      The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

              - `type BetaManagedAgentsMCPToolset`

                - `Type MCPToolset`

                - `Configs []BetaManagedAgentsMCPToolConfig`

                  - `Enabled bool`

                  - `Name string`

                  - `PermissionPolicy BetaManagedAgentsMCPToolConfigPermissionPolicyUnion`

                    Permission policy for tool execution.

                    - `type BetaManagedAgentsAlwaysAllowPolicy`

                      Tool calls are automatically approved without user confirmation.

                    - `type BetaManagedAgentsAlwaysAskPolicy`

                      Tool calls require user confirmation before execution.

                    - `type BetaManagedAgentsAutoPolicy`

                      The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                - `DefaultConfig BetaManagedAgentsMCPToolsetDefaultConfig`

                  Resolved default configuration for all tools from an MCP server.

                  - `Enabled bool`

                  - `PermissionPolicy BetaManagedAgentsMCPToolsetDefaultConfigPermissionPolicyUnion`

                    Permission policy for tool execution.

                    - `type BetaManagedAgentsAlwaysAllowPolicy`

                      Tool calls are automatically approved without user confirmation.

                    - `type BetaManagedAgentsAlwaysAskPolicy`

                      Tool calls require user confirmation before execution.

                    - `type BetaManagedAgentsAutoPolicy`

                      The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                - `MCPServerName string`

              - `type BetaManagedAgentsCustomTool`

                A custom tool as returned in API responses.

                - `Type Custom`

                - `Description string`

                - `InputSchema BetaManagedAgentsCustomToolInputSchema`

                  JSON Schema for custom tool input parameters.

                  - `Type Object`

                  - `Properties map[string]any Optional`

                  - `Required []string Optional`

                - `Name string`

                - `PermissionPolicy BetaManagedAgentsCustomToolPermissionPolicyUnion Optional`

                  Permission policy for this tool. Can be absent when none was set, which means always_allow.

                  - `type BetaManagedAgentsAlwaysAllowPolicy`

                    Tool calls are automatically approved without user confirmation.

                  - `type BetaManagedAgentsAlwaysAskPolicy`

                    Tool calls require user confirmation before execution.

                  - `type BetaManagedAgentsAutoPolicy`

                    The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

              - `type BetaManagedAgentsMemoryToolset20261030`

                The memory toolset of an agent, with every default filled in.

                - `Type MemoryToolset20261030`

                - `Configs []BetaManagedAgentsMemoryToolConfig`

                  The entries the request sent, in its order. Empty if it sent none.

                  - `Type BetaManagedAgentsMemoryToolName`

                    The same value as `name`.

                    - `const BetaManagedAgentsMemoryToolNameMemoryList BetaManagedAgentsMemoryToolName = "memory_list"`

                    - `const BetaManagedAgentsMemoryToolNameMemoryRead BetaManagedAgentsMemoryToolName = "memory_read"`

                    - `const BetaManagedAgentsMemoryToolNameMemorySearch BetaManagedAgentsMemoryToolName = "memory_search"`

                    - `const BetaManagedAgentsMemoryToolNameMemoryWrite BetaManagedAgentsMemoryToolName = "memory_write"`

                    - `const BetaManagedAgentsMemoryToolNameMemoryStrReplace BetaManagedAgentsMemoryToolName = "memory_str_replace"`

                    - `const BetaManagedAgentsMemoryToolNameMemoryAppend BetaManagedAgentsMemoryToolName = "memory_append"`

                    - `const BetaManagedAgentsMemoryToolNameMemoryDelete BetaManagedAgentsMemoryToolName = "memory_delete"`

                  - `Enabled bool`

                  - `Name BetaManagedAgentsMemoryToolName`

                    Memory tool identifier. `memory_list`, `memory_read` and `memory_search` read. `memory_write`, `memory_str_replace`, `memory_append` and `memory_delete` write.

                  - `PermissionPolicy BetaManagedAgentsMemoryToolConfigPermissionPolicyUnion`

                    Permission policy for tool execution.

                    - `type BetaManagedAgentsAlwaysAllowPolicy`

                      Tool calls are automatically approved without user confirmation.

                    - `type BetaManagedAgentsAlwaysAskPolicy`

                      Tool calls require user confirmation before execution.

                    - `type BetaManagedAgentsAutoPolicy`

                      The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask, or for some causes to deny, for example when the organization is out of credits or has reached a spend limit.

                - `DefaultConfig BetaManagedAgentsAgentToolsetDefaultConfig`

                  Resolved default configuration for agent tools.

            - `Version int64`

              Version of the agent the snapshot was taken from.

              format: int32

    - `Name string`

      Human-readable name of the agent.

    - `Skills []BetaManagedAgentsSandboxSkillUnion`

      Folders of skills available to the agent, with `{session_id}` filled in.

      - `type BetaManagedAgentsSandboxPathSkill`

        A folder in the session's sandbox that contains skills, as returned in API responses.

      - `type BetaManagedAgentsS3MountSkill`

        An S3 folder that contains skills, as returned in API responses.

    - `System string`

      System prompt. Null if unset.

    - `Tools []BetaManagedAgentsBedrockAgentToolUnion`

      Tool configurations available to the agent.

      - `type BetaManagedAgentsAgentToolset20260401`

      - `type BetaManagedAgentsMCPToolset`

      - `type BetaManagedAgentsCustomTool`

        A custom tool as returned in API responses.

      - `type BetaManagedAgentsMemoryToolset20261030`

        The memory toolset of an agent, with every default filled in.

    - `Version int64`

      Version of the agent the session was created from.

      format: int32

  - `ArchivedAt Time`

    When the session was archived. Null if not archived.

    format: date-time

  - `Budget BetaManagedAgentsBudgetLimit`

    The session's enforced spend ceiling, or null when no budget is set. The field can also be absent: read that as no budget.

    - `Type Limit`

    - `MaxListCost BetaMonetaryAmount`

      Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

      - `Amount string`

        Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

        maxLength: 19, pattern: ^(0|[1-9]\d*)$

      - `Currency BetaCurrency`

        Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.

  - `CreatedAt Time`

    When the session was created.

    format: date-time

  - `CreatedBy BetaManagedAgentsCallerIdentityUnion`

    The caller that created the session. Null when no creator was recorded.

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

      - `Type PersonActor`

      - `Issuer string`

        The person's identity provider.

        maxLength: 512

      - `Subject string`

        The person's subject at that identity provider.

        maxLength: 1024

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

      - `Type RoleActor`

      - `ARN string`

        The IAM role's ARN.

        maxLength: 768

      - `RoleID string`

        The IAM role's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

      - `Type IAMUserActor`

      - `ARN string`

        The IAM user's ARN at the time of the request. Renaming the user changes its ARN and not its ID.

        maxLength: 768

      - `IAMUserID string`

        The IAM user's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

      - `Type RootUserActor`

      - `ARN string`

        The root user's ARN.

        maxLength: 768

  - `EnvironmentID string`

    ARN of the sandbox where the session's built-in tools run.

  - `Metadata map[string]string`

    Arbitrary key-value metadata.

  - `OutcomeEvaluations []BetaManagedAgentsOutcomeEvaluationResource`

    Per-outcome evaluation state. Amazon Bedrock does not support outcomes, so the list is empty unless the session already holds one.

    - `Type OutcomeEvaluation`

    - `CompletedAt Time`

      When the outcome reached a terminal result. Null while `pending`/`running`/`evaluating`.

      format: date-time

    - `Description string`

      What the agent should produce.

    - `Explanation string`

      Grader's verdict text from the most recent evaluation. For `satisfied`, explains why criteria are met; for `needs_revision` (intermediate), what's missing; for `failed`, why unrecoverable.

    - `Iteration int64`

      0-indexed revision cycle the outcome is currently on.

      format: int32

    - `OutcomeID string`

      Server-generated outc_ ID for this outcome.

    - `Result string`

      Current evaluation state. `pending` before the agent begins work; `running` while producing or revising; `evaluating` while the grader scores; `satisfied`/`max_iterations_reached`/`failed`/`interrupted` are terminal.

  - `ResourceARN string`

    ARN of the session itself, not of an IAM role. It never changes. Null for a session that was created without one.

    maxLength: 512

  - `Resources []BetaManagedAgentsBedrockSessionResourceUnion`

    Resources of the session's sandbox. They cannot be changed after the session is created.

    - `type BetaManagedAgentsBedrockMemoryStoreResource`

      A memory store attached to an agent session on Amazon Bedrock. `name` and `description` are copied from the memory store when the session is created.

      - `Type MemoryStore`

      - `ID string`

        Unique identifier of the resource.

        pattern: ^sesrsc_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `Access BetaManagedAgentsBedrockMemoryStoreResourceAccess`

        Access mode for the store. `read_write` if the request didn't set it.

        - `const BetaManagedAgentsBedrockMemoryStoreResourceAccessReadWrite BetaManagedAgentsBedrockMemoryStoreResourceAccess = "read_write"`

        - `const BetaManagedAgentsBedrockMemoryStoreResourceAccessReadOnly BetaManagedAgentsBedrockMemoryStoreResourceAccess = "read_only"`

      - `CreatedAt Time`

        When the resource was created.

        format: date-time

      - `Description string`

        Description of the memory store when the session was created. Empty string when the store has none.

      - `Instructions string`

        Per-attachment guidance for the agent on how to use this store. Null if unset.

      - `MemoryStoreID string`

        ID of the attached memory store (`memstore_...`).

      - `Name string`

        Display name of the memory store when the session was created.

      - `UpdatedAt Time`

        When the resource was last updated.

        format: date-time

    - `type BetaManagedAgentsS3MountResource`

      An S3 folder mounted into the session's sandbox.

      - `Type S3Mount`

      - `ID string`

        Unique identifier of the resource.

        pattern: ^sesrsc_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `CreatedAt Time`

        When the resource was created.

        format: date-time

      - `Description string`

        What the folder holds. Null if unset.

      - `Instructions string`

        How the agent should use the folder. Null if unset.

      - `IsOutput bool`

        Whether the agent writes finished work here.

      - `MountAs BetaManagedAgentsS3MountResourceMountAs`

        The mode the folder is mounted in each time the sandbox starts, as set when the session was created. It does not report the folder's current mode.

        - `const BetaManagedAgentsS3MountResourceMountAsReadWrite BetaManagedAgentsS3MountResourceMountAs = "read_write"`

        - `const BetaManagedAgentsS3MountResourceMountAsReadOnly BetaManagedAgentsS3MountResourceMountAs = "read_only"`

      - `MountPath string`

        Where the folder is mounted in the sandbox.

      - `Region string`

        AWS Region of the bucket.

      - `S3URI string`

        The S3 folder, with `{session_id}` filled in and exactly one trailing `/`.

      - `UpdatedAt Time`

        When the resource was last updated.

        format: date-time

    - `type BetaManagedAgentsS3ObjectResource`

      One S3 object copied into the session's sandbox.

      - `Type S3Object`

      - `ID string`

        Unique identifier of the resource.

        pattern: ^sesrsc_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `CreatedAt Time`

        When the resource was created.

        format: date-time

      - `Description string`

        What the file holds. Null if unset.

      - `Instructions string`

        How the agent should use the file. Null if unset.

      - `MountPath string`

        Full path of the copied file in the sandbox.

      - `Region string`

        AWS Region of the bucket.

      - `S3URI string`

        The S3 object, with `{session_id}` filled in.

      - `UpdatedAt Time`

        When the resource was last updated.

        format: date-time

    - `type BetaManagedAgentsSandboxPathResource`

      A folder or file that the session's sandbox already holds.

      - `Type SandboxPath`

      - `ID string`

        Unique identifier of the resource.

        pattern: ^sesrsc_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `CreatedAt Time`

        When the resource was created.

        format: date-time

      - `Description string`

        What the path holds. Null if unset.

      - `Instructions string`

        How the agent should use the path. Null if unset.

      - `IsOutput bool`

        Whether the agent writes finished work here.

      - `Path string`

        Absolute path of the folder or file.

      - `UpdatedAt Time`

        When the resource was last updated.

        format: date-time

  - `Stats BetaManagedAgentsSessionStats`

    Timing statistics for the session.

    - `ActiveSeconds float64 Optional`

      Cumulative time in seconds the session spent in `running` status. Excludes idle time.

      format: double

    - `DurationSeconds float64 Optional`

      Elapsed time since session creation in seconds. For terminated sessions, frozen at the final update.

      format: double

  - `Status BetaManagedAgentsBedrockSessionStatus`

    Current status of the session.

    - `const BetaManagedAgentsBedrockSessionStatusRescheduling BetaManagedAgentsBedrockSessionStatus = "rescheduling"`

      Transient error occurred, retrying automatically.

    - `const BetaManagedAgentsBedrockSessionStatusRunning BetaManagedAgentsBedrockSessionStatus = "running"`

      Agent is actively executing.

    - `const BetaManagedAgentsBedrockSessionStatusIdle BetaManagedAgentsBedrockSessionStatus = "idle"`

      Agent is waiting for input, including user messages or tool confirmations. Sessions start in idle.

    - `const BetaManagedAgentsBedrockSessionStatusTerminated BetaManagedAgentsBedrockSessionStatus = "terminated"`

      Session has ended, either due to an error or completion.

  - `Title string`

    Human-readable session title. Null until set.

  - `UpdatedAt Time`

    When the session was last updated.

    format: date-time

  - `Usage BetaManagedAgentsSessionUsage`

    Cumulative token usage for the session.

    - `ActiveSeconds float64 Optional`

      Cumulative time in seconds during which the session had at least one thread in running status. Overlapping activity from concurrent threads is counted once, unlike `stats.active_seconds`, which sums each thread's own active time. This is the duration the session's runtime cost is priced on.

      format: double

    - `CacheCreation BetaManagedAgentsCacheCreationUsage Optional`

      Tokens used to create prompt cache entries, broken down by cache TTL.

      - `Ephemeral1hInputTokens int64 Optional`

        Tokens used to create 1-hour ephemeral cache entries.

        format: int64

      - `Ephemeral5mInputTokens int64 Optional`

        Tokens used to create 5-minute ephemeral cache entries.

        format: int64

    - `CacheReadInputTokens int64 Optional`

      Total tokens read from prompt cache.

      format: int64

    - `InputTokens int64 Optional`

      Total input tokens consumed across all turns.

      format: int64

    - `ListCost BetaMonetaryAmount Optional`

      Cumulative list cost of the session across all turns, priced at public list rates. Absent until cost tracking is available for the session.

    - `OutputTokens int64 Optional`

      Total output tokens generated across all turns.

      format: int64

    - `ServerToolUse BetaManagedAgentsServerToolUsage Optional`

      Cumulative server-executed tool usage across all turns. Absent until server-tool tracking is available for the session.

      - `WebFetchRequests int64 Optional`

        Number of server-executed web fetch requests.

        format: int32

      - `WebSearchRequests int64 Optional`

        Number of server-executed web search requests.

        format: int32

  - `WorkingDirectory string`

    Absolute path in the sandbox where the session's built-in tools start.

  - `ExecutionIdentity BetaManagedAgentsBedrockExecutionIdentityUnion Optional`

    The IAM role that the session runs as, as an object: `{"type": "aws_role", "role_arn": "<role ARN>"}`. The role is set when the session is created and does not change. It is not the execution role of the sandbox that `environment_id` names. This field is null only for a session that was stored with no role, which no request can create.

    - `type BetaManagedAgentsAWSRoleExecutionIdentity`

      An AWS IAM role principal as returned in API responses.

      - `Type AWSRole`

      - `RoleARN string`

        The IAM role's ARN.

## Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/bedrock"
)

func main() {
	client := anthropic.NewClient(bedrock.WithLoadDefaultConfig(context.TODO()))
	betaManagedAgentsBedrockSession, err := client.Beta.Bedrock.Sessions.Get(
		context.TODO(),
		"sesn_011CZkZAtmR3yMPDzynEDxu7",
		anthropic.BetaBedrockSessionGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaManagedAgentsBedrockSession.ID)
}
```

### Response (200)

```json
{
  "id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
    "description": "A general-purpose starter agent.",
    "mcp_servers": [],
    "model": {
      "id": "us.anthropic.claude-sonnet-5-5",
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
        "path": "/opt/company-skills",
        "type": "sandbox_path"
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
    "version": 1
  },
  "archived_at": null,
  "budget": null,
  "created_at": "2026-03-15T10:00:00Z",
  "created_by": {
    "arn": "arn:aws:iam::111122223333:role/ExampleRole",
    "role_id": "AROAEXAMPLEID",
    "type": "role_actor"
  },
  "environment_id": "arn:aws:bedrock-agentcore:us-east-1:111122223333:runtime/example-sandbox-a1b2c3d4e5",
  "metadata": {
    "foo": "bar"
  },
  "outcome_evaluations": [],
  "resource_arn": null,
  "resources": [
    {
      "id": "sesrsc_011CZkZB2nPq8yVxKdE4wQ1b",
      "created_at": "2026-03-15T10:00:00Z",
      "description": "The finished claim report",
      "instructions": null,
      "is_output": true,
      "mount_as": "read_write",
      "mount_path": "/mnt/outputs",
      "region": "us-east-1",
      "s3_uri": "s3://acme-agents/outputs/sesn_011CZkZAtmR3yMPDzynEDxu7/",
      "type": "s3_mount",
      "updated_at": "2026-03-15T10:00:00Z"
    }
  ],
  "stats": {
    "active_seconds": 0,
    "duration_seconds": 0
  },
  "status": "idle",
  "title": "Claim 2291",
  "type": "session",
  "updated_at": "2026-03-15T10:00:00Z",
  "usage": {
    "active_seconds": 0,
    "cache_creation": {
      "ephemeral_1h_input_tokens": 0,
      "ephemeral_5m_input_tokens": 0
    },
    "cache_read_input_tokens": 0,
    "input_tokens": 0,
    "list_cost": {
      "amount": "2500",
      "currency": "USD"
    },
    "output_tokens": 0,
    "server_tool_use": {
      "web_fetch_requests": 0,
      "web_search_requests": 3
    }
  },
  "working_directory": "/mnt/workspace",
  "execution_identity": {
    "role_arn": "arn:aws:iam::111122223333:role/ExampleRole",
    "type": "aws_role"
  }
}
```
