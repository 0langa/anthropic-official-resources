# Update Agent

$ ant beta:agents update

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/agents/update).

##### Parameters

--agent-id: string⁠Path parameter

Unique identifier of the agent to update.



--description: optional string

Description. Omit to preserve; send empty string or null to clear.

maxLength2048



--execution-identity: optional [BetaManagedAgentsExecutionIdentityParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Execution principal for runs of this agent. Full replacement. Omit to preserve; send null or `{"type": "service_account"}` to restore the default.

One of the following:



beta\_managed\_agents\_aws\_role\_execution\_identity\_params: object{ type: "aws\_role", role\_arn }

An AWS IAM role principal.

type: "aws\_role"



role\_arn: string

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



beta\_managed\_agents\_service\_account\_execution\_identity\_params: object{ type: "service\_account" }

The Anthropic-managed service account — the default execution principal. Carries no identifier.

type: "service\_account"



--mcp-server: optional array of [BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "url", name, url }

MCP servers. Full replacement. Omit to preserve; send empty array or `null` to clear. Names must be unique. Maximum 20. Every server must be referenced by an `mcp_toolset` in the agent's resulting `tools`; unreferenced servers are rejected. See the [MCP connector guide](https://platform.claude.com/docs/en/managed-agents/mcp-connector).

type: "url"



name: string

Unique name for this server, referenced by mcp\_toolset configurations. 1-255 characters.

minLength1

maxLength255



url: string

Endpoint URL for the MCP server.

maxLength2048

--metadata: optional map[string]

Metadata patch. Set a key to a string to upsert it, or to null to delete it. Omit the field to preserve. The stored bag is limited to 16 keys (up to 64 chars each) with values up to 512 chars.



--model: optional [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsModelConfigParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Model identifier. Accepts the [model string](https://platform.claude.com/docs/en/about-claude/models/overview), e.g. `claude-opus-5-5`, or a `model_config` object for additional configuration control. Omit to preserve. Cannot be cleared.

One of the following:



union\_member\_0: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-opus-5-5" or 14 more

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

"claude-sonnet-5-5"

Efficient model for coding and agents

"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

"claude-sonnet-5"

Efficient model for coding and agents

"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

"claude-opus-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

"claude-sonnet-4-6"

Best combination of speed and intelligence

"claude-haiku-4-5"

"claude-haiku-4-5-20251001"

"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



beta\_managed\_agents\_model\_config\_params: object{ id, effort, inference\_geo, speed }

An object that defines additional configuration control over model use



id: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-opus-5-5" or 14 more or string

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



effort: optional "low" or "medium" or "high" or 2 more or [BetaManagedAgentsEffortLow](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsEffortMedium](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or 3 more

How hard Claude works on each inference call. Accepts a bare level string (`"high"`) or `{"type": "high"}`. On create, omitting it resolves the per-model default; on update, omitting it leaves the stored value unchanged.

One of the following:



BetaManagedAgentsEffortLevel: "low" or "medium" or "high" or 2 more

How hard Claude works on each turn. Higher levels favor reasoning depth over latency. Not all models accept every level; invalid combinations are rejected at create time.

"low"

Low effort. Favors latency over reasoning depth.

"medium"

Medium effort. Balances latency and reasoning depth.

"high"

High effort. Favors reasoning depth.

"xhigh"

Extra-high effort. Not all models accept this level.

"max"

Maximum effort. Favors reasoning depth over latency.



beta\_managed\_agents\_effort\_low: object{ type: "low" }

Low effort. Favors latency over reasoning depth.

type: "low"



beta\_managed\_agents\_effort\_medium: object{ type: "medium" }

Medium effort. Balances latency and reasoning depth.

type: "medium"



beta\_managed\_agents\_effort\_high: object{ type: "high" }

High effort. Favors reasoning depth.

type: "high"



beta\_managed\_agents\_effort\_xhigh: object{ type: "xhigh" }

Extra-high effort. Not all models accept this level.

type: "xhigh"



beta\_managed\_agents\_effort\_max: object{ type: "max" }

Maximum effort. Favors reasoning depth over latency.

type: "max"

inference\_geo: optional string

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo. On update, `model` is whole-object replacement — omitting inference\_geo clears it.



speed: optional "standard" or "fast"

Inference speed mode. Defaults to `standard`.

One of the following:

"standard"

"fast"



--multiagent: optional [BetaManagedAgentsMultiagentParams](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01)

Multiagent orchestration configuration. Full replacement. Omit to preserve; send null to clear.

One of the following:



beta\_managed\_agents\_multiagent\_coordinator\_params: object{ type: "coordinator", agents }

A coordinator topology: the session's primary thread orchestrates work by spawning session threads, each running an agent drawn from the `agents` roster.

type: "coordinator"



agents: array of [BetaManagedAgentsMultiagentRosterEntryParams](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01)

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).

One of the following:

union\_member\_0: string



beta\_managed\_agents\_agent\_params: object{ type: "agent", id, version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version: optional number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



beta\_managed\_agents\_multiagent\_self\_params: object{ type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



beta\_managed\_agents\_advisor\_params: object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

type: "advisor"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



beta\_managed\_agents\_multiagent20261001\_params: object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Multiagent configuration with three members, each enabled or disabled on its own. On an update, if the agent's stored `multiagent` also has type `multiagent_20261001`, this configuration is merged into the stored one, level by level, instead of replacing it. A key that the update omits keeps its stored value. A key sent as null takes its default, on create as well, so `"workflows": null` enables workflows. An object sent with a `type` other than the stored one replaces the stored object, and the keys that it omits take their defaults. A `predefined_agents` list that is sent replaces the stored list. Every object that is sent needs its `type`, and an enabled `advisor` needs its `model`. Other validation applies to the merged result.

type: "multiagent\_20261001"



advisor: optional [BetaManagedAgentsMultiagentAdvisorEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentAdvisorDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

One of the following:



beta\_managed\_agents\_multiagent\_advisor\_enabled\_params: object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



beta\_managed\_agents\_multiagent\_advisor\_disabled\_params: object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: optional [BetaManagedAgentsMultiagentSubagentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentSubagentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads. Defaults to enabled.

One of the following:



beta\_managed\_agents\_multiagent\_subagents\_enabled\_params: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



beta\_managed\_agents\_multiagent\_subagents\_disabled\_params: object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: optional [BetaManagedAgentsMultiagentWorkflowsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentWorkflowsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs. Defaults to enabled.

One of the following:



beta\_managed\_agents\_multiagent\_workflows\_enabled\_params: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



beta\_managed\_agents\_multiagent\_workflows\_disabled\_params: object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



--name: optional string

Human-readable name. Must be non-empty. Omit to preserve. Cannot be cleared.

maxLength256



--skill: optional array of [BetaManagedAgentsSkillParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Skills. Full replacement. Omit to preserve; send empty array or null to clear.

One of the following:



beta\_managed\_agents\_anthropic\_skill\_params: object{ type: "anthropic", skill\_id, version }

An Anthropic-managed skill.

type: "anthropic"



skill\_id: string

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



version: optional string

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



beta\_managed\_agents\_custom\_skill\_params: object{ type: "custom", skill\_id, version }

A user-created custom skill.

type: "custom"



skill\_id: string

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



version: optional string

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



--system: optional string

System prompt. Omit to preserve; send empty string or null to clear.

maxLength100000



--tool: optional array of [BetaManagedAgentsAgentToolset20260401Params](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMCPToolsetParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomToolParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Tool configurations available to the agent. Full replacement. Omit to preserve; send empty array or null to clear. Maximum of 256 tools across all toolsets allowed.

One of the following:



beta\_managed\_agents\_agent\_toolset20260401\_params: object{ type: "agent\_toolset\_20260401", configs, default\_config }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.

type: "agent\_toolset\_20260401"



configs: optional array of [BetaManagedAgentsAgentToolConfigParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Per-tool configuration overrides.

One of the following:



beta\_managed\_agents\_bash\_tool\_config\_params: object{ type: "bash", name, enabled, permission\_policy }

Configuration override for the bash tool.



beta\_managed\_agents\_edit\_tool\_config\_params: object{ type: "edit", name, enabled, permission\_policy }

Configuration override for the edit tool.



beta\_managed\_agents\_read\_tool\_config\_params: object{ type: "read", name, enabled, permission\_policy }

Configuration override for the read tool.



beta\_managed\_agents\_write\_tool\_config\_params: object{ type: "write", name, enabled, permission\_policy }

Configuration override for the write tool.



beta\_managed\_agents\_glob\_tool\_config\_params: object{ type: "glob", name, enabled, permission\_policy }

Configuration override for the glob tool.



beta\_managed\_agents\_grep\_tool\_config\_params: object{ type: "grep", name, enabled, permission\_policy }

Configuration override for the grep tool.



beta\_managed\_agents\_web\_fetch\_tool\_config\_params: object{ type: "web\_fetch", name, allowed\_domains, 5 more }

Configuration override for the web\_fetch tool.



beta\_managed\_agents\_web\_search\_tool\_config\_params: object{ type: "web\_search", name, allowed\_domains, 4 more }

Configuration override for the web\_search tool.



default\_config: optional object{ enabled, permission\_policy }

Default configuration applied to all tools in this set.



beta\_managed\_agents\_mcp\_toolset\_params: object{ type: "mcp\_toolset", mcp\_server\_name, configs, default\_config }

Configuration for tools from an MCP server defined in `mcp_servers`.

type: "mcp\_toolset"



mcp\_server\_name: string

Name of the MCP server. Must match a server name from the mcp\_servers array. 1-255 characters.

minLength1

maxLength255



configs: optional array of [BetaManagedAgentsMCPToolConfigParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { name, enabled, permission\_policy }

Per-tool configuration overrides.



name: string

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

enabled: optional boolean

Whether this tool is enabled. Overrides the `default_config` setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



beta\_managed\_agents\_always\_allow\_policy: object{ type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



beta\_managed\_agents\_always\_ask\_policy: object{ type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



beta\_managed\_agents\_auto\_policy: object{ type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



default\_config: optional object{ enabled, permission\_policy }

Default configuration for all tools from this server.



beta\_managed\_agents\_custom\_tool\_params: object{ type: "custom", description, input\_schema, name }

A custom tool that is executed by the API client rather than the agent. When the agent calls this tool, an `agent.custom_tool_use` event is emitted and the session goes idle, waiting for the client to provide the result via a `user.custom_tool_result` event.

type: "custom"



description: string

Description of what the tool does, shown to the agent to help it decide when to use the tool.

minLength1



input\_schema: object{ type: "object", properties, required }

JSON Schema defining the expected input parameters for the tool.

type: "object"

properties: optional map[unknown]

required: optional array of string



name: string

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.

minLength1

maxLength128



--version: optional number

The agent's current version, used to prevent concurrent overwrites. Obtain this value from a create or retrieve response. Must be at least 1 if specified. When supplied, the request fails if it does not match the server's current version; omit to apply the update unconditionally.

formatint32



--beta: optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/cli/beta?version=2023-06-01)⁠Header parameter

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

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

beta\_managed\_agents\_agent: object{ type: "agent", id, archived\_at, 13 more }

A Managed Agents `agent`.

type: "agent"

id: string



archived\_at: string

When the agent was archived. Null if not archived.

formatdate-time



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

description: string



execution\_identity: [BetaManagedAgentsAWSRoleExecutionIdentity](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsServiceAccountExecutionIdentity](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



beta\_managed\_agents\_aws\_role\_execution\_identity: object{ type: "aws\_role", role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



beta\_managed\_agents\_service\_account\_execution\_identity: object{ type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



mcp\_servers: array of [BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "url", name, url }

type: "url"

name: string

url: string

metadata: map[string]



model: object{ id, effort, inference\_geo, speed }

Model identifier and configuration.



multiagent: [BetaManagedAgentsMultiagentCoordinator](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagent20261001](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:



beta\_managed\_agents\_multiagent\_coordinator: object{ type: "coordinator", agents }

Resolved coordinator topology with a concrete agent roster.



beta\_managed\_agents\_multiagent20261001: object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

name: string



skills: array of [BetaManagedAgentsAnthropicSkill](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomSkill](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

One of the following:



beta\_managed\_agents\_anthropic\_skill: object{ type: "anthropic", skill\_id, version }

A resolved Anthropic-managed skill.

type: "anthropic"

skill\_id: string

version: string



beta\_managed\_agents\_custom\_skill: object{ type: "custom", skill\_id, version }

A resolved user-created custom skill.

type: "custom"

skill\_id: string

version: string

system: string



tools: array of [BetaManagedAgentsAgentToolset20260401](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMCPToolset](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomTool](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

One of the following:



beta\_managed\_agents\_agent\_toolset20260401: object{ type: "agent\_toolset\_20260401", configs, default\_config }



beta\_managed\_agents\_mcp\_toolset: object{ type: "mcp\_toolset", configs, default\_config, mcp\_server\_name }



beta\_managed\_agents\_custom\_tool: object{ type: "custom", description, input\_schema, name }

A custom tool as returned in API responses.

type: "custom"

description: string



input\_schema: object{ type: "object", properties, required }

JSON Schema for custom tool input parameters.

type: "object"

properties: optional map[unknown]

required: optional array of string

name: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



version: number

The agent's current version. Starts at 1 and increments when the agent is modified.

formatint32

Update Agent

CLI

```
ant beta:agents update \
  --api-key my-anthropic-api-key \
  --agent-id agent_011CZkYpogX7uDKUyvBTophP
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fagents%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
