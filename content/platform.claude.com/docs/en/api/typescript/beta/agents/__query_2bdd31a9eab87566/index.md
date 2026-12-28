# Agents

API versionAPI version: 2023-06-01

LanguageLanguage: TypeScript



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/typescript/beta/agents).

##### Endpoints

##### [Create Agent](https://platform.claude.com/docs/en/api/typescript/beta/agents/create?version=2023-06-01)

client.beta.agents.create(params, options?): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

POST/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Agents](https://platform.claude.com/docs/en/api/typescript/beta/agents/list?version=2023-06-01)

client.beta.agents.list(params?, options?): PageCursor<[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Agent](https://platform.claude.com/docs/en/api/typescript/beta/agents/retrieve?version=2023-06-01)

client.beta.agents.retrieve(agentID, params?, options?): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Agent](https://platform.claude.com/docs/en/api/typescript/beta/agents/update?version=2023-06-01)

client.beta.agents.update(agentID, params, options?): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Agent](https://platform.claude.com/docs/en/api/typescript/beta/agents/archive?version=2023-06-01)

client.beta.agents.archive(agentID, params?, options?): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

POST/v1/agents/{agent\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



interface BetaManagedAgentsAdvisor { type: "advisor"; model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: "advisor"

model: string

The advisor model id.



interface BetaManagedAgentsAgent { type: "agent"; id; archived\_at; /\* 13 more \*/ }

A Managed Agents `agent`.

type: "agent"

id: string



archived\_at: string | null

When the agent was archived. Null if not archived.

formatdate-time



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

description: string | null



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



interface BetaManagedAgentsAWSRoleExecutionIdentity { type: "aws\_role"; role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



interface BetaManagedAgentsServiceAccountExecutionIdentity { type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



mcp\_servers: Array<[BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "url"; name; url }>

type: "url"

name: string

url: string

metadata: Record<string, string>



model: [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { id; effort; inference\_geo; speed }

Model identifier and configuration.



multiagent: [BetaManagedAgentsMultiagent](https://platform.claude.com/docs/en/api/typescript/beta/sessions?version=2023-06-01) | null

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:

name: string



skills: Array<[BetaManagedAgentsAnthropicSkill](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsCustomSkill](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

One of the following:



interface BetaManagedAgentsAnthropicSkill { type: "anthropic"; skill\_id; version }

A resolved Anthropic-managed skill.

type: "anthropic"

skill\_id: string

version: string



interface BetaManagedAgentsCustomSkill { type: "custom"; skill\_id; version }

A resolved user-created custom skill.

type: "custom"

skill\_id: string

version: string

system: string | null



tools: Array<[BetaManagedAgentsAgentToolset20260401](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMCPToolset](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsCustomTool](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

One of the following:



interface BetaManagedAgentsAgentToolset20260401 { type: "agent\_toolset\_20260401"; configs; default\_config }



interface BetaManagedAgentsMCPToolset { type: "mcp\_toolset"; configs; default\_config; mcp\_server\_name }



interface BetaManagedAgentsCustomTool { type: "custom"; description; input\_schema; name }

A custom tool as returned in API responses.

type: "custom"

description: string



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "object"; properties; required }

JSON Schema for custom tool input parameters.

type: "object"

properties?: Record<string, unknown> | null

required?: Array<string> | null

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

interface BetaManagedAgentsAgentReference { type: "agent"; id; version }

A resolved agent reference with a concrete version.

type: "agent"

id: string



version: number

formatint32



type BetaManagedAgentsAgentToolConfig = [BetaManagedAgentsBashToolConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsEditToolConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsReadToolConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | 5 more

Configuration for a specific agent tool.

One of the following:



interface BetaManagedAgentsBashToolConfig { type: "bash"; enabled; name; permission\_policy }

Configuration for the bash tool.



interface BetaManagedAgentsEditToolConfig { type: "edit"; enabled; name; permission\_policy }

Configuration for the edit tool.



interface BetaManagedAgentsReadToolConfig { type: "read"; enabled; name; permission\_policy }

Configuration for the read tool.



interface BetaManagedAgentsWriteToolConfig { type: "write"; enabled; name; permission\_policy }

Configuration for the write tool.



interface BetaManagedAgentsGlobToolConfig { type: "glob"; enabled; name; permission\_policy }

Configuration for the glob tool.



interface BetaManagedAgentsGrepToolConfig { type: "grep"; enabled; name; permission\_policy }

Configuration for the grep tool.



interface BetaManagedAgentsWebFetchToolConfig { type: "web\_fetch"; enabled; name; /\* 5 more \*/ }

Configuration for the web\_fetch tool.



interface BetaManagedAgentsWebSearchToolConfig { type: "web\_search"; enabled; name; /\* 4 more \*/ }

Configuration for the web\_search tool.



type BetaManagedAgentsAgentToolConfigParams = [BetaManagedAgentsBashToolConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsEditToolConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsReadToolConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | 5 more

Configuration override for a specific tool within a toolset.

One of the following:



interface BetaManagedAgentsBashToolConfigParams { type: "bash"; name; enabled; permission\_policy }

Configuration override for the bash tool.



interface BetaManagedAgentsEditToolConfigParams { type: "edit"; name; enabled; permission\_policy }

Configuration override for the edit tool.



interface BetaManagedAgentsReadToolConfigParams { type: "read"; name; enabled; permission\_policy }

Configuration override for the read tool.



interface BetaManagedAgentsWriteToolConfigParams { type: "write"; name; enabled; permission\_policy }

Configuration override for the write tool.



interface BetaManagedAgentsGlobToolConfigParams { type: "glob"; name; enabled; permission\_policy }

Configuration override for the glob tool.



interface BetaManagedAgentsGrepToolConfigParams { type: "grep"; name; enabled; permission\_policy }

Configuration override for the grep tool.



interface BetaManagedAgentsWebFetchToolConfigParams { type: "web\_fetch"; name; allowed\_domains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.



interface BetaManagedAgentsWebSearchToolConfigParams { type: "web\_search"; name; allowed\_domains; /\* 4 more \*/ }

Configuration override for the web\_search tool.



interface BetaManagedAgentsAgentToolsetDefaultConfig { enabled; permission\_policy }

Resolved default configuration for agent tools.

enabled: boolean



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsAgentToolsetDefaultConfigParams { enabled; permission\_policy }

Default configuration for all tools in a toolset.

enabled?: boolean | null

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsAgentToolset20260401 { type: "agent\_toolset\_20260401"; configs; default\_config }

type: "agent\_toolset\_20260401"



configs: Array<[BetaManagedAgentsAgentToolConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

One of the following:



interface BetaManagedAgentsBashToolConfig { type: "bash"; enabled; name; permission\_policy }

Configuration for the bash tool.



interface BetaManagedAgentsEditToolConfig { type: "edit"; enabled; name; permission\_policy }

Configuration for the edit tool.



interface BetaManagedAgentsReadToolConfig { type: "read"; enabled; name; permission\_policy }

Configuration for the read tool.



interface BetaManagedAgentsWriteToolConfig { type: "write"; enabled; name; permission\_policy }

Configuration for the write tool.



interface BetaManagedAgentsGlobToolConfig { type: "glob"; enabled; name; permission\_policy }

Configuration for the glob tool.



interface BetaManagedAgentsGrepToolConfig { type: "grep"; enabled; name; permission\_policy }

Configuration for the grep tool.



interface BetaManagedAgentsWebFetchToolConfig { type: "web\_fetch"; enabled; name; /\* 5 more \*/ }

Configuration for the web\_fetch tool.



interface BetaManagedAgentsWebSearchToolConfig { type: "web\_search"; enabled; name; /\* 4 more \*/ }

Configuration for the web\_search tool.



default\_config: [BetaManagedAgentsAgentToolsetDefaultConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { enabled; permission\_policy }

Resolved default configuration for agent tools.



interface BetaManagedAgentsAgentToolset20260401BashInput { command; restart; timeout\_ms }

Input payload for the `bash` tool of the
`agent_toolset_20260401` toolset. All fields are optional;
a normal invocation supplies `command`, while `restart=true`
(with no `command`) reboots the runner-side bash session.

command?: string

Shell command to execute. Omit only when `restart` is true.

restart?: boolean

When true, restart the persistent bash session instead of
running a command. Subsequent calls without `restart` will
run against the fresh session.



timeout\_ms?: number

Per-call timeout in milliseconds. Defaults to the
runner-wide tool timeout when omitted or zero.

minimum0



interface BetaManagedAgentsAgentToolset20260401EditInput { file\_path; new\_string; old\_string; replace\_all }

Input payload for the `edit` tool. Performs a string
replacement in the named file; by default `old_string` must
occur exactly once.

file\_path: string

Path of the file to edit.

new\_string: string

Replacement text.

old\_string: string

Substring to find and replace.

replace\_all?: boolean

When true, replace every occurrence of `old_string`
instead of requiring a unique match.



interface BetaManagedAgentsAgentToolset20260401GlobInput { pattern; path }

Input payload for the `glob` tool. Returns paths matching a
doublestar glob pattern, newest first.

pattern: string

Doublestar glob pattern (e.g. `**/*.go`). Absolute patterns
are only permitted when the runner is configured to allow
them.

path?: string

Optional directory root to search under. Defaults to the
runner's working directory.



interface BetaManagedAgentsAgentToolset20260401GrepInput { pattern; path }

Input payload for the `grep` tool. Searches file contents for
a regular expression, returning matching lines.

pattern: string

Regular expression to search for.

path?: string

Optional directory root to search under. Defaults to the
runner's working directory.



interface BetaManagedAgentsAgentToolset20260401Params { type: "agent\_toolset\_20260401"; configs; default\_config }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.

type: "agent\_toolset\_20260401"



configs?: Array<[BetaManagedAgentsAgentToolConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

Per-tool configuration overrides.

One of the following:



interface BetaManagedAgentsBashToolConfigParams { type: "bash"; name; enabled; permission\_policy }

Configuration override for the bash tool.



interface BetaManagedAgentsEditToolConfigParams { type: "edit"; name; enabled; permission\_policy }

Configuration override for the edit tool.



interface BetaManagedAgentsReadToolConfigParams { type: "read"; name; enabled; permission\_policy }

Configuration override for the read tool.



interface BetaManagedAgentsWriteToolConfigParams { type: "write"; name; enabled; permission\_policy }

Configuration override for the write tool.



interface BetaManagedAgentsGlobToolConfigParams { type: "glob"; name; enabled; permission\_policy }

Configuration override for the glob tool.



interface BetaManagedAgentsGrepToolConfigParams { type: "grep"; name; enabled; permission\_policy }

Configuration override for the grep tool.



interface BetaManagedAgentsWebFetchToolConfigParams { type: "web\_fetch"; name; allowed\_domains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.



interface BetaManagedAgentsWebSearchToolConfigParams { type: "web\_search"; name; allowed\_domains; /\* 4 more \*/ }

Configuration override for the web\_search tool.



default\_config?: [BetaManagedAgentsAgentToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Default configuration applied to all tools in this set.



interface BetaManagedAgentsAgentToolset20260401ReadInput { file\_path; view\_range }

Input payload for the `read` tool. Reads file contents
relative to the runner's working directory (or absolute when
the runner permits).

file\_path: string

Path of the file to read.



view\_range?: Array<number>

Optional `[start_line, end_line]` 1-indexed inclusive
range. When omitted the entire file is returned.
`end_line` of 0 or negative means "to end of file".

minItems2

maxItems2



interface BetaManagedAgentsAgentToolset20260401WriteInput { content; file\_path }

Input payload for the `write` tool. Writes (overwriting) the
entire file contents.

content: string

Full file contents to write.

file\_path: string

Path of the file to write.



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAnthropicSkill { type: "anthropic"; skill\_id; version }

A resolved Anthropic-managed skill.

type: "anthropic"

skill\_id: string

version: string



interface BetaManagedAgentsAnthropicSkillParams { type: "anthropic"; skill\_id; version }

An Anthropic-managed skill.

type: "anthropic"



skill\_id: string

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



version?: string | null

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsAWSRoleExecutionIdentity { type: "aws\_role"; role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



interface BetaManagedAgentsAWSRoleExecutionIdentityParams { type: "aws\_role"; role\_arn }

An AWS IAM role principal.

type: "aws\_role"



role\_arn: string

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



interface BetaManagedAgentsBashToolConfig { type: "bash"; enabled; name; permission\_policy }

Configuration for the bash tool.

type: "bash"

enabled: boolean

name: "bash"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsBashToolConfigParams { type: "bash"; name; enabled; permission\_policy }

Configuration override for the bash tool.

type?: "bash"

name: "bash"

Must be "bash".

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsCustomSkill { type: "custom"; skill\_id; version }

A resolved user-created custom skill.

type: "custom"

skill\_id: string

version: string



interface BetaManagedAgentsCustomSkillParams { type: "custom"; skill\_id; version }

A user-created custom skill.

type: "custom"



skill\_id: string

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



version?: string | null

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



interface BetaManagedAgentsCustomTool { type: "custom"; description; input\_schema; name }

A custom tool as returned in API responses.

type: "custom"

description: string



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "object"; properties; required }

JSON Schema for custom tool input parameters.

type: "object"

properties?: Record<string, unknown> | null

required?: Array<string> | null

name: string



interface BetaManagedAgentsCustomToolInputSchema { type: "object"; properties; required }

JSON Schema for custom tool input parameters.

type: "object"

properties?: Record<string, unknown> | null

required?: Array<string> | null



interface BetaManagedAgentsCustomToolParams { type: "custom"; description; input\_schema; name }

A custom tool that is executed by the API client rather than the agent. When the agent calls this tool, an `agent.custom_tool_use` event is emitted and the session goes idle, waiting for the client to provide the result via a `user.custom_tool_result` event.

type: "custom"



description: string

Description of what the tool does, shown to the agent to help it decide when to use the tool.

minLength1



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "object"; properties; required }

JSON Schema defining the expected input parameters for the tool.

type: "object"

properties?: Record<string, unknown> | null

required?: Array<string> | null



name: string

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.

minLength1

maxLength128



interface BetaManagedAgentsEditToolConfig { type: "edit"; enabled; name; permission\_policy }

Configuration for the edit tool.

type: "edit"

enabled: boolean

name: "edit"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsEditToolConfigParams { type: "edit"; name; enabled; permission\_policy }

Configuration override for the edit tool.

type?: "edit"

name: "edit"

Must be "edit".

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsEffortHigh { type: "high" }

High effort. Favors reasoning depth.

type: "high"



interface BetaManagedAgentsEffortLow { type: "low" }

Low effort. Favors latency over reasoning depth.

type: "low"



interface BetaManagedAgentsEffortMax { type: "max" }

Maximum effort. Favors reasoning depth over latency.

type: "max"



interface BetaManagedAgentsEffortMedium { type: "medium" }

Medium effort. Balances latency and reasoning depth.

type: "medium"



interface BetaManagedAgentsEffortXhigh { type: "xhigh" }

Extra-high effort. Not all models accept this level.

type: "xhigh"



type BetaManagedAgentsExecutionIdentity = [BetaManagedAgentsAWSRoleExecutionIdentity](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsServiceAccountExecutionIdentity](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Execution principal for runs of this agent as returned in API responses.

One of the following:



interface BetaManagedAgentsAWSRoleExecutionIdentity { type: "aws\_role"; role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



interface BetaManagedAgentsServiceAccountExecutionIdentity { type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



type BetaManagedAgentsExecutionIdentityParams = [BetaManagedAgentsAWSRoleExecutionIdentityParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsServiceAccountExecutionIdentityParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Execution principal for runs of this agent: `service_account` (the default) or `aws_role`.

One of the following:



interface BetaManagedAgentsAWSRoleExecutionIdentityParams { type: "aws\_role"; role\_arn }

An AWS IAM role principal.

type: "aws\_role"



role\_arn: string

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



interface BetaManagedAgentsServiceAccountExecutionIdentityParams { type: "service\_account" }

The Anthropic-managed service account — the default execution principal. Carries no identifier.

type: "service\_account"



interface BetaManagedAgentsGlobToolConfig { type: "glob"; enabled; name; permission\_policy }

Configuration for the glob tool.

type: "glob"

enabled: boolean

name: "glob"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsGlobToolConfigParams { type: "glob"; name; enabled; permission\_policy }

Configuration override for the glob tool.

type?: "glob"

name: "glob"

Must be "glob".

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsGrepToolConfig { type: "grep"; enabled; name; permission\_policy }

Configuration for the grep tool.

type: "grep"

enabled: boolean

name: "grep"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsGrepToolConfigParams { type: "grep"; name; enabled; permission\_policy }

Configuration override for the grep tool.

type?: "grep"

name: "grep"

Must be "grep".

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsMCPServerURLDefinition { type: "url"; name; url }

URL-based MCP server connection as returned in API responses.

type: "url"

name: string

url: string



interface BetaManagedAgentsMCPToolConfig { enabled; name; permission\_policy }

Resolved configuration for a specific MCP tool.

enabled: boolean

name: string



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsMCPToolConfigParams { name; enabled; permission\_policy }

Configuration override for a specific MCP tool.



name: string

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

enabled?: boolean | null

Whether this tool is enabled. Overrides the `default_config` setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsMCPToolset { type: "mcp\_toolset"; configs; default\_config; mcp\_server\_name }

type: "mcp\_toolset"



configs: Array<[BetaManagedAgentsMCPToolConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { enabled; name; permission\_policy }>

enabled: boolean

name: string



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



default\_config: [BetaManagedAgentsMCPToolsetDefaultConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { enabled; permission\_policy }

Resolved default configuration for all tools from an MCP server.

mcp\_server\_name: string



interface BetaManagedAgentsMCPToolsetDefaultConfig { enabled; permission\_policy }

Resolved default configuration for all tools from an MCP server.

enabled: boolean



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsMCPToolsetDefaultConfigParams { enabled; permission\_policy }

Default configuration for all tools from an MCP server.

enabled?: boolean | null

Whether tools are enabled by default. Defaults to true if not specified.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Default permission policy for tools from this server.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsMCPToolsetParams { type: "mcp\_toolset"; mcp\_server\_name; configs; default\_config }

Configuration for tools from an MCP server defined in `mcp_servers`.

type: "mcp\_toolset"



mcp\_server\_name: string

Name of the MCP server. Must match a server name from the mcp\_servers array. 1-255 characters.

minLength1

maxLength255



configs?: Array<[BetaManagedAgentsMCPToolConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { name; enabled; permission\_policy }>

Per-tool configuration overrides.



name: string

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

enabled?: boolean | null

Whether this tool is enabled. Overrides the `default_config` setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



default\_config?: [BetaManagedAgentsMCPToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Default configuration for all tools from this server.



type BetaManagedAgentsModel = "claude-haiku-5-5" | "claude-sonnet-5-5" | "claude-opus-5-5" | 14 more | (string & {})

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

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

(string & {})



interface BetaManagedAgentsModelConfig { id; effort; inference\_geo; speed }

Model identifier and configuration.



id: [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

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

(string & {})



effort?: [BetaManagedAgentsEffortLow](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsEffortMedium](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsEffortHigh](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | 2 more

How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.

One of the following:



interface BetaManagedAgentsEffortLow { type: "low" }

Low effort. Favors latency over reasoning depth.

type: "low"



interface BetaManagedAgentsEffortMedium { type: "medium" }

Medium effort. Balances latency and reasoning depth.

type: "medium"



interface BetaManagedAgentsEffortHigh { type: "high" }

High effort. Favors reasoning depth.

type: "high"



interface BetaManagedAgentsEffortXhigh { type: "xhigh" }

Extra-high effort. Not all models accept this level.

type: "xhigh"



interface BetaManagedAgentsEffortMax { type: "max" }

Maximum effort. Favors reasoning depth over latency.

type: "max"

inference\_geo?: string

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo.



speed?: "standard" | "fast"

Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time.

One of the following:

"standard"

"fast"



interface BetaManagedAgentsModelConfigParams { id; effort; inference\_geo; speed }

An object that defines additional configuration control over model use



id: [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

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

(string & {})



effort?: "low" | "medium" | "high" | 2 more | [BetaManagedAgentsEffortLow](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsEffortMedium](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | 3 more | null

How hard Claude works on each inference call. Accepts a bare level string (`"high"`) or `{"type": "high"}`. On create, omitting it resolves the per-model default; on update, omitting it leaves the stored value unchanged.

One of the following:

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

interface BetaManagedAgentsEffortLow { type: "low" }

Low effort. Favors latency over reasoning depth.

type: "low"



interface BetaManagedAgentsEffortMedium { type: "medium" }

Medium effort. Balances latency and reasoning depth.

type: "medium"



interface BetaManagedAgentsEffortHigh { type: "high" }

High effort. Favors reasoning depth.

type: "high"



interface BetaManagedAgentsEffortXhigh { type: "xhigh" }

Extra-high effort. Not all models accept this level.

type: "xhigh"



interface BetaManagedAgentsEffortMax { type: "max" }

Maximum effort. Favors reasoning depth over latency.

type: "max"

inference\_geo?: string | null

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo. On update, `model` is whole-object replacement — omitting inference\_geo clears it.



speed?: "standard" | "fast" | null

Inference speed mode. Defaults to `standard`.

One of the following:

"standard"

"fast"



type BetaManagedAgentsMultiagentAdvisor = [BetaManagedAgentsMultiagentAdvisorEnabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentAdvisorDisabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



interface BetaManagedAgentsMultiagentAdvisorEnabled { type: "enabled"; model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



interface BetaManagedAgentsMultiagentAdvisorDisabled { type: "disabled" }

The agent has no advisor.

type: "disabled"



interface BetaManagedAgentsMultiagentAdvisorDisabled { type: "disabled" }

The agent has no advisor.

type: "disabled"



interface BetaManagedAgentsMultiagentAdvisorDisabledParams { type: "disabled" }

The agent has no advisor.

type: "disabled"



interface BetaManagedAgentsMultiagentAdvisorEnabled { type: "enabled"; model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



interface BetaManagedAgentsMultiagentAdvisorEnabledParams { type: "enabled"; model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsMultiagentAdvisorParams = [BetaManagedAgentsMultiagentAdvisorEnabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentAdvisorDisabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



interface BetaManagedAgentsMultiagentAdvisorEnabledParams { type: "enabled"; model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



interface BetaManagedAgentsMultiagentAdvisorDisabledParams { type: "disabled" }

The agent has no advisor.

type: "disabled"



interface BetaManagedAgentsMultiagentCoordinator { type: "coordinator"; agents }

Resolved coordinator topology with a concrete agent roster.

type: "coordinator"



agents: Array<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

Agents the coordinator may spawn as session threads, each resolved to a specific version.

One of the following:



interface BetaManagedAgentsAgentReference { type: "agent"; id; version }

A resolved agent reference with a concrete version.

type: "agent"

id: string



version: number

formatint32



interface BetaManagedAgentsAdvisor { type: "advisor"; model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: "advisor"

model: string

The advisor model id.



interface BetaManagedAgentsMultiagentCoordinatorParams { type: "coordinator"; agents }

A coordinator topology: the session's primary thread orchestrates work by spawning session threads, each running an agent drawn from the `agents` roster.

type: "coordinator"



agents: Array<[BetaManagedAgentsMultiagentRosterEntryParams](https://platform.claude.com/docs/en/api/typescript/beta/sessions?version=2023-06-01)>

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).

One of the following:

string



interface BetaManagedAgentsAgentParams { type: "agent"; id; version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version?: number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



interface BetaManagedAgentsAdvisorParams { type: "advisor"; model }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

type: "advisor"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsMultiagentInlineAgents = [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabled { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabled { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabled { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



interface BetaManagedAgentsMultiagentInlineAgentsEnabled { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type: "enabled" }

The agent can define inline agents.

type: "enabled"



type BetaManagedAgentsMultiagentInlineAgentsParams = [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



type BetaManagedAgentsMultiagentPredefinedAgentParams = string | [BetaManagedAgentsAgentParams](https://platform.claude.com/docs/en/api/typescript/beta/sessions?version=2023-06-01) | [BetaManagedAgentsMultiagentSelfParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

One agent in a `predefined_agents` list. It is an agent ID string, an `agent` reference with an optional `version`, or `self` for the agent that owns this configuration.

One of the following:

string



interface BetaManagedAgentsAgentParams { type: "agent"; id; version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version?: number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



type BetaManagedAgentsMultiagentSubagents = [BetaManagedAgentsMultiagentSubagentsEnabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentSubagentsDisabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



interface BetaManagedAgentsMultiagentSubagentsEnabled { type: "enabled"; inline\_agents; predefined\_agents }

The agent can spawn session threads.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabled { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabled { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: Array<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "agent"; id; version }>

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



interface BetaManagedAgentsMultiagentSubagentsDisabled { type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



interface BetaManagedAgentsMultiagentSubagentsDisabled { type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



interface BetaManagedAgentsMultiagentSubagentsDisabledParams { type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



interface BetaManagedAgentsMultiagentSubagentsEnabled { type: "enabled"; inline\_agents; predefined\_agents }

The agent can spawn session threads.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabled { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabled { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: Array<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "agent"; id; version }>

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



interface BetaManagedAgentsMultiagentSubagentsEnabledParams { type: "enabled"; inline\_agents; predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents?: [BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents?: Array<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)> | null

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

string



interface BetaManagedAgentsAgentParams { type: "agent"; id; version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version?: number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



type BetaManagedAgentsMultiagentSubagentsParams = [BetaManagedAgentsMultiagentSubagentsEnabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentSubagentsDisabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



interface BetaManagedAgentsMultiagentSubagentsEnabledParams { type: "enabled"; inline\_agents; predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents?: [BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents?: Array<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)> | null

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

string



interface BetaManagedAgentsAgentParams { type: "agent"; id; version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version?: number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



interface BetaManagedAgentsMultiagentSubagentsDisabledParams { type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



type BetaManagedAgentsMultiagentWorkflows = [BetaManagedAgentsMultiagentWorkflowsEnabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentWorkflowsDisabled](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



interface BetaManagedAgentsMultiagentWorkflowsEnabled { type: "enabled"; inline\_agents; predefined\_agents }

The agent can start workflow runs.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabled { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabled { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: Array<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "agent"; id; version }>

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



interface BetaManagedAgentsMultiagentWorkflowsDisabled { type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



interface BetaManagedAgentsMultiagentWorkflowsDisabled { type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



interface BetaManagedAgentsMultiagentWorkflowsDisabledParams { type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



interface BetaManagedAgentsMultiagentWorkflowsEnabled { type: "enabled"; inline\_agents; predefined\_agents }

The agent can start workflow runs.

type: "enabled"



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabled { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabled { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents: Array<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "agent"; id; version }>

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

type: "agent"

id: string



version: number

formatint32



interface BetaManagedAgentsMultiagentWorkflowsEnabledParams { type: "enabled"; inline\_agents; predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents?: [BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents?: Array<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)> | null

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

string



interface BetaManagedAgentsAgentParams { type: "agent"; id; version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version?: number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



type BetaManagedAgentsMultiagentWorkflowsParams = [BetaManagedAgentsMultiagentWorkflowsEnabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMultiagentWorkflowsDisabledParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



interface BetaManagedAgentsMultiagentWorkflowsEnabledParams { type: "enabled"; inline\_agents; predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: "enabled"



inline\_agents?: [BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



interface BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type: "enabled" }

The agent can define inline agents.

type: "enabled"



interface BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type: "disabled" }

The agent cannot define inline agents.

type: "disabled"



predefined\_agents?: Array<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)> | null

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

string



interface BetaManagedAgentsAgentParams { type: "agent"; id; version }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: "agent"



id: string

The `agent` ID.

minLength1

maxLength128



version?: number

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



interface BetaManagedAgentsMultiagentSelfParams { type: "self" }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: "self"



interface BetaManagedAgentsMultiagentWorkflowsDisabledParams { type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



interface BetaManagedAgentsMultiagent20261001 { type: "multiagent\_20261001"; advisor; subagents; workflows }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

type: "multiagent\_20261001"



advisor: [BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



interface BetaManagedAgentsMultiagentAdvisorEnabled { type: "enabled"; model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"

model: string

The advisor model id.



interface BetaManagedAgentsMultiagentAdvisorDisabled { type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents: [BetaManagedAgentsMultiagentSubagents](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



interface BetaManagedAgentsMultiagentSubagentsEnabled { type: "enabled"; inline\_agents; predefined\_agents }

The agent can spawn session threads.



interface BetaManagedAgentsMultiagentSubagentsDisabled { type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows: [BetaManagedAgentsMultiagentWorkflows](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



interface BetaManagedAgentsMultiagentWorkflowsEnabled { type: "enabled"; inline\_agents; predefined\_agents }

The agent can start workflow runs.



interface BetaManagedAgentsMultiagentWorkflowsDisabled { type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



interface BetaManagedAgentsMultiagent20261001Params { type: "multiagent\_20261001"; advisor; subagents; workflows }

Multiagent configuration with three members, each enabled or disabled on its own. On an update, if the agent's stored `multiagent` also has type `multiagent_20261001`, this configuration is merged into the stored one, level by level, instead of replacing it. A key that the update omits keeps its stored value. A key sent as null takes its default, on create as well, so `"workflows": null` enables workflows. An object sent with a `type` other than the stored one replaces the stored object, and the keys that it omits take their defaults. A `predefined_agents` list that is sent replaces the stored list. Every object that is sent needs its `type`, and an enabled `advisor` needs its `model`. Other validation applies to the merged result.

type: "multiagent\_20261001"



advisor?: [BetaManagedAgentsMultiagentAdvisorParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

One of the following:



interface BetaManagedAgentsMultiagentAdvisorEnabledParams { type: "enabled"; model }

The session's primary thread can consult `model` mid-turn.

type: "enabled"



model: string

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



interface BetaManagedAgentsMultiagentAdvisorDisabledParams { type: "disabled" }

The agent has no advisor.

type: "disabled"



subagents?: [BetaManagedAgentsMultiagentSubagentsParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether the agent can spawn session threads. Defaults to enabled.

One of the following:



interface BetaManagedAgentsMultiagentSubagentsEnabledParams { type: "enabled"; inline\_agents; predefined\_agents }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



interface BetaManagedAgentsMultiagentSubagentsDisabledParams { type: "disabled" }

The agent cannot spawn session threads.

type: "disabled"



workflows?: [BetaManagedAgentsMultiagentWorkflowsParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether the agent can start workflow runs. Defaults to enabled.

One of the following:



interface BetaManagedAgentsMultiagentWorkflowsEnabledParams { type: "enabled"; inline\_agents; predefined\_agents }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



interface BetaManagedAgentsMultiagentWorkflowsDisabledParams { type: "disabled" }

The agent cannot start workflow runs.

type: "disabled"



interface BetaManagedAgentsReadToolConfig { type: "read"; enabled; name; permission\_policy }

Configuration for the read tool.

type: "read"

enabled: boolean

name: "read"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsReadToolConfigParams { type: "read"; name; enabled; permission\_policy }

Configuration override for the read tool.

type?: "read"

name: "read"

Must be "read".

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsServiceAccountExecutionIdentity { type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



interface BetaManagedAgentsServiceAccountExecutionIdentityParams { type: "service\_account" }

The Anthropic-managed service account — the default execution principal. Carries no identifier.

type: "service\_account"



interface BetaManagedAgentsSessionThreadAgent { type: "agent"; id; description; /\* 8 more \*/ }

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.

type: "agent"

id: string

description: string | null



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



interface BetaManagedAgentsAWSRoleExecutionIdentity { type: "aws\_role"; role\_arn }

An AWS IAM role principal as returned in API responses.

type: "aws\_role"

role\_arn: string

The IAM role's ARN.



interface BetaManagedAgentsServiceAccountExecutionIdentity { type: "service\_account" }

The Anthropic-managed service account as returned in API responses.

type: "service\_account"



mcp\_servers: Array<[BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "url"; name; url }>

type: "url"

name: string

url: string



model: [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { id; effort; inference\_geo; speed }

Model identifier and configuration.

name: string



skills: Array<[BetaManagedAgentsAnthropicSkill](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsCustomSkill](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

One of the following:



interface BetaManagedAgentsAnthropicSkill { type: "anthropic"; skill\_id; version }

A resolved Anthropic-managed skill.

type: "anthropic"

skill\_id: string

version: string



interface BetaManagedAgentsCustomSkill { type: "custom"; skill\_id; version }

A resolved user-created custom skill.

type: "custom"

skill\_id: string

version: string

system: string | null



tools: Array<[BetaManagedAgentsAgentToolset20260401](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsMCPToolset](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsCustomTool](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

One of the following:



interface BetaManagedAgentsAgentToolset20260401 { type: "agent\_toolset\_20260401"; configs; default\_config }



interface BetaManagedAgentsMCPToolset { type: "mcp\_toolset"; configs; default\_config; mcp\_server\_name }



interface BetaManagedAgentsCustomTool { type: "custom"; description; input\_schema; name }

A custom tool as returned in API responses.

type: "custom"

description: string



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "object"; properties; required }

JSON Schema for custom tool input parameters.

type: "object"

properties?: Record<string, unknown> | null

required?: Array<string> | null

name: string



version: number

formatint32



type BetaManagedAgentsSkillParams = [BetaManagedAgentsAnthropicSkillParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsCustomSkillParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Skill to load in the session container.

One of the following:



interface BetaManagedAgentsAnthropicSkillParams { type: "anthropic"; skill\_id; version }

An Anthropic-managed skill.

type: "anthropic"



skill\_id: string

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



version?: string | null

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



interface BetaManagedAgentsCustomSkillParams { type: "custom"; skill\_id; version }

A user-created custom skill.

type: "custom"



skill\_id: string

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



version?: string | null

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



interface BetaManagedAgentsURLMCPServerParams { type: "url"; name; url }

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

interface BetaManagedAgentsUserLocation { type: "approximate"; city; country; /\* 2 more \*/ }

Approximate user location for search result localization.

type: "approximate"

Location precision. Only "approximate" is supported.



city?: string | null

City name.

minLength1

maxLength255

country?: string | null

Two-letter ISO 3166-1 country code, uppercase.



region?: string | null

Region or state name.

minLength1

maxLength255



timezone?: string | null

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



interface BetaManagedAgentsWebFetchToolConfig { type: "web\_fetch"; enabled; name; /\* 5 more \*/ }

Configuration for the web\_fetch tool.

type: "web\_fetch"

enabled: boolean

name: "web\_fetch"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



url\_sources: [BetaManagedAgentsWebFetchURLSources](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.

allowed\_domains?: Array<string>

blocked\_domains?: Array<string>



max\_content\_tokens?: number | null

formatint32



interface BetaManagedAgentsWebFetchToolConfigParams { type: "web\_fetch"; name; allowed\_domains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.

type?: "web\_fetch"

name: "web\_fetch"

Must be "web\_fetch".

allowed\_domains?: Array<string>

Only fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

blocked\_domains?: Array<string>

Never fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



max\_content\_tokens?: number | null

Maximum number of tokens of fetched text content to include in context per call. Does not apply to binary content such as PDFs.

formatint32



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



url\_sources?: [BetaManagedAgentsWebFetchURLSourcesParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Which sources contribute URLs the tool may fetch. Omit to allow every source.



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceExcept { type: "except"; tools }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: "except"



tools: Array<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "tool\_reference"; name }>

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



interface BetaManagedAgentsWebFetchURLSourceOnly { type: "only"; tools }

Only the named tools' results contribute URLs that may be fetched.

type: "only"



tools: Array<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "tool\_reference"; name }>

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



type BetaManagedAgentsWebFetchURLSourceShorthand = "all" | "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



interface BetaManagedAgentsWebFetchURLSourceOnly { type: "only"; tools }

Only the named tools' results contribute URLs that may be fetched.

type: "only"



tools: Array<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "tool\_reference"; name }>

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



interface BetaManagedAgentsWebFetchURLSourceExcept { type: "except"; tools }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: "except"



tools: Array<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "tool\_reference"; name }>

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



type BetaManagedAgentsWebFetchURLSourceToolFilterParams = [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched. Accepts the string "all" or "none", or an object whose type is "all", "none", "only" or "except". Responses use the object form.

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = "all" | "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



interface BetaManagedAgentsWebFetchURLSourceOnly { type: "only"; tools }

Only the named tools' results contribute URLs that may be fetched.

type: "only"



tools: Array<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "tool\_reference"; name }>

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



interface BetaManagedAgentsWebFetchURLSourceExcept { type: "except"; tools }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: "except"



tools: Array<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) { type: "tool\_reference"; name }>

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



interface BetaManagedAgentsWebFetchURLSourceToolReference { type: "tool\_reference"; name }

Names one tool in an only or except list.

type: "tool\_reference"

Must be "tool\_reference".



name: string

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



type BetaManagedAgentsWebFetchURLSourceUserInput = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched.

One of the following:



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



type BetaManagedAgentsWebFetchURLSourceUserInputParams = [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched. Accepts the string "all" or "none", or the object {"type": "all"} or {"type": "none"}. Responses use the object form.

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = "all" | "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceUserInput = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched.

One of the following:



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



interface BetaManagedAgentsWebFetchURLSources { client\_tool\_results; server\_tool\_results; user\_input }

Which sources contribute URLs the web\_fetch tool may fetch. A key that is null was not set and allows every URL from that source.



client\_tool\_results: [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

One of the following:



server\_tool\_results: [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

One of the following:



user\_input: [BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.

One of the following:



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



interface BetaManagedAgentsWebFetchURLSourcesParams { client\_tool\_results; server\_tool\_results; user\_input }

Which sources contribute URLs the web\_fetch tool may fetch. When web\_fetch is limited to URLs the conversation has already shown the model (in a user message, a custom tool's result, or an earlier web\_search or web\_fetch result), each key narrows one of those sources and defaults to "all". Setting all three keys to "none" is rejected.



client\_tool\_results?: [BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Which custom tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be a custom tool in the same tools array.

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = "all" | "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



server\_tool\_results?: [BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be "web\_search" or "web\_fetch".

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = "all" | "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Which tools' results contribute URLs that may be fetched.

One of the following:



user\_input?: [BetaManagedAgentsWebFetchURLSourceUserInputParams](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Whether URLs in the text of user messages may be fetched: "all" (the default) or "none".

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = "all" | "none"

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceUserInput = [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Whether URLs in the text of user messages may be fetched.

One of the following:



interface BetaManagedAgentsWebFetchURLSourceAll { type: "all" }

Every URL from this source may be fetched. This is the default.

type: "all"



interface BetaManagedAgentsWebFetchURLSourceNone { type: "none" }

This source contributes no URLs that may be fetched.

type: "none"



interface BetaManagedAgentsWebSearchToolConfig { type: "web\_search"; enabled; name; /\* 4 more \*/ }

Configuration for the web\_search tool.

type: "web\_search"

enabled: boolean

name: "web\_search"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"

allowed\_domains?: Array<string>

blocked\_domains?: Array<string>



user\_location?: [BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Approximate user location for search result localization.

type: "approximate"

Location precision. Only "approximate" is supported.



city?: string | null

City name.

minLength1

maxLength255

country?: string | null

Two-letter ISO 3166-1 country code, uppercase.



region?: string | null

Region or state name.

minLength1

maxLength255



timezone?: string | null

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



interface BetaManagedAgentsWebSearchToolConfigParams { type: "web\_search"; name; allowed\_domains; /\* 4 more \*/ }

Configuration override for the web\_search tool.

type?: "web\_search"

name: "web\_search"

Must be "web\_search".

allowed\_domains?: Array<string>

Only return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

blocked\_domains?: Array<string>

Never return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



user\_location?: [BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Approximate user location for search result localization.

type: "approximate"

Location precision. Only "approximate" is supported.



city?: string | null

City name.

minLength1

maxLength255

country?: string | null

Two-letter ISO 3166-1 country code, uppercase.



region?: string | null

Region or state name.

minLength1

maxLength255



timezone?: string | null

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



interface BetaManagedAgentsWriteToolConfig { type: "write"; enabled; name; permission\_policy }

Configuration for the write tool.

type: "write"

enabled: boolean

name: "write"



permission\_policy: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)

Permission policy for tool execution.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"



interface BetaManagedAgentsWriteToolConfigParams { type: "write"; name; enabled; permission\_policy }

Configuration override for the write tool.

type?: "write"

name: "write"

Must be "write".

enabled?: boolean | null

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy?: [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01) | null

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



interface BetaManagedAgentsAlwaysAllowPolicy { type: "always\_allow" }

Tool calls are automatically approved without user confirmation.

type: "always\_allow"



interface BetaManagedAgentsAlwaysAskPolicy { type: "always\_ask" }

Tool calls require user confirmation before execution.

type: "always\_ask"



interface BetaManagedAgentsAutoPolicy { type: "auto" }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: "auto"

#### Agents[Versions](https://platform.claude.com/docs/en/api/typescript/beta/agents/versions?version=2023-06-01)

##### [List Agent Versions](https://platform.claude.com/docs/en/api/typescript/beta/agents/versions/list?version=2023-06-01)

client.beta.agents.versions.list(agentID, params?, options?): PageCursor<[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/typescript/beta/agents?version=2023-06-01)>

GET/v1/agents/{agent\_id}/versions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Ftypescript%2Fbeta%2Fagents+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
