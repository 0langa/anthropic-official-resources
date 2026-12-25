# Create Session

POST/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions/create).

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

##### Body



agent: string or [BetaManagedAgentsAgentParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsAgentWithOverridesParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Agent identifier. Accepts the `agent` ID string, which pins the latest version for the session, or an `agent` object with both id and version specified.

One of the following:

string



BetaManagedAgentsAgentParams object{ type: "agent", id, version }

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

BetaManagedAgentsAgentWithOverridesParams object{ type: "agent\_with\_overrides", id, mcp\_servers, 5 more }

Reference to an `agent` plus optional configuration overrides. Each provided field replaces the agent's value for the caller's use; the agent resource is unchanged.

type: "agent\_with\_overrides"



id: string

The `agent` ID.

minLength1

maxLength128



mcp\_servers: optional array of [BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "url", name, url }

Replacement MCP server list. Full replacement: the provided array becomes the MCP servers. Send an empty array to clear; omit to preserve the agent's servers.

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



model: optional [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsModelConfigParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Replacement model. Accepts the model string, e.g. `claude-opus-5-5`, or a `model_config` object. Omit to use the agent's model.

One of the following:



BetaManagedAgentsModel = "claude-haiku-5-5" or "claude-sonnet-5-5" or "claude-opus-5-5" or 14 more or string

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



BetaManagedAgentsModelConfigParams object{ id, effort, inference\_geo, speed }

An object that defines additional configuration control over model use



skills: optional array of [BetaManagedAgentsSkillParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Replacement skill list. Full replacement: the provided array becomes the skills. Send an empty array to clear; omit to preserve the agent's skills.

One of the following:



BetaManagedAgentsAnthropicSkillParams object{ type: "anthropic", skill\_id, version }

An Anthropic-managed skill.

type: "anthropic"



skill\_id: string

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



version: optional string or null

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



BetaManagedAgentsCustomSkillParams object{ type: "custom", skill\_id, version }

A user-created custom skill.

type: "custom"



skill\_id: string

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



version: optional string or null

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



system: optional string or null

Replacement system prompt. Up to 100,000 characters. Set to null to clear the agent's system prompt; omit to preserve it.

maxLength100000



tools: optional array of [BetaManagedAgentsAgentToolset20260401Params](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsMCPToolsetParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomToolParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Replacement tool list. Full replacement: the provided array becomes the tool configuration. Send an empty array to clear; omit to preserve the agent's tools.

One of the following:



BetaManagedAgentsAgentToolset20260401Params object{ type: "agent\_toolset\_20260401", configs, default\_config }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.



BetaManagedAgentsMCPToolsetParams object{ type: "mcp\_toolset", mcp\_server\_name, configs, default\_config }

Configuration for tools from an MCP server defined in `mcp_servers`.



BetaManagedAgentsCustomToolParams object{ type: "custom", description, input\_schema, name }

A custom tool that is executed by the API client rather than the agent. When the agent calls this tool, an `agent.custom_tool_use` event is emitted and the session goes idle, waiting for the client to provide the result via a `user.custom_tool_result` event.

type: "custom"



description: string

Description of what the tool does, shown to the agent to help it decide when to use the tool.

minLength1



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "object", properties, required }

JSON Schema defining the expected input parameters for the tool.

type: "object"

properties: optional map[unknown] or null

required: optional array of string or null



name: string

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.

minLength1

maxLength128



version: optional number

The specific `agent` version to use. Omit to use the latest version.

formatint32



environment\_id: string

ID of the `environment` defining the container configuration for this session.

minLength1

maxLength128



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost }

Enforced spend ceiling for the session. Omit to create an uncapped session. Every model the session can run — the agent's model and each callable agent's model — must have a public list price, or the request is rejected with reason `model_not_budgetable`.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



initial\_events: optional array of [BetaManagedAgentsUserMessageEventParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsUserDefineOutcomeEventParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Initial events to send to the `session` at creation, processed in order. Supports `user.message` and `user.define_outcome` events. Maximum 50 events.

One of the following:



BetaManagedAgentsUserMessageEventParams object{ type: "user.message", content }

Parameters for sending a user message to the session.

type: "user.message"



content: array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsRedactedBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

Array of content blocks for the user message.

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

BetaManagedAgentsUserDefineOutcomeEventParams object{ type: "user.define\_outcome", description, rubric, max\_iterations }

Parameters for defining an outcome the agent should work toward. The agent begins work on receipt.

type: "user.define\_outcome"

description: string

What the agent should produce. This is the task specification.



rubric: [BetaManagedAgentsFileRubricParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsTextRubricParams](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

How to grade the outcome. Text or file reference.

One of the following:



BetaManagedAgentsFileRubricParams object{ type: "file", file\_id }

Rubric referenced by a file uploaded via the Files API.

type: "file"

file\_id: string

ID of the rubric file.



BetaManagedAgentsTextRubricParams object{ type: "text", content }

Rubric content provided inline as text.

type: "text"



content: string

Rubric content. Plain text or markdown — the grader treats it as freeform text. Maximum 262144 characters.

maxLength262144



max\_iterations: optional number or null

Eval→revision cycles before giving up. Default 3, max 20.

formatint32

metadata: optional map[string]

Arbitrary key-value metadata attached to the session. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars.



resources: optional array of [BetaManagedAgentsGitHubRepositoryResourceParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsFileResourceParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsMemoryStoreResourceParam](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Resources (e.g. repositories, files) to mount into the session's container.

One of the following:



BetaManagedAgentsGitHubRepositoryResourceParams object{ type: "github\_repository", url, authorization\_token, 2 more }

Mount a GitHub repository into the session's container.

type: "github\_repository"



url: string

Github URL of the repository

minLength1

maxLength2048



authorization\_token: optional string

GitHub authorization token used to clone the repository. Required for private repositories; optional for public ones.

minLength1

maxLength4096



checkout: optional [BetaManagedAgentsBranchCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsCommitCheckout](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or null

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



BetaManagedAgentsBranchCheckout object{ type: "branch", name }

type: "branch"



name: string

Branch name to check out.

minLength1

maxLength255



BetaManagedAgentsCommitCheckout object{ type: "commit", sha }

type: "commit"



sha: string

Full commit SHA to check out.

minLength7

maxLength64



mount\_path: optional string or null

Mount path in the container. Defaults to `/workspace/<repo-name>`.

minLength1

maxLength4096



BetaManagedAgentsFileResourceParams object{ type: "file", file\_id, mount\_path }

Mount a file uploaded via the Files API into the session.

type: "file"



file\_id: string

ID of a previously uploaded file.

minLength1

maxLength128



mount\_path: optional string or null

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.

minLength1

maxLength4096



BetaManagedAgentsMemoryStoreResourceParam object{ type: "memory\_store", memory\_store\_id, access, instructions }

Parameters for attaching a memory store to an agent session.

type: "memory\_store"

memory\_store\_id: string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



access: optional "read\_write" or "read\_only" or null

Access mode for the mounted store. Defaults to read\_write. read\_only mounts the store as a read-only filesystem.

One of the following:

"read\_write"

"read\_only"



instructions: optional string or null

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.

maxLength4096



title: optional string or null

Human-readable session title.

maxLength500

vault\_ids: optional array of string

Vault IDs for stored credentials the agent can use during the session.

##### Returns



BetaManagedAgentsSession object{ type: "session", id, agent, 14 more }

A Managed Agents `session`.

type: "session"

id: string



agent: [BetaManagedAgentsSessionAgent](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "agent", id, description, 9 more }

Resolved `agent` definition for a `session`. Snapshot of the `agent` at `session` creation time.



archived\_at: string or null

When the session was archived. Null if not archived.

formatdate-time



budget: [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

The session's enforced spend ceiling, or null when no budget is set.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

environment\_id: string

metadata: map[string]



outcome\_evaluations: array of [BetaManagedAgentsOutcomeEvaluationResource](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "outcome\_evaluation", completed\_at, description, 4 more }

Per-outcome evaluation state. One entry per `define_outcome` event sent to the session.

type: "outcome\_evaluation"



completed\_at: string or null

When the outcome reached a terminal result. Null while `pending`/`running`/`evaluating`.

formatdate-time

description: string

What the agent should produce.

explanation: string or null

Grader's verdict text from the most recent evaluation. For `satisfied`, explains why criteria are met; for `needs_revision` (intermediate), what's missing; for `failed`, why unrecoverable.



iteration: number

0-indexed revision cycle the outcome is currently on.

formatint32

outcome\_id: string

Server-generated outc\_ ID for this outcome.

result: string

Current evaluation state. `pending` before the agent begins work; `running` while producing or revising; `evaluating` while the grader scores; `satisfied`/`max_iterations_reached`/`failed`/`interrupted` are terminal.



resources: array of [BetaManagedAgentsSessionResource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01)

One of the following:



BetaManagedAgentsGitHubRepositoryResource object{ type: "github\_repository", id, created\_at, 4 more }



BetaManagedAgentsFileResource object{ type: "file", id, created\_at, 3 more }

type: "file"

id: string



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

file\_id: string

mount\_path: string



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



BetaManagedAgentsMemoryStoreResource object{ type: "memory\_store", memory\_store\_id, access, 4 more }

A memory store attached to an agent session.



stats: [BetaManagedAgentsSessionStats](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { active\_seconds, duration\_seconds }

Timing statistics for the session.



active\_seconds: optional number

Cumulative time in seconds the session spent in `running` status. Excludes idle time.

formatdouble



duration\_seconds: optional number

Elapsed time since session creation in seconds. For terminated sessions, frozen at the final update.

formatdouble



status: "rescheduling" or "running" or "idle" or "terminated"

One of the following:

"rescheduling"

Transient error occurred, retrying automatically.

"running"

Agent is actively executing.

"idle"

Agent is waiting for input, including user messages or tool confirmations. Sessions start in idle.

"terminated"

Session has ended, either due to an error or completion.

title: string or null



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time



usage: [BetaManagedAgentsSessionUsage](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { active\_seconds, cache\_creation, cache\_read\_input\_tokens, 4 more }

Cumulative token usage for the session.

vault\_ids: array of string

Vault IDs attached to the session at creation. Empty when no vaults were supplied.

deployment\_id: optional string or null

Deployment ID when the session was created from a deployment reference. Null otherwise.

Create Session

cURL

```
curl https://api.anthropic.com/v1/sessions \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "agent": "agent_011CZkYpogX7uDKUyvBTophP",
          "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
          "initial_events": [
            {
              "content": [
                {
                  "text": "Where is my order #1234?",
                  "type": "text"
                }
              ],
              "type": "user.message"
            }
          ],
          "title": "Order #1234 inquiry"
        }'
```

Response 200



```
{
  "id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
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
    "version": 1
  },
  "archived_at": null,
  "budget": null,
  "created_at": "2026-03-15T10:00:00Z",
  "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
  "metadata": {},
  "outcome_evaluations": [
    {
      "completed_at": "2026-03-15T10:02:31Z",
      "description": "Produce a 2-page summary as summary.md",
      "explanation": "All five sections present with inline citations.",
      "iteration": 0,
      "outcome_id": "outc_011CZkZRSw2kEfs6ncTVmjxP",
      "result": "satisfied",
      "type": "outcome_evaluation"
    }
  ],
  "resources": [
    {
      "id": "sesrsc_011CZkZBJq5dWxk9fVLNcPht",
      "created_at": "2026-03-15T10:00:00Z",
      "file_id": "file_011CNha8iCJcU1wXNR6q4V8w",
      "mount_path": "/uploads/receipt.pdf",
      "type": "file",
      "updated_at": "2026-03-15T10:00:00Z"
    },
    {
      "id": "sesrsc_011CZkZCKr6eXym1gWMPdQiu",
      "created_at": "2026-03-15T10:00:00Z",
      "mount_path": "/workspace/example-repo",
      "type": "github_repository",
      "updated_at": "2026-03-15T10:00:00Z",
      "url": "https://github.com/example-org/example-repo",
      "checkout": {
        "name": "main",
        "type": "branch"
      }
    }
  ],
  "stats": {
    "active_seconds": 0,
    "duration_seconds": 0
  },
  "status": "idle",
  "title": "Order #1234 inquiry",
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
  "vault_ids": [
    "vlt_011CZkZDLs7fYzm1hXNPeRjv"
  ],
  "deployment_id": "deployment_id"
}
```

##### Response examples

Response 200



```
{
  "id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
  "agent": {
    "id": "agent_011CZkYpogX7uDKUyvBTophP",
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
    "version": 1
  },
  "archived_at": null,
  "budget": null,
  "created_at": "2026-03-15T10:00:00Z",
  "environment_id": "env_011CZkZ9X2dpNyB7HsEFoRfW",
  "metadata": {},
  "outcome_evaluations": [
    {
      "completed_at": "2026-03-15T10:02:31Z",
      "description": "Produce a 2-page summary as summary.md",
      "explanation": "All five sections present with inline citations.",
      "iteration": 0,
      "outcome_id": "outc_011CZkZRSw2kEfs6ncTVmjxP",
      "result": "satisfied",
      "type": "outcome_evaluation"
    }
  ],
  "resources": [
    {
      "id": "sesrsc_011CZkZBJq5dWxk9fVLNcPht",
      "created_at": "2026-03-15T10:00:00Z",
      "file_id": "file_011CNha8iCJcU1wXNR6q4V8w",
      "mount_path": "/uploads/receipt.pdf",
      "type": "file",
      "updated_at": "2026-03-15T10:00:00Z"
    },
    {
      "id": "sesrsc_011CZkZCKr6eXym1gWMPdQiu",
      "created_at": "2026-03-15T10:00:00Z",
      "mount_path": "/workspace/example-repo",
      "type": "github_repository",
      "updated_at": "2026-03-15T10:00:00Z",
      "url": "https://github.com/example-org/example-repo",
      "checkout": {
        "name": "main",
        "type": "branch"
      }
    }
  ],
  "stats": {
    "active_seconds": 0,
    "duration_seconds": 0
  },
  "status": "idle",
  "title": "Order #1234 inquiry",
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
  "vault_ids": [
    "vlt_011CZkZDLs7fYzm1hXNPeRjv"
  ],
  "deployment_id": "deployment_id"
}
```

Create Session/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions%2Fcreate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
