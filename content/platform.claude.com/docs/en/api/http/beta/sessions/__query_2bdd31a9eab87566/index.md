# Sessions

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/sessions).

##### Endpoints

##### [Create Session](https://platform.claude.com/docs/en/api/http/beta/sessions/create?version=2023-06-01)

POST/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Sessions](https://platform.claude.com/docs/en/api/http/beta/sessions/list?version=2023-06-01)

GET/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session](https://platform.claude.com/docs/en/api/http/beta/sessions/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session](https://platform.claude.com/docs/en/api/http/beta/sessions/update?version=2023-06-01)

POST/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session](https://platform.claude.com/docs/en/api/http/beta/sessions/delete?version=2023-06-01)

DELETE/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session](https://platform.claude.com/docs/en/api/http/beta/sessions/archive?version=2023-06-01)

POST/v1/sessions/{session\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsAdvisorParams object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

type: "advisor"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



BetaManagedAgentsAgentMessagePreview object{ type: "agent.message", id }

type: "agent.message"

id: string

The id the buffered agent.message will carry if it is emitted. Matches the event\_id on this preview's event\_delta events.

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

BetaManagedAgentsAgentThinkingPreview object{ type: "agent.thinking", id }

type: "agent.thinking"

id: string

The id the buffered agent.thinking will carry if it is emitted. Start-only — no event\_delta events follow.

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

BetaManagedAgentsBranchCheckout object{ type: "branch", name }

type: "branch"



name: string

Branch name to check out.

minLength1

maxLength255



BetaManagedAgentsBudgetLimit object{ type: "limit", max\_list\_cost }

A hard spend ceiling. The session stops issuing new model requests once the tracked list cost reaches `max_list_cost`.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



BetaManagedAgentsCacheCreationUsage object{ ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

Prompt-cache creation token usage broken down by cache lifetime.



ephemeral\_1h\_input\_tokens: optional number

Tokens used to create 1-hour ephemeral cache entries.

formatint32



ephemeral\_5m\_input\_tokens: optional number

Tokens used to create 5-minute ephemeral cache entries.

formatint32



BetaManagedAgentsCommitCheckout object{ type: "commit", sha }

type: "commit"



sha: string

Full commit SHA to check out.

minLength7

maxLength64



BetaManagedAgentsDeletedSession object{ type: "session\_deleted", id }

Confirmation that a `session` has been permanently deleted.

type: "session\_deleted"

id: string



BetaManagedAgentsDeltaContent object{ type: "content\_delta", content, index }

type: "content\_delta"



content: [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

A partial element of the content array at index, typed like the element itself — the same shape the buffered agent.message carries in content.

type: "text"



text: string

The text content.

minLength1

index: optional number

Which entry in the previewed event's content array this fragment lands in. Insert content as that entry when the index is new; append to the existing entry otherwise.



BetaManagedAgentsDeltaEvent object{ type: "event\_delta", delta, event\_id }

An incremental update to an event that is still being streamed. Deltas are best-effort and may stop early; when the buffered event with id == event\_id is produced it carries the complete content. A model request that ends early (an error or interrupt) produces no buffered event — its terminal span.model\_request\_end closes the preview. Only sent on stream connections that opt in via event\_deltas; never appears in event history.

type: "event\_delta"



delta: [BetaManagedAgentsDeltaContent](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "content\_delta", content, index }

One fragment of the previewed event. The delta type is named for the previewed event's field it streams into: agent.message events stream content\_delta fragments, each a partial element of the content array.

type: "content\_delta"



content: [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

A partial element of the content array at index, typed like the element itself — the same shape the buffered agent.message carries in content.

type: "text"



text: string

The text content.

minLength1

index: optional number

Which entry in the previewed event's content array this fragment lands in. Insert content as that entry when the index is new; append to the existing entry otherwise.

event\_id: string

The id of the event being previewed. Matches event.id on the corresponding event\_start and the buffered event that reconciles the preview.



BetaManagedAgentsDeltaType = "agent.message" or "agent.thinking"

One of the following:

"agent.message"

"agent.thinking"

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

BetaManagedAgentsMultiagent = [BetaManagedAgentsMultiagentCoordinator](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagent20261001](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Resolved multiagent orchestration configuration as returned in API responses.

One of the following:



BetaManagedAgentsMultiagentCoordinator object{ type: "coordinator", agents }

Resolved coordinator topology with a concrete agent roster.

type: "coordinator"



agents: array of [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Agents the coordinator may spawn as session threads, each resolved to a specific version.

One of the following:



BetaManagedAgentsAgentReference object{ type: "agent", id, version }

A resolved agent reference with a concrete version.

type: "agent"

id: string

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

BetaManagedAgentsMultiagent20261001 object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

type: "multiagent\_20261001"



advisor: [BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



BetaManagedAgentsMultiagentAdvisorEnabled object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



BetaManagedAgentsMultiagentAdvisorDisabled object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: [BetaManagedAgentsMultiagentSubagents](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



BetaManagedAgentsMultiagentSubagentsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.



BetaManagedAgentsMultiagentSubagentsDisabled object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: [BetaManagedAgentsMultiagentWorkflows](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



BetaManagedAgentsMultiagentWorkflowsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.



BetaManagedAgentsMultiagentWorkflowsDisabled object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



BetaManagedAgentsMultiagentParams = [BetaManagedAgentsMultiagentCoordinatorParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagent20261001Params](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Multiagent orchestration configuration.

One of the following:



BetaManagedAgentsMultiagentCoordinatorParams object{ type: "coordinator", agents }

A coordinator topology: the session's primary thread orchestrates work by spawning session threads, each running an agent drawn from the `agents` roster.

type: "coordinator"



agents: array of [BetaManagedAgentsMultiagentRosterEntryParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).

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

BetaManagedAgentsMultiagentSelfParams object{ type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



BetaManagedAgentsAdvisorParams object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

type: "advisor"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



BetaManagedAgentsMultiagent20261001Params object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Multiagent configuration with three members, each enabled or disabled on its own. On an update, if the agent's stored `multiagent` also has type `multiagent_20261001`, this configuration is merged into the stored one, level by level, instead of replacing it. A key that the update omits keeps its stored value. A key sent as null takes its default, on create as well, so `"workflows": null` enables workflows. An object sent with a `type` other than the stored one replaces the stored object, and the keys that it omits take their defaults. A `predefined_agents` list that is sent replaces the stored list. Every object that is sent needs its `type`, and an enabled `advisor` needs its `model`. Other validation applies to the merged result.

type: "multiagent\_20261001"



advisor: optional [BetaManagedAgentsMultiagentAdvisorParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or null

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

One of the following:



BetaManagedAgentsMultiagentAdvisorEnabledParams object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



BetaManagedAgentsMultiagentAdvisorDisabledParams object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: optional [BetaManagedAgentsMultiagentSubagentsParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or null

Whether the agent can spawn session threads. Defaults to enabled.

One of the following:



BetaManagedAgentsMultiagentSubagentsEnabledParams object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



BetaManagedAgentsMultiagentSubagentsDisabledParams object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: optional [BetaManagedAgentsMultiagentWorkflowsParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or null

Whether the agent can start workflow runs. Defaults to enabled.

One of the following:



BetaManagedAgentsMultiagentWorkflowsEnabledParams object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



BetaManagedAgentsMultiagentWorkflowsDisabledParams object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



BetaManagedAgentsMultiagentRosterEntryParams = string or [BetaManagedAgentsAgentParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsMultiagentSelfParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsAdvisorParams](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

An entry in a multiagent roster: an agent ID string, a versioned agent reference, or `self`.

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

BetaManagedAgentsMultiagentSelfParams object{ type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



BetaManagedAgentsAdvisorParams object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

type: "advisor"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



BetaManagedAgentsOutcomeEvaluationResource object{ type: "outcome\_evaluation", completed\_at, description, 4 more }

Evaluation state for a single outcome defined via a `define_outcome` event.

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

BetaManagedAgentsServerToolUsage object{ web\_fetch\_requests, web\_search\_requests }

Cumulative count of server-executed tool invocations, broken down by tool.



web\_fetch\_requests: optional number

Number of server-executed web fetch requests.

formatint32



web\_search\_requests: optional number

Number of server-executed web search requests.

formatint32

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



BetaManagedAgentsSessionAgent object{ type: "agent", id, description, 9 more }

Resolved `agent` definition for a `session`. Snapshot of the `agent` at `session` creation time.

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



multiagent: [BetaManagedAgentsSessionMultiagent](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or null

Resolved multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:



BetaManagedAgentsSessionMultiagentCoordinator object{ type: "coordinator", agents }

Resolved coordinator topology with full agent definitions for each roster member.



BetaManagedAgentsSessionMultiagent20261001 object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, as copied to the `session` at creation.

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

BetaManagedAgentsSessionAgentUpdate object{ mcp\_servers, tools }

Mid-session agent configuration update. Only `tools` and `mcp_servers` are updatable. Full replacement: the provided array becomes the new value. To preserve existing entries, GET the session, modify the array, and POST it back.



mcp\_servers: optional array of [BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "url", name, url }

Replacement MCP server list. Full replacement: the provided array becomes the new value. Send an empty array to clear; omit to preserve.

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

tools: optional array of [BetaManagedAgentsAgentToolset20260401Params](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsMCPToolsetParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomToolParams](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Replacement tool list. Full replacement: the provided array becomes the new value. Send an empty array to clear; omit to preserve.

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

BetaManagedAgentsSessionMultiagent = [BetaManagedAgentsSessionMultiagentCoordinator](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsSessionMultiagent20261001](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Resolved multiagent orchestration configuration as returned on a `session`.

One of the following:



BetaManagedAgentsSessionMultiagentCoordinator object{ type: "coordinator", agents }

Resolved coordinator topology with full agent definitions for each roster member.

type: "coordinator"



agents: array of [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Full `agent` definitions the coordinator may spawn as session threads.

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

BetaManagedAgentsSessionMultiagent20261001 object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, as copied to the `session` at creation.

type: "multiagent\_20261001"



advisor: [BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



BetaManagedAgentsMultiagentAdvisorEnabled object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



BetaManagedAgentsMultiagentAdvisorDisabled object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: [BetaManagedAgentsSessionMultiagentSubagents](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



BetaManagedAgentsSessionMultiagentSubagentsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.



BetaManagedAgentsMultiagentSubagentsDisabled object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: [BetaManagedAgentsSessionMultiagentWorkflows](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



BetaManagedAgentsSessionMultiagentWorkflowsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.



BetaManagedAgentsMultiagentWorkflowsDisabled object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



BetaManagedAgentsSessionMultiagentCoordinator object{ type: "coordinator", agents }

Resolved coordinator topology with full agent definitions for each roster member.

type: "coordinator"



agents: array of [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) or [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Full `agent` definitions the coordinator may spawn as session threads.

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

BetaManagedAgentsSessionMultiagentSubagents = [BetaManagedAgentsSessionMultiagentSubagentsEnabled](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsMultiagentSubagentsDisabled](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



BetaManagedAgentsSessionMultiagentSubagentsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



BetaManagedAgentsMultiagentInlineAgentsEnabled object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



BetaManagedAgentsMultiagentInlineAgentsDisabled object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, description, 8 more }

Full `agent` definitions of the predefined agents, which are saved agents that this agent can spawn as session threads.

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

BetaManagedAgentsMultiagentSubagentsDisabled object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



BetaManagedAgentsSessionMultiagentSubagentsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



BetaManagedAgentsMultiagentInlineAgentsEnabled object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



BetaManagedAgentsMultiagentInlineAgentsDisabled object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, description, 8 more }

Full `agent` definitions of the predefined agents, which are saved agents that this agent can spawn as session threads.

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

BetaManagedAgentsSessionMultiagentWorkflows = [BetaManagedAgentsSessionMultiagentWorkflowsEnabled](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsMultiagentWorkflowsDisabled](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



BetaManagedAgentsSessionMultiagentWorkflowsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



BetaManagedAgentsMultiagentInlineAgentsEnabled object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



BetaManagedAgentsMultiagentInlineAgentsDisabled object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, description, 8 more }

Full `agent` definitions of the predefined agents, which are saved agents that a run's plan can use.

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

BetaManagedAgentsMultiagentWorkflowsDisabled object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



BetaManagedAgentsSessionMultiagentWorkflowsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



BetaManagedAgentsMultiagentInlineAgentsEnabled object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



BetaManagedAgentsMultiagentInlineAgentsDisabled object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01) { type: "agent", id, description, 8 more }

Full `agent` definitions of the predefined agents, which are saved agents that a run's plan can use.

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

BetaManagedAgentsSessionMultiagent20261001 object{ type: "multiagent\_20261001", advisor, subagents, workflows }

Resolved multiagent configuration with three members, as copied to the `session` at creation.

type: "multiagent\_20261001"



advisor: [BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/http/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



BetaManagedAgentsMultiagentAdvisorEnabled object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



BetaManagedAgentsMultiagentAdvisorDisabled object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: [BetaManagedAgentsSessionMultiagentSubagents](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



BetaManagedAgentsSessionMultiagentSubagentsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.



BetaManagedAgentsMultiagentSubagentsDisabled object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: [BetaManagedAgentsSessionMultiagentWorkflows](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



BetaManagedAgentsSessionMultiagentWorkflowsEnabled object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.



BetaManagedAgentsMultiagentWorkflowsDisabled object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



BetaManagedAgentsSessionStats object{ active\_seconds, duration\_seconds }

Timing statistics for a session.



active\_seconds: optional number

Cumulative time in seconds the session spent in `running` status. Excludes idle time.

formatdouble



duration\_seconds: optional number

Elapsed time since session creation in seconds. For terminated sessions, frozen at the final update.

formatdouble



BetaManagedAgentsSessionUpdatedEvent object{ type: "session.updated", id, processed\_at, 4 more }

Emitted when an UpdateSession request changed at least one field. Carries only the fields that changed; absent fields were not part of the update. The new configuration applies from the next turn.

type: "session.updated"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when the update was applied.

formatdate-time



agent: optional [BetaManagedAgentsSessionAgent](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "agent", id, description, 9 more } or null

The session's effective agent configuration after the update. Present only when the update changed `agent` (tools or mcp\_servers); when present it is the full materialised snapshot, not a diff.



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

The session's budget after the update: the new budget when set or replaced, or null when the update removed it. Present only when the update changed the budget.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.

metadata: optional map[string]

The session's full metadata bag after the update. Present when the update set non-empty metadata; absent when metadata was unchanged or cleared to empty.

title: optional string or null

The session's new title. Present only when the update changed it.



BetaManagedAgentsSessionUsage object{ active\_seconds, cache\_creation, cache\_read\_input\_tokens, 4 more }

Cumulative token usage for a session across all turns.



active\_seconds: optional number

Cumulative time in seconds during which the session had at least one thread in running status. Overlapping activity from concurrent threads is counted once, unlike `stats.active_seconds`, which sums each thread's own active time. This is the duration the session's runtime cost is priced on.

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

Cumulative list cost of the session across all turns, priced at public list rates. Absent until cost tracking is available for the session.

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

Cumulative server-executed tool usage across all turns. Absent until server-tool tracking is available for the session.



web\_fetch\_requests: optional number

Number of server-executed web fetch requests.

formatint32



web\_search\_requests: optional number

Number of server-executed web search requests.

formatint32



BetaManagedAgentsSessionUsageEvent object{ type: "session.usage", id, processed\_at, 2 more }

Periodic snapshot of the session's cumulative usage and tracked list cost.

type: "session.usage"

id: string

Unique identifier for this event.



processed\_at: string

Timestamp when the snapshot was taken.

formatdate-time



usage: [BetaManagedAgentsSessionUsageSnapshot](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { active\_seconds, cache\_creation, cache\_read\_input\_tokens, 4 more }

The session's cumulative usage at the snapshot time.



budget: optional [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) { type: "limit", max\_list\_cost } or null

The session's configured budget at the snapshot time, or null when the session has no budget.

type: "limit"



max\_list\_cost: [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01) { amount, currency }

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

amount: string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

currency: [BetaCurrency](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



BetaManagedAgentsStartEvent object{ type: "event\_start", event }

Opens a preview of a buffered event. Carries the previewed event's type and id only. Followed by zero or more event\_delta events with the same event id, normally concluded by the buffered event carrying that id. If the producing model request ends without that event (an error or interrupt mid-stream), its terminal span.model\_request\_end closes the preview. Only sent on stream connections that opt in via event\_deltas; never appears in event history.

type: "event\_start"



event: [BetaManagedAgentsStartEventPreview](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

The previewed event's type and id. The event type determines which delta types the preview's event\_delta events carry: agent.message events stream content\_delta fragments; agent.thinking previews are start-only — no deltas follow, and the buffered agent.thinking with the same id concludes them.

One of the following:



BetaManagedAgentsAgentMessagePreview object{ type: "agent.message", id }

type: "agent.message"

id: string

The id the buffered agent.message will carry if it is emitted. Matches the event\_id on this preview's event\_delta events.



BetaManagedAgentsAgentThinkingPreview object{ type: "agent.thinking", id }

type: "agent.thinking"

id: string

The id the buffered agent.thinking will carry if it is emitted. Start-only — no event\_delta events follow.



BetaManagedAgentsStartEventPreview = [BetaManagedAgentsAgentMessagePreview](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01) or [BetaManagedAgentsAgentThinkingPreview](https://platform.claude.com/docs/en/api/http/beta/sessions?version=2023-06-01)

One of the following:



BetaManagedAgentsAgentMessagePreview object{ type: "agent.message", id }

type: "agent.message"

id: string

The id the buffered agent.message will carry if it is emitted. Matches the event\_id on this preview's event\_delta events.



BetaManagedAgentsAgentThinkingPreview object{ type: "agent.thinking", id }

type: "agent.thinking"

id: string

The id the buffered agent.thinking will carry if it is emitted. Start-only — no event\_delta events follow.



BetaManagedAgentsSystemContentBlock object{ type: "text", text }

Content block in a mid-conversation system message. Text-only.

type: "text"



text: string

The text content.

minLength1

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

BetaManagedAgentsUserToolResultEvent object{ type: "user.tool\_result", id, tool\_use\_id, 4 more }

Event sent by the client providing the result of an agent-toolset tool execution. Only valid on `self_hosted` environments, where sandbox-routed tools are executed by the client rather than the server.

type: "user.tool\_result"

id: string

Unique identifier for this event.

tool\_use\_id: string

The id of the `agent.tool_use` event this result corresponds to, which can be found in the last `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list?version=2023-06-01) `stop_reason.event_ids` field.



content: optional array of [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsImageBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsDocumentBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) or [BetaManagedAgentsSearchResultBlock](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

The result content returned by the tool.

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

BetaManagedAgentsSearchResultBlock object{ type: "search\_result", citations, content, 2 more }

A block containing a web search result.

type: "search\_result"



citations: [BetaManagedAgentsSearchResultCitations](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { enabled }

Citation settings for this search result.

enabled: boolean

Whether citations are enabled for this search result.



content: array of [BetaManagedAgentsSearchResultContent](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01) { type: "text", text }

Array of text content blocks from the search result.

type: "text"



text: string

The text content.

minLength1



source: string

The URL source of the search result.

minLength1



title: string

The title of the search result.

minLength1

is\_error: optional boolean or null

Whether the tool execution resulted in an error.



processed\_at: optional string or null

Timestamp when this result was processed.

formatdate-time

session\_thread\_id: optional string or null

Set by the server to the subagent thread this result was routed to. Omitted when it was routed to the primary thread.

#### Sessions[Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events?version=2023-06-01)

##### [List Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Send Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events/send?version=2023-06-01)

POST/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Events](https://platform.claude.com/docs/en/api/http/beta/sessions/events/stream?version=2023-06-01)

GET/v1/sessions/{session\_id}/events/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Sessions[Resources](https://platform.claude.com/docs/en/api/http/beta/sessions/resources?version=2023-06-01)

##### [Add Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/add?version=2023-06-01)

POST/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Session Resources](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/update?version=2023-06-01)

POST/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session Resource](https://platform.claude.com/docs/en/api/http/beta/sessions/resources/delete?version=2023-06-01)

DELETE/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Sessions[Threads](https://platform.claude.com/docs/en/api/http/beta/sessions/threads?version=2023-06-01)

##### [List Session Threads](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Thread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/retrieve?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session Thread](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/archive?version=2023-06-01)

POST/v1/sessions/{session\_id}/threads/{thread\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### SessionsThreads[Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events?version=2023-06-01)

##### [List Session Thread Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/list?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Session Thread Events](https://platform.claude.com/docs/en/api/http/beta/sessions/threads/events/stream?version=2023-06-01)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fsessions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
