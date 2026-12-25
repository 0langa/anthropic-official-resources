# List Session Threads

GET/v1/sessions/{session\_id}/threads

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/list).

##### Path parameters

session\_id: string

##### Query parameters



limit: optional number

Maximum results per page. Defaults to 1000.

formatint32

page: optional string

Opaque pagination cursor from a previous response's `next_page`. Forward-only.



"statuses[]": optional array of [BetaManagedAgentsSessionThreadStatus](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01)

Return only threads that have one of these statuses.

Repeat the parameter to give more than one status. Leave it out to return threads of every status.

One of the following:

"running"

"idle"

"rescheduling"

"terminated"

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

data: optional array of [BetaManagedAgentsSessionThread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01) { type: "session\_thread", id, agent, 9 more }

Threads in the session, primary first then children in spawn order.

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

type: "agent"

id: string

description: string or null



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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

version: number

formatint32



BetaManagedAgentsAdvisor object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: "advisor"

model: string

The advisor model id.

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

workflow\_run\_id: string or null

Identifier of the workflow run that created the thread, or `null` for any other thread.

next\_page: optional string or null

Opaque cursor for the next page. Null when no more results.

List Session Threads

cURL

```
curl https://api.anthropic.com/v1/sessions/$SESSION_ID/threads \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "sthr_011CZkZVWa6oJjw1rgXZpnBt",
      "agent": {
        "id": "agent_011CZkYqphY8vELVzwCUpqiQ",
        "description": "A focused research subagent.",
        "execution_identity": {
          "type": "service_account"
        },
        "mcp_servers": [],
        "model": {
          "id": "claude-opus-5-5",
          "effort": {
            "type": "low"
          },
          "inference_geo": "inference_geo",
          "speed": "standard"
        },
        "name": "Researcher",
        "skills": [],
        "system": "You are a research subagent that gathers and summarises sources for the coordinating agent.",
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
      "created_at": "2026-03-15T10:00:00Z",
      "parent_thread_id": null,
      "session_id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
      "stats": {
        "active_seconds": 0,
        "duration_seconds": 0,
        "startup_seconds": 0
      },
      "status": "idle",
      "type": "session_thread",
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
      "workflow_run_id": null
    }
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "sthr_011CZkZVWa6oJjw1rgXZpnBt",
      "agent": {
        "id": "agent_011CZkYqphY8vELVzwCUpqiQ",
        "description": "A focused research subagent.",
        "execution_identity": {
          "type": "service_account"
        },
        "mcp_servers": [],
        "model": {
          "id": "claude-opus-5-5",
          "effort": {
            "type": "low"
          },
          "inference_geo": "inference_geo",
          "speed": "standard"
        },
        "name": "Researcher",
        "skills": [],
        "system": "You are a research subagent that gathers and summarises sources for the coordinating agent.",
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
      "created_at": "2026-03-15T10:00:00Z",
      "parent_thread_id": null,
      "session_id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
      "stats": {
        "active_seconds": 0,
        "duration_seconds": 0,
        "startup_seconds": 0
      },
      "status": "idle",
      "type": "session_thread",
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
      "workflow_run_id": null
    }
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

List Session Threads/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions%2Fthreads%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
