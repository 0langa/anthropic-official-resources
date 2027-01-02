# Agents

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/agents).

##### Endpoints

##### [Create Agent](https://platform.claude.com/docs/en/api/cli/beta/agents/create?version=2023-06-01)

$ ant beta:agents create

POST/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Agents](https://platform.claude.com/docs/en/api/cli/beta/agents/list?version=2023-06-01)

$ ant beta:agents list

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Agent](https://platform.claude.com/docs/en/api/cli/beta/agents/retrieve?version=2023-06-01)

$ ant beta:agents retrieve

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Agent](https://platform.claude.com/docs/en/api/cli/beta/agents/update?version=2023-06-01)

$ ant beta:agents update

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Agent](https://platform.claude.com/docs/en/api/cli/beta/agents/archive?version=2023-06-01)

$ ant beta:agents archive

POST/v1/agents/{agent\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



beta\_managed\_agents\_advisor: object{ type: "advisor", model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: "advisor"

model: string

The advisor model id.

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



beta\_managed\_agents\_agent\_reference: object{ type: "agent", id, version }

A resolved agent reference with a concrete version.

type: "agent"

id: string



version: number

formatint32



beta\_managed\_agents\_agent\_tool\_config: [BetaManagedAgentsBashToolConfig](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsEditToolConfig](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsReadToolConfig](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or 5 more

Configuration for a specific agent tool.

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

beta\_managed\_agents\_agent\_tool\_config\_params: [BetaManagedAgentsBashToolConfigParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsEditToolConfigParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsReadToolConfigParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or 5 more

Configuration override for a specific tool within a toolset.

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

beta\_managed\_agents\_agent\_toolset\_default\_config: object{ enabled, permission\_policy }

Resolved default configuration for agent tools.

enabled: boolean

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

beta\_managed\_agents\_agent\_toolset\_default\_config\_params: object{ enabled, permission\_policy }

Default configuration for all tools in a toolset.

enabled: optional boolean

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.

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

beta\_managed\_agents\_agent\_toolset20260401\_bash\_input: object{ command, restart, timeout\_ms }

Input payload for the `bash` tool of the
`agent_toolset_20260401` toolset. All fields are optional;
a normal invocation supplies `command`, while `restart=true`
(with no `command`) reboots the runner-side bash session.

command: optional string

Shell command to execute. Omit only when `restart` is true.

restart: optional boolean

When true, restart the persistent bash session instead of
running a command. Subsequent calls without `restart` will
run against the fresh session.



timeout\_ms: optional number

Per-call timeout in milliseconds. Defaults to the
runner-wide tool timeout when omitted or zero.

minimum0



beta\_managed\_agents\_agent\_toolset20260401\_edit\_input: object{ file\_path, new\_string, old\_string, replace\_all }

Input payload for the `edit` tool. Performs a string
replacement in the named file; by default `old_string` must
occur exactly once.

file\_path: string

Path of the file to edit.

new\_string: string

Replacement text.

old\_string: string

Substring to find and replace.

replace\_all: optional boolean

When true, replace every occurrence of `old_string`
instead of requiring a unique match.



beta\_managed\_agents\_agent\_toolset20260401\_glob\_input: object{ pattern, path }

Input payload for the `glob` tool. Returns paths matching a
doublestar glob pattern, newest first.

pattern: string

Doublestar glob pattern (e.g. `**/*.go`). Absolute patterns
are only permitted when the runner is configured to allow
them.

path: optional string

Optional directory root to search under. Defaults to the
runner's working directory.



beta\_managed\_agents\_agent\_toolset20260401\_grep\_input: object{ pattern, path }

Input payload for the `grep` tool. Searches file contents for
a regular expression, returning matching lines.

pattern: string

Regular expression to search for.

path: optional string

Optional directory root to search under. Defaults to the
runner's working directory.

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

beta\_managed\_agents\_agent\_toolset20260401\_read\_input: object{ file\_path, view\_range }

Input payload for the `read` tool. Reads file contents
relative to the runner's working directory (or absolute when
the runner permits).

file\_path: string

Path of the file to read.



view\_range: optional array of number

Optional `[start_line, end_line]` 1-indexed inclusive
range. When omitted the entire file is returned.
`end_line` of 0 or negative means "to end of file".

minItems2

maxItems2



beta\_managed\_agents\_agent\_toolset20260401\_write\_input: object{ content, file\_path }

Input payload for the `write` tool. Writes (overwriting) the
entire file contents.

content: string

Full file contents to write.

file\_path: string

Path of the file to write.



beta\_managed\_agents\_always\_allow\_policy: object{ type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



beta\_managed\_agents\_always\_ask\_policy: object{ type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



beta\_managed\_agents\_anthropic\_skill: object{ type: "anthropic", skill\_id, version }

A resolved Anthropic-managed skill.

type: "anthropic"

skill\_id: string

version: string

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

beta\_managed\_agents\_auto\_policy: object{ type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



beta\_managed\_agents\_aws\_role\_execution\_identity: object{ type: "aws\_role", role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



beta\_managed\_agents\_aws\_role\_execution\_identity\_params: object{ type: "aws\_role", role\_arn }

An AWS IAM role principal.

type: "aws\_role"



role\_arn: string

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



beta\_managed\_agents\_bash\_tool\_config: object{ type: "bash", enabled, name, permission\_policy }

Configuration for the bash tool.

type: "bash"

enabled: boolean

name: "bash"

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

beta\_managed\_agents\_bash\_tool\_config\_params: object{ type: "bash", name, enabled, permission\_policy }

Configuration override for the bash tool.

type: optional "bash"

name: "bash"

Must be "bash".

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

beta\_managed\_agents\_custom\_skill: object{ type: "custom", skill\_id, version }

A resolved user-created custom skill.

type: "custom"

skill\_id: string

version: string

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

beta\_managed\_agents\_custom\_tool\_input\_schema: object{ type: "object", properties, required }

JSON Schema for custom tool input parameters.

type: "object"

properties: optional map[unknown]

required: optional array of string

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

beta\_managed\_agents\_edit\_tool\_config: object{ type: "edit", enabled, name, permission\_policy }

Configuration for the edit tool.

type: "edit"

enabled: boolean

name: "edit"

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

beta\_managed\_agents\_edit\_tool\_config\_params: object{ type: "edit", name, enabled, permission\_policy }

Configuration override for the edit tool.

type: optional "edit"

name: "edit"

Must be "edit".

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

beta\_managed\_agents\_effort\_high: object{ type: "high" }

High effort. Favors reasoning depth.

type: "high"



beta\_managed\_agents\_effort\_low: object{ type: "low" }

Low effort. Favors latency over reasoning depth.

type: "low"



beta\_managed\_agents\_effort\_max: object{ type: "max" }

Maximum effort. Favors reasoning depth over latency.

type: "max"



beta\_managed\_agents\_effort\_medium: object{ type: "medium" }

Medium effort. Balances latency and reasoning depth.

type: "medium"



beta\_managed\_agents\_effort\_xhigh: object{ type: "xhigh" }

Extra-high effort. Not all models accept this level.

type: "xhigh"



beta\_managed\_agents\_execution\_identity: [BetaManagedAgentsAWSRoleExecutionIdentity](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsServiceAccountExecutionIdentity](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Execution principal for runs of this agent as returned in API responses.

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

beta\_managed\_agents\_execution\_identity\_params: [BetaManagedAgentsAWSRoleExecutionIdentityParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsServiceAccountExecutionIdentityParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Execution principal for runs of this agent: `service_account` (the default) or `aws_role`.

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

beta\_managed\_agents\_glob\_tool\_config: object{ type: "glob", enabled, name, permission\_policy }

Configuration for the glob tool.

type: "glob"

enabled: boolean

name: "glob"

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

beta\_managed\_agents\_glob\_tool\_config\_params: object{ type: "glob", name, enabled, permission\_policy }

Configuration override for the glob tool.

type: optional "glob"

name: "glob"

Must be "glob".

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

beta\_managed\_agents\_grep\_tool\_config: object{ type: "grep", enabled, name, permission\_policy }

Configuration for the grep tool.

type: "grep"

enabled: boolean

name: "grep"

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

beta\_managed\_agents\_grep\_tool\_config\_params: object{ type: "grep", name, enabled, permission\_policy }

Configuration override for the grep tool.

type: optional "grep"

name: "grep"

Must be "grep".

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

beta\_managed\_agents\_mcp\_server\_url\_definition: object{ type: "url", name, url }

URL-based MCP server connection as returned in API responses.

type: "url"

name: string

url: string



beta\_managed\_agents\_mcp\_tool\_config: object{ enabled, name, permission\_policy }

Resolved configuration for a specific MCP tool.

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

beta\_managed\_agents\_mcp\_tool\_config\_params: object{ name, enabled, permission\_policy }

Configuration override for a specific MCP tool.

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

beta\_managed\_agents\_mcp\_toolset\_default\_config: object{ enabled, permission\_policy }

Resolved default configuration for all tools from an MCP server.

enabled: boolean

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

beta\_managed\_agents\_mcp\_toolset\_default\_config\_params: object{ enabled, permission\_policy }

Default configuration for all tools from an MCP server.

enabled: optional boolean

Whether tools are enabled by default. Defaults to true if not specified.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Default permission policy for tools from this server.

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

beta\_managed\_agents\_model\_config: object{ id, effort, inference\_geo, speed }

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

beta\_managed\_agents\_multiagent\_advisor: [BetaManagedAgentsMultiagentAdvisorEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentAdvisorDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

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

beta\_managed\_agents\_multiagent\_advisor\_disabled: object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



beta\_managed\_agents\_multiagent\_advisor\_disabled\_params: object{ type: "disabled" }

The agent has no advisor.

type: "disabled"



beta\_managed\_agents\_multiagent\_advisor\_enabled: object{ type: "enabled", model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.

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

beta\_managed\_agents\_multiagent\_advisor\_params: [BetaManagedAgentsMultiagentAdvisorEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentAdvisorDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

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

beta\_managed\_agents\_multiagent\_inline\_agents: [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled\_params: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled\_params: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_params: [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled\_params: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled\_params: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



beta\_managed\_agents\_multiagent\_predefined\_agent\_params: string or [BetaManagedAgentsAgentParams](https://platform.claude.com/docs/en/api/cli/beta/sessions?version=2023-06-01) or [BetaManagedAgentsMultiagentSelfParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

One agent in a `predefined_agents` list. It is an agent ID string, an `agent` reference with an optional `version`, or `self` for the agent that owns this configuration.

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

beta\_managed\_agents\_multiagent\_self\_params: object{ type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



beta\_managed\_agents\_multiagent\_subagents: [BetaManagedAgentsMultiagentSubagentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentSubagentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.



beta\_managed\_agents\_multiagent\_subagents\_enabled: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "agent", id, version }

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



beta\_managed\_agents\_multiagent\_subagents\_disabled: object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



beta\_managed\_agents\_multiagent\_subagents\_disabled: object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



beta\_managed\_agents\_multiagent\_subagents\_disabled\_params: object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



beta\_managed\_agents\_multiagent\_subagents\_enabled: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "agent", id, version }

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



beta\_managed\_agents\_multiagent\_subagents\_enabled\_params: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents: optional [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled\_params: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled\_params: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: optional array of [BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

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

beta\_managed\_agents\_multiagent\_subagents\_params: [BetaManagedAgentsMultiagentSubagentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentSubagentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.



beta\_managed\_agents\_multiagent\_subagents\_enabled\_params: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents: optional [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled\_params: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled\_params: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: optional array of [BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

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

beta\_managed\_agents\_multiagent\_subagents\_disabled\_params: object{ type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



beta\_managed\_agents\_multiagent\_workflows: [BetaManagedAgentsMultiagentWorkflowsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentWorkflowsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.



beta\_managed\_agents\_multiagent\_workflows\_enabled: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "agent", id, version }

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



beta\_managed\_agents\_multiagent\_workflows\_disabled: object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



beta\_managed\_agents\_multiagent\_workflows\_disabled: object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



beta\_managed\_agents\_multiagent\_workflows\_disabled\_params: object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



beta\_managed\_agents\_multiagent\_workflows\_enabled: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: array of [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "agent", id, version }

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



beta\_managed\_agents\_multiagent\_workflows\_enabled\_params: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents: optional [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled\_params: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled\_params: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: optional array of [BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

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

beta\_managed\_agents\_multiagent\_workflows\_params: [BetaManagedAgentsMultiagentWorkflowsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentWorkflowsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.



beta\_managed\_agents\_multiagent\_workflows\_enabled\_params: object{ type: "enabled", inline\_agents, predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents: optional [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



beta\_managed\_agents\_multiagent\_inline\_agents\_enabled\_params: object{ type: "enabled" }

The agent can define inline agents.

type: "enabled"



beta\_managed\_agents\_multiagent\_inline\_agents\_disabled\_params: object{ type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: optional array of [BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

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

beta\_managed\_agents\_multiagent\_workflows\_disabled\_params: object{ type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"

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

beta\_managed\_agents\_read\_tool\_config: object{ type: "read", enabled, name, permission\_policy }

Configuration for the read tool.

type: "read"

enabled: boolean

name: "read"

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

beta\_managed\_agents\_read\_tool\_config\_params: object{ type: "read", name, enabled, permission\_policy }

Configuration override for the read tool.

type: optional "read"

name: "read"

Must be "read".

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

beta\_managed\_agents\_service\_account\_execution\_identity: object{ type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



beta\_managed\_agents\_service\_account\_execution\_identity\_params: object{ type: "service\_account" }

The Anthropic-managed service account — the default execution principal. Carries no identifier.

type: "service\_account"



beta\_managed\_agents\_session\_thread\_agent: object{ type: "agent", id, description, 8 more }

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.

type: "agent"

id: string

description: string



execution\_identity: [BetaManagedAgentsAWSRoleExecutionIdentity](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsServiceAccountExecutionIdentity](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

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



model: object{ id, effort, inference\_geo, speed }

Model identifier and configuration.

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

version: number

formatint32



beta\_managed\_agents\_skill\_params: [BetaManagedAgentsAnthropicSkillParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsCustomSkillParams](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Skill to load in the session container.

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

beta\_managed\_agents\_url\_mcp\_server\_params: object{ type: "url", name, url }

URL-based MCP server connection.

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

beta\_managed\_agents\_user\_location: object{ type: "approximate", city, country, 2 more }

Approximate user location for search result localization.

type: "approximate"

Location precision. Only "approximate" is supported.



city: optional string

City name.

minLength1

maxLength255

country: optional string

Two-letter ISO 3166-1 country code, uppercase.



region: optional string

Region or state name.

minLength1

maxLength255



timezone: optional string

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



beta\_managed\_agents\_web\_fetch\_tool\_config: object{ type: "web\_fetch", enabled, name, 5 more }

Configuration for the web\_fetch tool.

type: "web\_fetch"

enabled: boolean

name: "web\_fetch"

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

url\_sources: object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.

allowed\_domains: optional array of string

blocked\_domains: optional array of string



max\_content\_tokens: optional number

formatint32



beta\_managed\_agents\_web\_fetch\_tool\_config\_params: object{ type: "web\_fetch", name, allowed\_domains, 5 more }

Configuration override for the web\_fetch tool.

type: optional "web\_fetch"

name: "web\_fetch"

Must be "web\_fetch".

allowed\_domains: optional array of string

Only fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

blocked\_domains: optional array of string

Never fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



max\_content\_tokens: optional number

Maximum number of tokens of fetched text content to include in context per call. Does not apply to binary content such as PDFs.

formatint32



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

url\_sources: optional object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute URLs the tool may fetch. Omit to allow every source.



beta\_managed\_agents\_web\_fetch\_url\_source\_all: object{ type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



beta\_managed\_agents\_web\_fetch\_url\_source\_except: object{ type: "except", tools }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: "except"



tools: array of [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "tool\_reference", name }

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_none: object{ type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



beta\_managed\_agents\_web\_fetch\_url\_source\_only: object{ type: "only", tools }

Only the named tools' results contribute URLs that may be fetched.

type: "only"



tools: array of [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "tool\_reference", name }

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_shorthand: "all" or "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

"all"

"none"



beta\_managed\_agents\_web\_fetch\_url\_source\_tool\_filter: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.



beta\_managed\_agents\_web\_fetch\_url\_source\_all: object{ type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



beta\_managed\_agents\_web\_fetch\_url\_source\_none: object{ type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



beta\_managed\_agents\_web\_fetch\_url\_source\_only: object{ type: "only", tools }

Only the named tools' results contribute URLs that may be fetched.

type: "only"



tools: array of [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "tool\_reference", name }

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_except: object{ type: "except", tools }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: "except"



tools: array of [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "tool\_reference", name }

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_tool\_filter\_params: [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched. Accepts the string "all" or "none", or an object whose type is "all", "none", "only" or "except". Responses use the object form.



beta\_managed\_agents\_web\_fetch\_url\_source\_shorthand: "all" or "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



beta\_managed\_agents\_web\_fetch\_url\_source\_tool\_filter: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



beta\_managed\_agents\_web\_fetch\_url\_source\_all: object{ type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



beta\_managed\_agents\_web\_fetch\_url\_source\_none: object{ type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



beta\_managed\_agents\_web\_fetch\_url\_source\_only: object{ type: "only", tools }

Only the named tools' results contribute URLs that may be fetched.

type: "only"



tools: array of [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "tool\_reference", name }

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_except: object{ type: "except", tools }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: "except"



tools: array of [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) { type: "tool\_reference", name }

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_tool\_reference: object{ type: "tool\_reference", name }

Names one tool in an only or except list.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



beta\_managed\_agents\_web\_fetch\_url\_source\_user\_input: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched.



beta\_managed\_agents\_web\_fetch\_url\_source\_all: object{ type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



beta\_managed\_agents\_web\_fetch\_url\_source\_none: object{ type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



beta\_managed\_agents\_web\_fetch\_url\_source\_user\_input\_params: [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched. Accepts the string "all" or "none", or the object {"type": "all"} or {"type": "none"}. Responses use the object form.



beta\_managed\_agents\_web\_fetch\_url\_source\_shorthand: "all" or "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



beta\_managed\_agents\_web\_fetch\_url\_source\_user\_input: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched.

One of the following:



beta\_managed\_agents\_web\_fetch\_url\_source\_all: object{ type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



beta\_managed\_agents\_web\_fetch\_url\_source\_none: object{ type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



beta\_managed\_agents\_web\_fetch\_url\_sources: object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute URLs the web\_fetch tool may fetch. A key that is null was not set and allows every URL from that source.



client\_tool\_results: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

One of the following:



server\_tool\_results: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

One of the following:



user\_input: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.

One of the following:



beta\_managed\_agents\_web\_fetch\_url\_source\_all: object{ type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



beta\_managed\_agents\_web\_fetch\_url\_source\_none: object{ type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



beta\_managed\_agents\_web\_fetch\_url\_sources\_params: object{ client\_tool\_results, server\_tool\_results, user\_input }

Which sources contribute URLs the web\_fetch tool may fetch. When web\_fetch is limited to URLs the conversation has already shown the model (in a user message, a custom tool's result, or an earlier web\_search or web\_fetch result), each key narrows one of those sources and defaults to "all". Setting all three keys to "none" is rejected.



client\_tool\_results: optional [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which custom tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be a custom tool in the same tools array.

One of the following:



beta\_managed\_agents\_web\_fetch\_url\_source\_shorthand: "all" or "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



beta\_managed\_agents\_web\_fetch\_url\_source\_tool\_filter: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



server\_tool\_results: optional [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be "web\_search" or "web\_fetch".

One of the following:



beta\_managed\_agents\_web\_fetch\_url\_source\_shorthand: "all" or "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



beta\_managed\_agents\_web\_fetch\_url\_source\_tool\_filter: [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



user\_input: optional [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched: "all" (the default) or "none".

One of the following:



beta\_managed\_agents\_web\_search\_tool\_config: object{ type: "web\_search", enabled, name, 4 more }

Configuration for the web\_search tool.

type: "web\_search"

enabled: boolean

name: "web\_search"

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

allowed\_domains: optional array of string

blocked\_domains: optional array of string



user\_location: optional object{ type: "approximate", city, country, 2 more }

Approximate user location for search result localization.

type: "approximate"

Location precision. Only "approximate" is supported.



city: optional string

City name.

minLength1

maxLength255

country: optional string

Two-letter ISO 3166-1 country code, uppercase.



region: optional string

Region or state name.

minLength1

maxLength255



timezone: optional string

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



beta\_managed\_agents\_web\_search\_tool\_config\_params: object{ type: "web\_search", name, allowed\_domains, 4 more }

Configuration override for the web\_search tool.

type: optional "web\_search"

name: "web\_search"

Must be "web\_search".

allowed\_domains: optional array of string

Only return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

blocked\_domains: optional array of string

Never return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

user\_location: optional object{ type: "approximate", city, country, 2 more }

Approximate user location for search result localization.

type: "approximate"

Location precision. Only "approximate" is supported.



city: optional string

City name.

minLength1

maxLength255

country: optional string

Two-letter ISO 3166-1 country code, uppercase.



region: optional string

Region or state name.

minLength1

maxLength255



timezone: optional string

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



beta\_managed\_agents\_write\_tool\_config: object{ type: "write", enabled, name, permission\_policy }

Configuration for the write tool.

type: "write"

enabled: boolean

name: "write"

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

beta\_managed\_agents\_write\_tool\_config\_params: object{ type: "write", name, enabled, permission\_policy }

Configuration override for the write tool.

type: optional "write"

name: "write"

Must be "write".

enabled: optional boolean

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: optional [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01) or [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/cli/beta/agents?version=2023-06-01)

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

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

#### Agents[Versions](https://platform.claude.com/docs/en/api/cli/beta/agents/versions?version=2023-06-01)

##### [List Agent Versions](https://platform.claude.com/docs/en/api/cli/beta/agents/versions/list?version=2023-06-01)

$ ant beta:agents:versions list

GET/v1/agents/{agent\_id}/versions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Fagents+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
