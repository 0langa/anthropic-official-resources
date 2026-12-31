# Sessions

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/sessions).

##### Endpoints

##### [Create Session](https://platform.claude.com/docs/en/api/go/beta/sessions/create?version=2023-06-01)

client.Beta.Sessions.New(ctx, params) (\*[BetaManagedAgentsSession](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01), error)

POST/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Sessions](https://platform.claude.com/docs/en/api/go/beta/sessions/list?version=2023-06-01)

client.Beta.Sessions.List(ctx, params) (\*BidirectionalPageCursor[[BetaManagedAgentsSession](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)], error)

GET/v1/sessions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session](https://platform.claude.com/docs/en/api/go/beta/sessions/retrieve?version=2023-06-01)

client.Beta.Sessions.Get(ctx, sessionID, query) (\*[BetaManagedAgentsSession](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01), error)

GET/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session](https://platform.claude.com/docs/en/api/go/beta/sessions/update?version=2023-06-01)

client.Beta.Sessions.Update(ctx, sessionID, params) (\*[BetaManagedAgentsSession](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01), error)

POST/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session](https://platform.claude.com/docs/en/api/go/beta/sessions/delete?version=2023-06-01)

client.Beta.Sessions.Delete(ctx, sessionID, body) (\*[BetaManagedAgentsDeletedSession](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01), error)

DELETE/v1/sessions/{session\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session](https://platform.claude.com/docs/en/api/go/beta/sessions/archive?version=2023-06-01)

client.Beta.Sessions.Archive(ctx, sessionID, body) (\*[BetaManagedAgentsSession](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01), error)

POST/v1/sessions/{session\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



type BetaManagedAgentsAdvisorParams struct { Type: "advisor"; Model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

Type BetaManagedAgentsAdvisorParamsType



Model string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsAgentMessagePreview struct { Type: "agent.message"; ID }

Type BetaManagedAgentsAgentMessagePreviewType

ID string

The id the buffered agent.message will carry if it is emitted. Matches the event\_id on this preview's event\_delta events.



type BetaManagedAgentsAgentParams struct { Type: "agent"; ID; Version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type BetaManagedAgentsAgentParamsType



ID string

The `agent` ID.

minLength1

maxLength128



Version int64 Optional

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



type BetaManagedAgentsAgentThinkingPreview struct { Type: "agent.thinking"; ID }

Type BetaManagedAgentsAgentThinkingPreviewType

ID string

The id the buffered agent.thinking will carry if it is emitted. Start-only — no event\_delta events follow.



type BetaManagedAgentsAgentWithOverridesParams struct { Type: "agent\_with\_overrides"; ID; MCPServers; /\* 5 more \*/ }

Reference to an `agent` plus optional configuration overrides. Each provided field replaces the agent's value for the caller's use; the agent resource is unchanged.

Type BetaManagedAgentsAgentWithOverridesParamsType



ID string

The `agent` ID.

minLength1

maxLength128



MCPServers [][BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Replacement MCP server list. Full replacement: the provided array becomes the MCP servers. Send an empty array to clear; omit to preserve the agent's servers.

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



Model [BetaManagedAgentsModelConfigParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Replacement model. Accepts the model string, e.g. `claude-opus-5-5`, or a `model_config` object. Omit to use the agent's model.

One of the following:



type BetaManagedAgentsModelConfigParams struct { ID; Effort; InferenceGeo; Speed }

An object that defines additional configuration control over model use



Skills [][BetaManagedAgentsSkillParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Replacement skill list. Full replacement: the provided array becomes the skills. Send an empty array to clear; omit to preserve the agent's skills.

One of the following:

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

System string Optional

Replacement system prompt. Up to 100,000 characters. Set to null to clear the agent's system prompt; omit to preserve it.

maxLength100000



Tools []BetaManagedAgentsAgentWithOverridesParamsToolUnion Optional

Replacement tool list. Full replacement: the provided array becomes the tool configuration. Send an empty array to clear; omit to preserve the agent's tools.

One of the following:



type BetaManagedAgentsAgentToolset20260401Params struct { Type: "agent\_toolset\_20260401"; Configs; DefaultConfig }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.



type BetaManagedAgentsMCPToolsetParams struct { Type: "mcp\_toolset"; MCPServerName; Configs; DefaultConfig }

Configuration for tools from an MCP server defined in `mcp_servers`.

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

Version int64 Optional

The specific `agent` version to use. Omit to use the latest version.

formatint32



type BetaManagedAgentsBranchCheckout struct { Type: "branch"; Name }

Type BetaManagedAgentsBranchCheckoutType



Name string

Branch name to check out.

minLength1

maxLength255



type BetaManagedAgentsBudgetLimit struct { Type: "limit"; MaxListCost }

A hard spend ceiling. The session stops issuing new model requests once the tracked list cost reaches `max_list_cost`.

Type BetaManagedAgentsBudgetLimitType



MaxListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



type BetaManagedAgentsCacheCreationUsage struct { Ephemeral1hInputTokens; Ephemeral5mInputTokens }

Prompt-cache creation token usage broken down by cache lifetime.



Ephemeral1hInputTokens int64 Optional

Tokens used to create 1-hour ephemeral cache entries.

formatint32



Ephemeral5mInputTokens int64 Optional

Tokens used to create 5-minute ephemeral cache entries.

formatint32



type BetaManagedAgentsCommitCheckout struct { Type: "commit"; Sha }

Type BetaManagedAgentsCommitCheckoutType



Sha string

Full commit SHA to check out.

minLength7

maxLength64



type BetaManagedAgentsDeletedSession struct { Type: "session\_deleted"; ID }

Confirmation that a `session` has been permanently deleted.

Type BetaManagedAgentsDeletedSessionType

ID string



type BetaManagedAgentsDeltaContent struct { Type: "content\_delta"; Content; Index }

Type BetaManagedAgentsDeltaContentType



Content [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

A partial element of the content array at index, typed like the element itself — the same shape the buffered agent.message carries in content.

Type BetaManagedAgentsTextBlockType



Text string

The text content.

minLength1

Index int64 Optional

Which entry in the previewed event's content array this fragment lands in. Insert content as that entry when the index is new; append to the existing entry otherwise.



type BetaManagedAgentsDeltaEvent struct { Type: "event\_delta"; Delta; EventID }

An incremental update to an event that is still being streamed. Deltas are best-effort and may stop early; when the buffered event with id == event\_id is produced it carries the complete content. A model request that ends early (an error or interrupt) produces no buffered event — its terminal span.model\_request\_end closes the preview. Only sent on stream connections that opt in via event\_deltas; never appears in event history.

Type BetaManagedAgentsDeltaEventType



Delta [BetaManagedAgentsDeltaContent](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

One fragment of the previewed event. The delta type is named for the previewed event's field it streams into: agent.message events stream content\_delta fragments, each a partial element of the content array.

Type BetaManagedAgentsDeltaContentType



Content [BetaManagedAgentsTextBlock](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

A partial element of the content array at index, typed like the element itself — the same shape the buffered agent.message carries in content.

Type BetaManagedAgentsTextBlockType



Text string

The text content.

minLength1

Index int64 Optional

Which entry in the previewed event's content array this fragment lands in. Insert content as that entry when the index is new; append to the existing entry otherwise.

EventID string

The id of the event being previewed. Matches event.id on the corresponding event\_start and the buffered event that reconciles the preview.



type BetaManagedAgentsDeltaType string

One of the following:

const BetaManagedAgentsDeltaTypeAgentMessage [BetaManagedAgentsDeltaType](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) = "agent.message"

const BetaManagedAgentsDeltaTypeAgentThinking [BetaManagedAgentsDeltaType](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) = "agent.thinking"



type BetaManagedAgentsFileResourceParams struct { Type: "file"; FileID; MountPath }

Mount a file uploaded via the Files API into the session.

Type BetaManagedAgentsFileResourceParamsType



FileID string

ID of a previously uploaded file.

minLength1

maxLength128



MountPath string Optional

Mount path in the container. Defaults to `/mnt/session/uploads/<file_id>`.

minLength1

maxLength4096



type BetaManagedAgentsGitHubRepositoryResourceParams struct { Type: "github\_repository"; URL; AuthorizationToken; /\* 2 more \*/ }

Mount a GitHub repository into the session's container.

Type BetaManagedAgentsGitHubRepositoryResourceParamsType



URL string

Github URL of the repository

minLength1

maxLength2048



AuthorizationToken string Optional

GitHub authorization token used to clone the repository. Required for private repositories; optional for public ones.

minLength1

maxLength4096



Checkout BetaManagedAgentsGitHubRepositoryResourceParamsCheckoutUnion Optional

Branch or commit to check out. Defaults to the repository's default branch.

One of the following:



type BetaManagedAgentsBranchCheckout struct { Type: "branch"; Name }

Type BetaManagedAgentsBranchCheckoutType



Name string

Branch name to check out.

minLength1

maxLength255



type BetaManagedAgentsCommitCheckout struct { Type: "commit"; Sha }

Type BetaManagedAgentsCommitCheckoutType



Sha string

Full commit SHA to check out.

minLength7

maxLength64



MountPath string Optional

Mount path in the container. Defaults to `/workspace/<repo-name>`.

minLength1

maxLength4096



type BetaManagedAgentsMemoryStoreResourceParam struct { Type: "memory\_store"; MemoryStoreID; Access; Instructions }

Parameters for attaching a memory store to an agent session.

Type BetaManagedAgentsMemoryStoreResourceParamType

MemoryStoreID string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



Access BetaManagedAgentsMemoryStoreResourceParamAccess Optional

Access mode for the mounted store. Defaults to read\_write. read\_only mounts the store as a read-only filesystem.

One of the following:

const BetaManagedAgentsMemoryStoreResourceParamAccessReadWrite BetaManagedAgentsMemoryStoreResourceParamAccess = "read\_write"

const BetaManagedAgentsMemoryStoreResourceParamAccessReadOnly BetaManagedAgentsMemoryStoreResourceParamAccess = "read\_only"



Instructions string Optional

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.

maxLength4096



type BetaManagedAgentsMultiagentUnion interface{…}

Resolved multiagent orchestration configuration as returned in API responses.

One of the following:



type BetaManagedAgentsMultiagentCoordinator struct { Type: "coordinator"; Agents }

Resolved coordinator topology with a concrete agent roster.

Type BetaManagedAgentsMultiagentCoordinatorType



Agents []BetaManagedAgentsMultiagentCoordinatorAgentUnion

Agents the coordinator may spawn as session threads, each resolved to a specific version.

One of the following:



type BetaManagedAgentsAgentReference struct { Type: "agent"; ID; Version }

A resolved agent reference with a concrete version.

Type BetaManagedAgentsAgentReferenceType

ID string



Version int64

formatint32



type BetaManagedAgentsAdvisor struct { Type: "advisor"; Model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

Type BetaManagedAgentsAdvisorType

Model string

The advisor model id.



type BetaManagedAgentsMultiagent20261001 struct { Type: "multiagent\_20261001"; Advisor; Subagents; Workflows }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

Type Multiagent20261001



Advisor [BetaManagedAgentsMultiagentAdvisorUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



type BetaManagedAgentsMultiagentAdvisorEnabled struct { Type: "enabled"; Model }

The session's primary thread can consult `model` mid-turn.

Type Enabled

Model string

The advisor model id.



type BetaManagedAgentsMultiagentAdvisorDisabled struct { Type: "disabled" }

The agent has no advisor.

Type Disabled



Subagents [BetaManagedAgentsMultiagentSubagentsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



Workflows [BetaManagedAgentsMultiagentWorkflowsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



type BetaManagedAgentsMultiagentParamsUnion interface{…}

Multiagent orchestration configuration.

One of the following:



type BetaManagedAgentsMultiagentCoordinatorParams struct { Type: "coordinator"; Agents }

A coordinator topology: the session's primary thread orchestrates work by spawning session threads, each running an agent drawn from the `agents` roster.

Type BetaManagedAgentsMultiagentCoordinatorParamsType



Agents [][BetaManagedAgentsMultiagentRosterEntryParamsUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).

One of the following:

string



type BetaManagedAgentsAgentParams struct { Type: "agent"; ID; Version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type BetaManagedAgentsAgentParamsType



ID string

The `agent` ID.

minLength1

maxLength128



Version int64 Optional

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



type BetaManagedAgentsMultiagentSelfParams struct { Type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type BetaManagedAgentsMultiagentSelfParamsType



type BetaManagedAgentsAdvisorParams struct { Type: "advisor"; Model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

Type BetaManagedAgentsAdvisorParamsType



Model string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsMultiagent20261001Params struct { Type: "multiagent\_20261001"; Advisor; Subagents; Workflows }

Multiagent configuration with three members, each enabled or disabled on its own. On an update, if the agent's stored `multiagent` also has type `multiagent_20261001`, this configuration is merged into the stored one, level by level, instead of replacing it. A key that the update omits keeps its stored value. A key sent as null takes its default, on create as well, so `"workflows": null` enables workflows. An object sent with a `type` other than the stored one replaces the stored object, and the keys that it omits take their defaults. A `predefined_agents` list that is sent replaces the stored list. Every object that is sent needs its `type`, and an enabled `advisor` needs its `model`. Other validation applies to the merged result.

Type Multiagent20261001



Advisor [BetaManagedAgentsMultiagentAdvisorParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

One of the following:



type BetaManagedAgentsMultiagentAdvisorEnabledParams struct { Type: "enabled"; Model }

The session's primary thread can consult `model` mid-turn.

Type Enabled



Model string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsMultiagentAdvisorDisabledParams struct { Type: "disabled" }

The agent has no advisor.

Type Disabled



Subagents [BetaManagedAgentsMultiagentSubagentsParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Whether the agent can spawn session threads. Defaults to enabled.

One of the following:



type BetaManagedAgentsMultiagentSubagentsEnabledParams struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



type BetaManagedAgentsMultiagentSubagentsDisabledParams struct { Type: "disabled" }

The agent cannot spawn session threads.

Type Disabled



Workflows [BetaManagedAgentsMultiagentWorkflowsParamsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Whether the agent can start workflow runs. Defaults to enabled.

One of the following:



type BetaManagedAgentsMultiagentWorkflowsEnabledParams struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



type BetaManagedAgentsMultiagentWorkflowsDisabledParams struct { Type: "disabled" }

The agent cannot start workflow runs.

Type Disabled



type BetaManagedAgentsMultiagentRosterEntryParamsUnion interface{…}

An entry in a multiagent roster: an agent ID string, a versioned agent reference, or `self`.

One of the following:

string



type BetaManagedAgentsAgentParams struct { Type: "agent"; ID; Version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type BetaManagedAgentsAgentParamsType



ID string

The `agent` ID.

minLength1

maxLength128



Version int64 Optional

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



type BetaManagedAgentsMultiagentSelfParams struct { Type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type BetaManagedAgentsMultiagentSelfParamsType



type BetaManagedAgentsAdvisorParams struct { Type: "advisor"; Model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

Type BetaManagedAgentsAdvisorParamsType



Model string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsOutcomeEvaluationResource struct { Type: "outcome\_evaluation"; CompletedAt; Description; /\* 4 more \*/ }

Evaluation state for a single outcome defined via a `define_outcome` event.

Type BetaManagedAgentsOutcomeEvaluationResourceType



CompletedAt Time

When the outcome reached a terminal result. Null while `pending`/`running`/`evaluating`.

formatdate-time

Description string

What the agent should produce.

Explanation string

Grader's verdict text from the most recent evaluation. For `satisfied`, explains why criteria are met; for `needs_revision` (intermediate), what's missing; for `failed`, why unrecoverable.



Iteration int64

0-indexed revision cycle the outcome is currently on.

formatint32

OutcomeID string

Server-generated outc\_ ID for this outcome.

Result string

Current evaluation state. `pending` before the agent begins work; `running` while producing or revising; `evaluating` while the grader scores; `satisfied`/`max_iterations_reached`/`failed`/`interrupted` are terminal.



type BetaManagedAgentsServerToolUsage struct { WebFetchRequests; WebSearchRequests }

Cumulative count of server-executed tool invocations, broken down by tool.



WebFetchRequests int64 Optional

Number of server-executed web fetch requests.

formatint32



WebSearchRequests int64 Optional

Number of server-executed web search requests.

formatint32



type BetaManagedAgentsSession struct { Type: "session"; ID; Agent; /\* 14 more \*/ }

A Managed Agents `session`.

Type BetaManagedAgentsSessionType

ID string



Agent [BetaManagedAgentsSessionAgent](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Resolved `agent` definition for a `session`. Snapshot of the `agent` at `session` creation time.



ArchivedAt Time

When the session was archived. Null if not archived.

formatdate-time



Budget [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

The session's enforced spend ceiling, or null when no budget is set.

Type BetaManagedAgentsBudgetLimitType



MaxListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



CreatedAt Time

A timestamp in RFC 3339 format

formatdate-time

EnvironmentID string

Metadata map[string]string



OutcomeEvaluations [][BetaManagedAgentsOutcomeEvaluationResource](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Per-outcome evaluation state. One entry per `define_outcome` event sent to the session.

Type BetaManagedAgentsOutcomeEvaluationResourceType



CompletedAt Time

When the outcome reached a terminal result. Null while `pending`/`running`/`evaluating`.

formatdate-time

Description string

What the agent should produce.

Explanation string

Grader's verdict text from the most recent evaluation. For `satisfied`, explains why criteria are met; for `needs_revision` (intermediate), what's missing; for `failed`, why unrecoverable.



Iteration int64

0-indexed revision cycle the outcome is currently on.

formatint32

OutcomeID string

Server-generated outc\_ ID for this outcome.

Result string

Current evaluation state. `pending` before the agent begins work; `running` while producing or revising; `evaluating` while the grader scores; `satisfied`/`max_iterations_reached`/`failed`/`interrupted` are terminal.



Resources [][BetaManagedAgentsSessionResourceUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01)

One of the following:



type BetaManagedAgentsGitHubRepositoryResource struct { Type: "github\_repository"; ID; CreatedAt; /\* 4 more \*/ }



type BetaManagedAgentsFileResource struct { Type: "file"; ID; CreatedAt; /\* 3 more \*/ }

Type BetaManagedAgentsFileResourceType

ID string



CreatedAt Time

A timestamp in RFC 3339 format

formatdate-time

FileID string

MountPath string



UpdatedAt Time

A timestamp in RFC 3339 format

formatdate-time



type BetaManagedAgentsMemoryStoreResource struct { Type: "memory\_store"; MemoryStoreID; Access; /\* 4 more \*/ }

A memory store attached to an agent session.

Type BetaManagedAgentsMemoryStoreResourceType

MemoryStoreID string

The memory store ID (memstore\_...). Must belong to the caller's organization and workspace.



Access BetaManagedAgentsMemoryStoreResourceAccess Optional

Access mode for the mounted store. Defaults to `read_write`. `read_only` mounts the store as a read-only filesystem.

One of the following:

const BetaManagedAgentsMemoryStoreResourceAccessReadWrite BetaManagedAgentsMemoryStoreResourceAccess = "read\_write"

const BetaManagedAgentsMemoryStoreResourceAccessReadOnly BetaManagedAgentsMemoryStoreResourceAccess = "read\_only"

Description string Optional

Description of the memory store, snapshotted at attach time. Rendered into the agent's system prompt. Empty string when the store has no description.



Instructions string Optional

Per-attachment guidance for the agent on how to use this store. Rendered into the memory section of the system prompt. Max 4096 chars.

maxLength4096

MountPath string Optional

Filesystem path where the store is mounted in the session container, e.g. /mnt/memory/user-preferences. Derived from the store's name. Output-only.

Name string Optional

Display name of the memory store, snapshotted at attach time. Later edits to the store's name do not propagate to this resource.



Stats [BetaManagedAgentsSessionStats](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Timing statistics for the session.



ActiveSeconds float64 Optional

Cumulative time in seconds the session spent in `running` status. Excludes idle time.

formatdouble



DurationSeconds float64 Optional

Elapsed time since session creation in seconds. For terminated sessions, frozen at the final update.

formatdouble



Status BetaManagedAgentsSessionStatus

One of the following:

const BetaManagedAgentsSessionStatusRescheduling BetaManagedAgentsSessionStatus = "rescheduling"

Transient error occurred, retrying automatically.

const BetaManagedAgentsSessionStatusRunning BetaManagedAgentsSessionStatus = "running"

Agent is actively executing.

const BetaManagedAgentsSessionStatusIdle BetaManagedAgentsSessionStatus = "idle"

Agent is waiting for input, including user messages or tool confirmations. Sessions start in idle.

const BetaManagedAgentsSessionStatusTerminated BetaManagedAgentsSessionStatus = "terminated"

Session has ended, either due to an error or completion.

Title string



UpdatedAt Time

A timestamp in RFC 3339 format

formatdate-time



Usage [BetaManagedAgentsSessionUsage](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Cumulative token usage for the session.

VaultIDs []string

Vault IDs attached to the session at creation. Empty when no vaults were supplied.

DeploymentID string Optional

Deployment ID when the session was created from a deployment reference. Null otherwise.



type BetaManagedAgentsSessionAgent struct { Type: "agent"; ID; Description; /\* 9 more \*/ }

Resolved `agent` definition for a `session`. Snapshot of the `agent` at `session` creation time.

Type BetaManagedAgentsSessionAgentType

ID string

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.



Multiagent [BetaManagedAgentsSessionMultiagentUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Resolved multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:

Name string



Skills []BetaManagedAgentsSessionAgentSkillUnion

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

Tools []BetaManagedAgentsSessionAgentToolUnion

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

Version int64

formatint32



type BetaManagedAgentsSessionAgentUpdateParam struct { MCPServers; Tools }

Mid-session agent configuration update. Only `tools` and `mcp_servers` are updatable. Full replacement: the provided array becomes the new value. To preserve existing entries, GET the session, modify the array, and POST it back.



MCPServers [][BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01) Optional

Replacement MCP server list. Full replacement: the provided array becomes the new value. Send an empty array to clear; omit to preserve.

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



Tools []BetaManagedAgentsSessionAgentUpdateToolUnionParam Optional

Replacement tool list. Full replacement: the provided array becomes the new value. Send an empty array to clear; omit to preserve.

One of the following:



type BetaManagedAgentsAgentToolset20260401Params struct { Type: "agent\_toolset\_20260401"; Configs; DefaultConfig }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.



type BetaManagedAgentsMCPToolsetParams struct { Type: "mcp\_toolset"; MCPServerName; Configs; DefaultConfig }

Configuration for tools from an MCP server defined in `mcp_servers`.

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

type BetaManagedAgentsSessionMultiagentUnion interface{…}

Resolved multiagent orchestration configuration as returned on a `session`.

One of the following:



type BetaManagedAgentsSessionMultiagentCoordinator struct { Type: "coordinator"; Agents }

Resolved coordinator topology with full agent definitions for each roster member.

Type BetaManagedAgentsSessionMultiagentCoordinatorType



Agents []BetaManagedAgentsSessionMultiagentCoordinatorAgentUnion

Full `agent` definitions the coordinator may spawn as session threads.

One of the following:



type BetaManagedAgentsSessionThreadAgent struct { Type: "agent"; ID; Description; /\* 8 more \*/ }

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.



type BetaManagedAgentsAdvisor struct { Type: "advisor"; Model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

Type BetaManagedAgentsAdvisorType

Model string

The advisor model id.



type BetaManagedAgentsSessionMultiagent20261001 struct { Type: "multiagent\_20261001"; Advisor; Subagents; Workflows }

Resolved multiagent configuration with three members, as copied to the `session` at creation.



type BetaManagedAgentsSessionMultiagentCoordinator struct { Type: "coordinator"; Agents }

Resolved coordinator topology with full agent definitions for each roster member.

Type BetaManagedAgentsSessionMultiagentCoordinatorType



Agents []BetaManagedAgentsSessionMultiagentCoordinatorAgentUnion

Full `agent` definitions the coordinator may spawn as session threads.

One of the following:



type BetaManagedAgentsSessionThreadAgent struct { Type: "agent"; ID; Description; /\* 8 more \*/ }

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.

Type BetaManagedAgentsSessionThreadAgentType

ID string

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.

Name string



Skills []BetaManagedAgentsSessionThreadAgentSkillUnion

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

Tools []BetaManagedAgentsSessionThreadAgentToolUnion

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

Version int64

formatint32



type BetaManagedAgentsAdvisor struct { Type: "advisor"; Model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

Type BetaManagedAgentsAdvisorType

Model string

The advisor model id.



type BetaManagedAgentsSessionMultiagentSubagentsUnion interface{…}

Whether the agent can spawn session threads.

One of the following:



type BetaManagedAgentsSessionMultiagentSubagentsEnabled struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can spawn session threads.

Type Enabled



InlineAgents [BetaManagedAgentsMultiagentInlineAgentsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



type BetaManagedAgentsMultiagentInlineAgentsEnabled struct { Type: "enabled" }

The agent can define inline agents.

Type Enabled



type BetaManagedAgentsMultiagentInlineAgentsDisabled struct { Type: "disabled" }

The agent cannot define inline agents.

Type Disabled



PredefinedAgents [][BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Full `agent` definitions of the predefined agents, which are saved agents that this agent can spawn as session threads.

Type BetaManagedAgentsSessionThreadAgentType

ID string

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.

Name string



Skills []BetaManagedAgentsSessionThreadAgentSkillUnion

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

Tools []BetaManagedAgentsSessionThreadAgentToolUnion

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

Version int64

formatint32



type BetaManagedAgentsMultiagentSubagentsDisabled struct { Type: "disabled" }

The agent cannot spawn session threads.

Type Disabled



type BetaManagedAgentsSessionMultiagentSubagentsEnabled struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can spawn session threads.

Type Enabled



InlineAgents [BetaManagedAgentsMultiagentInlineAgentsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



type BetaManagedAgentsMultiagentInlineAgentsEnabled struct { Type: "enabled" }

The agent can define inline agents.

Type Enabled



type BetaManagedAgentsMultiagentInlineAgentsDisabled struct { Type: "disabled" }

The agent cannot define inline agents.

Type Disabled



PredefinedAgents [][BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Full `agent` definitions of the predefined agents, which are saved agents that this agent can spawn as session threads.

Type BetaManagedAgentsSessionThreadAgentType

ID string

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.

Name string



Skills []BetaManagedAgentsSessionThreadAgentSkillUnion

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

Tools []BetaManagedAgentsSessionThreadAgentToolUnion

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

Version int64

formatint32



type BetaManagedAgentsSessionMultiagentWorkflowsUnion interface{…}

Whether the agent can start workflow runs.

One of the following:



type BetaManagedAgentsSessionMultiagentWorkflowsEnabled struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can start workflow runs.

Type Enabled



InlineAgents [BetaManagedAgentsMultiagentInlineAgentsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



type BetaManagedAgentsMultiagentInlineAgentsEnabled struct { Type: "enabled" }

The agent can define inline agents.

Type Enabled



type BetaManagedAgentsMultiagentInlineAgentsDisabled struct { Type: "disabled" }

The agent cannot define inline agents.

Type Disabled



PredefinedAgents [][BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Full `agent` definitions of the predefined agents, which are saved agents that a run's plan can use.

Type BetaManagedAgentsSessionThreadAgentType

ID string

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.

Name string



Skills []BetaManagedAgentsSessionThreadAgentSkillUnion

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

Tools []BetaManagedAgentsSessionThreadAgentToolUnion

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

Version int64

formatint32



type BetaManagedAgentsMultiagentWorkflowsDisabled struct { Type: "disabled" }

The agent cannot start workflow runs.

Type Disabled



type BetaManagedAgentsSessionMultiagentWorkflowsEnabled struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can start workflow runs.

Type Enabled



InlineAgents [BetaManagedAgentsMultiagentInlineAgentsUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



type BetaManagedAgentsMultiagentInlineAgentsEnabled struct { Type: "enabled" }

The agent can define inline agents.

Type Enabled



type BetaManagedAgentsMultiagentInlineAgentsDisabled struct { Type: "disabled" }

The agent cannot define inline agents.

Type Disabled



PredefinedAgents [][BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Full `agent` definitions of the predefined agents, which are saved agents that a run's plan can use.

Type BetaManagedAgentsSessionThreadAgentType

ID string

Description string



ExecutionIdentity [BetaManagedAgentsExecutionIdentityUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



Model [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Model identifier and configuration.

Name string



Skills []BetaManagedAgentsSessionThreadAgentSkillUnion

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

Tools []BetaManagedAgentsSessionThreadAgentToolUnion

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

Version int64

formatint32



type BetaManagedAgentsSessionMultiagent20261001 struct { Type: "multiagent\_20261001"; Advisor; Subagents; Workflows }

Resolved multiagent configuration with three members, as copied to the `session` at creation.

Type Multiagent20261001



Advisor [BetaManagedAgentsMultiagentAdvisorUnion](https://platform.claude.com/docs/en/api/go/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



type BetaManagedAgentsMultiagentAdvisorEnabled struct { Type: "enabled"; Model }

The session's primary thread can consult `model` mid-turn.

Type Enabled

Model string

The advisor model id.



type BetaManagedAgentsMultiagentAdvisorDisabled struct { Type: "disabled" }

The agent has no advisor.

Type Disabled



Subagents [BetaManagedAgentsSessionMultiagentSubagentsUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



type BetaManagedAgentsSessionMultiagentSubagentsEnabled struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can spawn session threads.



type BetaManagedAgentsMultiagentSubagentsDisabled struct { Type: "disabled" }

The agent cannot spawn session threads.

Type Disabled



Workflows [BetaManagedAgentsSessionMultiagentWorkflowsUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



type BetaManagedAgentsSessionMultiagentWorkflowsEnabled struct { Type: "enabled"; InlineAgents; PredefinedAgents }

The agent can start workflow runs.



type BetaManagedAgentsMultiagentWorkflowsDisabled struct { Type: "disabled" }

The agent cannot start workflow runs.

Type Disabled



type BetaManagedAgentsSessionStats struct { ActiveSeconds; DurationSeconds }

Timing statistics for a session.



ActiveSeconds float64 Optional

Cumulative time in seconds the session spent in `running` status. Excludes idle time.

formatdouble



DurationSeconds float64 Optional

Elapsed time since session creation in seconds. For terminated sessions, frozen at the final update.

formatdouble



type BetaManagedAgentsSessionUpdatedEvent struct { Type: "session.updated"; ID; ProcessedAt; /\* 4 more \*/ }

Emitted when an UpdateSession request changed at least one field. Carries only the fields that changed; absent fields were not part of the update. The new configuration applies from the next turn.

Type BetaManagedAgentsSessionUpdatedEventType

ID string

Unique identifier for this event.



ProcessedAt Time

Timestamp when the update was applied.

formatdate-time



Agent [BetaManagedAgentsSessionAgent](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

The session's effective agent configuration after the update. Present only when the update changed `agent` (tools or mcp\_servers); when present it is the full materialised snapshot, not a diff.



Budget [BetaManagedAgentsBudgetLimit](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

The session's budget after the update: the new budget when set or replaced, or null when the update removed it. Present only when the update changed the budget.

Type BetaManagedAgentsBudgetLimitType



MaxListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.

Metadata map[string]string Optional

The session's full metadata bag after the update. Present when the update set non-empty metadata; absent when metadata was unchanged or cleared to empty.

Title string Optional

The session's new title. Present only when the update changed it.



type BetaManagedAgentsSessionUsage struct { ActiveSeconds; CacheCreation; CacheReadInputTokens; /\* 4 more \*/ }

Cumulative token usage for a session across all turns.



ActiveSeconds float64 Optional

Cumulative time in seconds during which the session had at least one thread in running status. Overlapping activity from concurrent threads is counted once, unlike `stats.active_seconds`, which sums each thread's own active time. This is the duration the session's runtime cost is priced on.

formatdouble



CacheCreation [BetaManagedAgentsCacheCreationUsage](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Tokens used to create prompt cache entries, broken down by cache TTL.



Ephemeral1hInputTokens int64 Optional

Tokens used to create 1-hour ephemeral cache entries.

formatint32



Ephemeral5mInputTokens int64 Optional

Tokens used to create 5-minute ephemeral cache entries.

formatint32



CacheReadInputTokens int64 Optional

Total tokens read from prompt cache.

formatint32



InputTokens int64 Optional

Total input tokens consumed across all turns.

formatint32



ListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) Optional

Cumulative list cost of the session across all turns, priced at public list rates. Absent until cost tracking is available for the session.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



OutputTokens int64 Optional

Total output tokens generated across all turns.

formatint32



ServerToolUse [BetaManagedAgentsServerToolUsage](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Cumulative server-executed tool usage across all turns. Absent until server-tool tracking is available for the session.



WebFetchRequests int64 Optional

Number of server-executed web fetch requests.

formatint32



WebSearchRequests int64 Optional

Number of server-executed web search requests.

formatint32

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

ActiveSeconds float64 Optional

Cumulative time in seconds during which the session had at least one thread in running status. Overlapping activity from concurrent threads is counted once. This is the duration the session's runtime cost is priced on.

formatdouble



CacheCreation [BetaManagedAgentsCacheCreationUsage](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Tokens used to create prompt cache entries, broken down by cache TTL.



Ephemeral1hInputTokens int64 Optional

Tokens used to create 1-hour ephemeral cache entries.

formatint32



Ephemeral5mInputTokens int64 Optional

Tokens used to create 5-minute ephemeral cache entries.

formatint32



CacheReadInputTokens int64 Optional

Total tokens read from prompt cache.

formatint32



InputTokens int64 Optional

Total input tokens consumed across all turns.

formatint32



ListCost [BetaMonetaryAmount](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01) Optional

Cumulative list cost of the session across all turns, priced at public list rates.

Amount string

Amount in minor units of the currency, as an integer decimal string with no leading zeros: "2500" is $25.00 and "50" is fifty cents. A string rather than a number so no float rounding is ever applied.

Currency [BetaCurrency](https://platform.claude.com/docs/en/api/go/beta?version=2023-06-01)

Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced.



OutputTokens int64 Optional

Total output tokens generated across all turns.

formatint32



ServerToolUse [BetaManagedAgentsServerToolUsage](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01) Optional

Cumulative server-executed tool usage across all turns.



WebFetchRequests int64 Optional

Number of server-executed web fetch requests.

formatint32



WebSearchRequests int64 Optional

Number of server-executed web search requests.

formatint32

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

type BetaManagedAgentsStartEvent struct { Type: "event\_start"; Event }

Opens a preview of a buffered event. Carries the previewed event's type and id only. Followed by zero or more event\_delta events with the same event id, normally concluded by the buffered event carrying that id. If the producing model request ends without that event (an error or interrupt mid-stream), its terminal span.model\_request\_end closes the preview. Only sent on stream connections that opt in via event\_deltas; never appears in event history.

Type BetaManagedAgentsStartEventType



Event [BetaManagedAgentsStartEventPreviewUnion](https://platform.claude.com/docs/en/api/go/beta/sessions?version=2023-06-01)

The previewed event's type and id. The event type determines which delta types the preview's event\_delta events carry: agent.message events stream content\_delta fragments; agent.thinking previews are start-only — no deltas follow, and the buffered agent.thinking with the same id concludes them.

One of the following:



type BetaManagedAgentsAgentMessagePreview struct { Type: "agent.message"; ID }

Type BetaManagedAgentsAgentMessagePreviewType

ID string

The id the buffered agent.message will carry if it is emitted. Matches the event\_id on this preview's event\_delta events.



type BetaManagedAgentsAgentThinkingPreview struct { Type: "agent.thinking"; ID }

Type BetaManagedAgentsAgentThinkingPreviewType

ID string

The id the buffered agent.thinking will carry if it is emitted. Start-only — no event\_delta events follow.



type BetaManagedAgentsStartEventPreviewUnion interface{…}

One of the following:



type BetaManagedAgentsAgentMessagePreview struct { Type: "agent.message"; ID }

Type BetaManagedAgentsAgentMessagePreviewType

ID string

The id the buffered agent.message will carry if it is emitted. Matches the event\_id on this preview's event\_delta events.



type BetaManagedAgentsAgentThinkingPreview struct { Type: "agent.thinking"; ID }

Type BetaManagedAgentsAgentThinkingPreviewType

ID string

The id the buffered agent.thinking will carry if it is emitted. Start-only — no event\_delta events follow.



type BetaManagedAgentsSystemContentBlock struct { Type: "text"; Text }

Content block in a mid-conversation system message. Text-only.

Type BetaManagedAgentsSystemContentBlockType



Text string

The text content.

minLength1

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

type BetaManagedAgentsUserToolResultEvent struct { Type: "user.tool\_result"; ID; ToolUseID; /\* 4 more \*/ }

Event sent by the client providing the result of an agent-toolset tool execution. Only valid on `self_hosted` environments, where sandbox-routed tools are executed by the client rather than the server.

Type BetaManagedAgentsUserToolResultEventType

ID string

Unique identifier for this event.

ToolUseID string

The id of the `agent.tool_use` event this result corresponds to, which can be found in the last `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list?version=2023-06-01) `stop_reason.event_ids` field.



Content []BetaManagedAgentsUserToolResultEventContentUnion Optional

The result content returned by the tool.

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

type BetaManagedAgentsImageBlock struct { Type: "image"; Source }

Image content specified directly as base64 data or as a reference via a URL.



type BetaManagedAgentsDocumentBlock struct { Type: "document"; Source; Context; Title }

Document content, either specified directly as base64 data, as text, or as a reference via a URL.



type BetaManagedAgentsSearchResultBlock struct { Type: "search\_result"; Citations; Content; /\* 2 more \*/ }

A block containing a web search result.

Type BetaManagedAgentsSearchResultBlockType



Citations [BetaManagedAgentsSearchResultCitations](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

Citation settings for this search result.

Enabled bool

Whether citations are enabled for this search result.



Content [][BetaManagedAgentsSearchResultContent](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

Array of text content blocks from the search result.

Type BetaManagedAgentsSearchResultContentType



Text string

The text content.

minLength1



Source string

The URL source of the search result.

minLength1



Title string

The title of the search result.

minLength1

IsError bool Optional

Whether the tool execution resulted in an error.



ProcessedAt Time Optional

Timestamp when this result was processed.

formatdate-time

SessionThreadID string Optional

Set by the server to the subagent thread this result was routed to. Omitted when it was routed to the primary thread.

#### Sessions[Events](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)

##### [List Events](https://platform.claude.com/docs/en/api/go/beta/sessions/events/list?version=2023-06-01)

client.Beta.Sessions.Events.List(ctx, sessionID, params) (\*PageCursor[[BetaManagedAgentsSessionEventUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)], error)

GET/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Send Events](https://platform.claude.com/docs/en/api/go/beta/sessions/events/send?version=2023-06-01)

client.Beta.Sessions.Events.Send(ctx, sessionID, params) (\*[BetaManagedAgentsSendSessionEvents](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01), error)

POST/v1/sessions/{session\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Events](https://platform.claude.com/docs/en/api/go/beta/sessions/events/stream?version=2023-06-01)

client.Beta.Sessions.Events.StreamEvents(ctx, sessionID, params) \*ssestream.Stream[[BetaManagedAgentsStreamSessionEventsUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)]

GET/v1/sessions/{session\_id}/events/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Sessions[Resources](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01)

##### [Add Session Resource](https://platform.claude.com/docs/en/api/go/beta/sessions/resources/add?version=2023-06-01)

client.Beta.Sessions.Resources.Add(ctx, sessionID, params) (\*[BetaManagedAgentsFileResource](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01), error)

POST/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Session Resources](https://platform.claude.com/docs/en/api/go/beta/sessions/resources/list?version=2023-06-01)

client.Beta.Sessions.Resources.List(ctx, sessionID, params) (\*PageCursor[[BetaManagedAgentsSessionResourceUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01)], error)

GET/v1/sessions/{session\_id}/resources

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Resource](https://platform.claude.com/docs/en/api/go/beta/sessions/resources/retrieve?version=2023-06-01)

client.Beta.Sessions.Resources.Get(ctx, resourceID, params) (\*[BetaSessionResourceGetResponseUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01), error)

GET/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Session Resource](https://platform.claude.com/docs/en/api/go/beta/sessions/resources/update?version=2023-06-01)

client.Beta.Sessions.Resources.Update(ctx, resourceID, params) (\*[BetaSessionResourceUpdateResponseUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01), error)

POST/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete Session Resource](https://platform.claude.com/docs/en/api/go/beta/sessions/resources/delete?version=2023-06-01)

client.Beta.Sessions.Resources.Delete(ctx, resourceID, params) (\*[BetaManagedAgentsDeleteSessionResource](https://platform.claude.com/docs/en/api/go/beta/sessions/resources?version=2023-06-01), error)

DELETE/v1/sessions/{session\_id}/resources/{resource\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### Sessions[Threads](https://platform.claude.com/docs/en/api/go/beta/sessions/threads?version=2023-06-01)

##### [List Session Threads](https://platform.claude.com/docs/en/api/go/beta/sessions/threads/list?version=2023-06-01)

client.Beta.Sessions.Threads.List(ctx, sessionID, params) (\*PageCursor[[BetaManagedAgentsSessionThread](https://platform.claude.com/docs/en/api/go/beta/sessions/threads?version=2023-06-01)], error)

GET/v1/sessions/{session\_id}/threads

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Session Thread](https://platform.claude.com/docs/en/api/go/beta/sessions/threads/retrieve?version=2023-06-01)

client.Beta.Sessions.Threads.Get(ctx, threadID, params) (\*[BetaManagedAgentsSessionThread](https://platform.claude.com/docs/en/api/go/beta/sessions/threads?version=2023-06-01), error)

GET/v1/sessions/{session\_id}/threads/{thread\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Session Thread](https://platform.claude.com/docs/en/api/go/beta/sessions/threads/archive?version=2023-06-01)

client.Beta.Sessions.Threads.Archive(ctx, threadID, params) (\*[BetaManagedAgentsSessionThread](https://platform.claude.com/docs/en/api/go/beta/sessions/threads?version=2023-06-01), error)

POST/v1/sessions/{session\_id}/threads/{thread\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

#### SessionsThreads[Events](https://platform.claude.com/docs/en/api/go/beta/sessions/threads/events?version=2023-06-01)

##### [List Session Thread Events](https://platform.claude.com/docs/en/api/go/beta/sessions/threads/events/list?version=2023-06-01)

client.Beta.Sessions.Threads.Events.List(ctx, threadID, params) (\*PageCursor[[BetaManagedAgentsSessionEventUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/events?version=2023-06-01)], error)

GET/v1/sessions/{session\_id}/threads/{thread\_id}/events

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Stream Session Thread Events](https://platform.claude.com/docs/en/api/go/beta/sessions/threads/events/stream?version=2023-06-01)

client.Beta.Sessions.Threads.Events.StreamEvents(ctx, threadID, params) \*ssestream.Stream[[BetaManagedAgentsStreamSessionThreadEventsUnion](https://platform.claude.com/docs/en/api/go/beta/sessions/threads?version=2023-06-01)]

GET/v1/sessions/{session\_id}/threads/{thread\_id}/stream

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fsessions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
