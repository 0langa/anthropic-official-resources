# List Agents

$ ant beta:agents list

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/agents/list).

##### Parameters



--created-at-gte: optional string⁠Query parameter

Return agents created at or after this time (inclusive).

formatdate-time



--created-at-lte: optional string⁠Query parameter

Return agents created at or before this time (inclusive).

formatdate-time

--include-archived: optional boolean⁠Query parameter

Include archived agents in results. Defaults to false.



--limit: optional number⁠Query parameter

Maximum results per page. Default 20, maximum 100.

formatint32

--page: optional string⁠Query parameter

Opaque pagination cursor from a previous response.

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

BetaManagedAgentsListAgents: object{ data, next\_page }

Paginated list of agents.



data: array of [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "agent", id, archived\_at, 13 more }

List of agents.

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

id: "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-opus-5-5" or 14 more or string

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



effort: optional [BetaManagedAgentsEffortLow](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsEffortMedium](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsEffortHigh](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or 2 more

How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.

One of the following:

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

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo.



speed: optional "standard" or "fast"

Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time.

One of the following:

"standard"

"fast"



multiagent: [BetaManagedAgentsMultiagentCoordinator](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagent20261001](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:



beta\_managed\_agents\_multiagent\_coordinator: object{ type: "coordinator", agents }

Resolved coordinator topology with a concrete agent roster.

type: "coordinator"



agents: array of [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Agents the coordinator may spawn as session threads, each resolved to a specific version.

One of the following:



beta\_managed\_agents\_agent\_reference: object{ type: "agent", id, version }

A resolved agent reference with a concrete version.

type: "agent"

id: string



version: number

formatint32



beta\_managed\_agents\_advisor: object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: "advisor"

model: string

The advisor model id.



beta\_managed\_agents\_multiagent20261001: object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

type: "multiagent\_20261001"



advisor: [BetaManagedAgentsMultiagentAdvisorEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentAdvisorDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



beta\_managed\_agents\_multiagent\_advisor\_enabled: object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



beta\_managed\_agents\_multiagent\_advisor\_disabled: object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: [BetaManagedAgentsMultiagentSubagentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentSubagentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



beta\_managed\_agents\_multiagent\_subagents\_enabled: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.



beta\_managed\_agents\_multiagent\_subagents\_disabled: object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: [BetaManagedAgentsMultiagentWorkflowsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentWorkflowsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



beta\_managed\_agents\_multiagent\_workflows\_enabled: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.



beta\_managed\_agents\_multiagent\_workflows\_disabled: object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"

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

type: "agent\_toolset\_20260401"



configs: array of [BetaManagedAgentsAgentToolConfig](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

One of the following:



beta\_managed\_agents\_bash\_tool\_config: object{ type: "bash", enabled, name, permission\_policy }

Configuration for the bash tool.



beta\_managed\_agents\_edit\_tool\_config: object{ type: "edit", enabled, name, permission\_policy }

Configuration for the edit tool.



beta\_managed\_agents\_read\_tool\_config: object{ type: "read", enabled, name, permission\_policy }

Configuration for the read tool.



beta\_managed\_agents\_write\_tool\_config: object{ type: "write", enabled, name, permission\_policy }

Configuration for the write tool.



beta\_managed\_agents\_glob\_tool\_config: object{ type: "glob", enabled, name, permission\_policy }

Configuration for the glob tool.



beta\_managed\_agents\_grep\_tool\_config: object{ type: "grep", enabled, name, permission\_policy }

Configuration for the grep tool.



beta\_managed\_agents\_web\_fetch\_tool\_config: object{ type: "web\_fetch", enabled, name, 5 more }

Configuration for the web\_fetch tool.



beta\_managed\_agents\_web\_search\_tool\_config: object{ type: "web\_search", enabled, name, 4 more }

Configuration for the web\_search tool.



default\_config: object{ enabled, permission\_policy }

Resolved default configuration for agent tools.



beta\_managed\_agents\_mcp\_toolset: object{ type: "mcp\_toolset", configs, default\_config, mcp\_server\_name }

type: "mcp\_toolset"



configs: array of [BetaManagedAgentsMCPToolConfig](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { enabled, name, permission\_policy }

enabled: boolean

name: string



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for tool execution.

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

default\_config: object{ enabled, permission\_policy }

Resolved default configuration for all tools from an MCP server.

mcp\_server\_name: string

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

next\_page: optional string

Opaque cursor for the next page. Null when no more results.

List Agents

CLI

```
ant beta:agents list \
  --api-key my-anthropic-api-key
```

Response 200



```
{
  "data": [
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
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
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
  ],
  "next_page": "next_page"
}
```

List Agents/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fagents%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
