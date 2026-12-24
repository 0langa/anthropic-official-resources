# Get Agent

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/agents/retrieve).

##### Path parameters

agent\_id: string

Unique identifier of the agent to retrieve.

##### Query parameters



version: optional number

Agent version. Omit for the most recent version. Must be at least 1 if specified.

formatint32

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

BetaManagedAgentsAgent object{ type: "agent", id, archived\_at, 13 more }

A Managed Agents `agent`.

type: "agent"

id: string



archived\_at: string or null

When the agent was archived. Null if not archived.

formatdate-time



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

description: string or null



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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

metadata: map[string]



model: [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { id, effort, inference\_geo, speed }

Model identifier and configuration.



multiagent: [BetaManagedAgentsMultiagent](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or null

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:



BetaManagedAgentsMultiagentCoordinator object{ type: "coordinator", agents }

Resolved coordinator topology with a concrete agent roster.



BetaManagedAgentsMultiagent20261001 object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

name: string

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

updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



version: number

The agent's current version. Starts at 1 and increments when the agent is modified.

formatint32

Get Agent

cURL

```
curl https://api.anthropic.com/v1/agents/$AGENT_ID \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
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

Get Agent/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fagents%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
