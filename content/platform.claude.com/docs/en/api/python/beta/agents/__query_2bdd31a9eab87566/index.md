# Agents

API versionAPI version: 2023-06-01

LanguageLanguage: Python



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/beta/agents).

##### Endpoints

##### [Create Agent](https://platform.claude.com/docs/en/api/python/beta/agents/create?version=2023-06-01)

beta.agents.create(\*\*kwargs) -> [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

POST/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Agents](https://platform.claude.com/docs/en/api/python/beta/agents/list?version=2023-06-01)

beta.agents.list(\*\*kwargs) -> SyncPageCursor[[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Agent](https://platform.claude.com/docs/en/api/python/beta/agents/retrieve?version=2023-06-01)

beta.agents.retrieve(agent\_id, \*\*kwargs) -> [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Agent](https://platform.claude.com/docs/en/api/python/beta/agents/update?version=2023-06-01)

beta.agents.update(agent\_id, \*\*kwargs) -> [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Agent](https://platform.claude.com/docs/en/api/python/beta/agents/archive?version=2023-06-01)

beta.agents.archive(agent\_id, \*\*kwargs) -> [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

POST/v1/agents/{agent\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



class BetaManagedAgentsAdvisor: type: "advisor"; model

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: Literal["advisor"]

model: str

The advisor model id.



class BetaManagedAgentsAgent: type: "agent"; id; archived\_at; ... # 13 more

A Managed Agents `agent`.

type: Literal["agent"]

id: str



archived\_at: Optional[datetime]

When the agent was archived. Null if not archived.

formatdate-time



created\_at: datetime

A timestamp in RFC 3339 format

formatdate-time

description: Optional[str]



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



class BetaManagedAgentsAWSRoleExecutionIdentity: type: "aws\_role"; role\_arn

An AWS IAM role principal as returned in API responses.

type: Literal["aws\_role"]

role\_arn: str

The IAM role's ARN.



class BetaManagedAgentsServiceAccountExecutionIdentity: type: "service\_account"

The Anthropic-managed service account as returned in API responses.

type: Literal["service\_account"]



mcp\_servers: List[[BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

type: Literal["url"]

name: str

url: str

metadata: Dict[str, str]



model: [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Model identifier and configuration.



multiagent: Optional[[BetaManagedAgentsMultiagent](https://platform.claude.com/docs/en/api/python/beta/sessions?version=2023-06-01)]

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:



class BetaManagedAgentsMultiagentCoordinator: type: "coordinator"; agents

Resolved coordinator topology with a concrete agent roster.



class BetaManagedAgentsMultiagent20261001: type: "multiagent\_20261001"; advisor; subagents; workflows

Resolved multiagent configuration with three members, each enabled or disabled on its own.

name: str



skills: List[Skill]

One of the following:



class BetaManagedAgentsAnthropicSkill: type: "anthropic"; skill\_id; version

A resolved Anthropic-managed skill.

type: Literal["anthropic"]

skill\_id: str

version: str



class BetaManagedAgentsCustomSkill: type: "custom"; skill\_id; version

A resolved user-created custom skill.

type: Literal["custom"]

skill\_id: str

version: str

system: Optional[str]



tools: List[Tool]

One of the following:



class BetaManagedAgentsAgentToolset20260401: type: "agent\_toolset\_20260401"; configs; default\_config



class BetaManagedAgentsMCPToolset: type: "mcp\_toolset"; configs; default\_config; mcp\_server\_name



class BetaManagedAgentsCustomTool: type: "custom"; description; input\_schema; name

A custom tool as returned in API responses.

type: Literal["custom"]

description: str



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

JSON Schema for custom tool input parameters.

type: Literal["object"]

properties: Optional[Dict[str, object]]

required: Optional[List[str]]

name: str



updated\_at: datetime

A timestamp in RFC 3339 format

formatdate-time



version: int

The agent's current version. Starts at 1 and increments when the agent is modified.

formatint32



class BetaManagedAgentsAgentReference: type: "agent"; id; version

A resolved agent reference with a concrete version.

type: Literal["agent"]

id: str



version: int

formatint32



type BetaManagedAgentsAgentToolConfig = ...

Configuration for a specific agent tool.

One of the following:



class BetaManagedAgentsBashToolConfig: type: "bash"; enabled; name; permission\_policy

Configuration for the bash tool.



class BetaManagedAgentsEditToolConfig: type: "edit"; enabled; name; permission\_policy

Configuration for the edit tool.



class BetaManagedAgentsReadToolConfig: type: "read"; enabled; name; permission\_policy

Configuration for the read tool.



class BetaManagedAgentsWriteToolConfig: type: "write"; enabled; name; permission\_policy

Configuration for the write tool.



class BetaManagedAgentsGlobToolConfig: type: "glob"; enabled; name; permission\_policy

Configuration for the glob tool.



class BetaManagedAgentsGrepToolConfig: type: "grep"; enabled; name; permission\_policy

Configuration for the grep tool.



class BetaManagedAgentsWebFetchToolConfig: type: "web\_fetch"; enabled; name; ... # 5 more

Configuration for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfig: type: "web\_search"; enabled; name; ... # 4 more

Configuration for the web\_search tool.



type BetaManagedAgentsAgentToolConfigParams = ...

Configuration override for a specific tool within a toolset.

One of the following:



class BetaManagedAgentsBashToolConfigParams: type: "bash"; name; enabled; permission\_policy

Configuration override for the bash tool.



class BetaManagedAgentsEditToolConfigParams: type: "edit"; name; enabled; permission\_policy

Configuration override for the edit tool.



class BetaManagedAgentsReadToolConfigParams: type: "read"; name; enabled; permission\_policy

Configuration override for the read tool.



class BetaManagedAgentsWriteToolConfigParams: type: "write"; name; enabled; permission\_policy

Configuration override for the write tool.



class BetaManagedAgentsGlobToolConfigParams: type: "glob"; name; enabled; permission\_policy

Configuration override for the glob tool.



class BetaManagedAgentsGrepToolConfigParams: type: "grep"; name; enabled; permission\_policy

Configuration override for the grep tool.



class BetaManagedAgentsWebFetchToolConfigParams: type: "web\_fetch"; name; allowed\_domains; ... # 5 more

Configuration override for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfigParams: type: "web\_search"; name; allowed\_domains; ... # 4 more

Configuration override for the web\_search tool.



class BetaManagedAgentsAgentToolsetDefaultConfig: enabled; permission\_policy

Resolved default configuration for agent tools.

enabled: bool



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsAgentToolsetDefaultConfigParams: enabled; permission\_policy

Default configuration for all tools in a toolset.

enabled: Optional[bool]

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.



permission\_policy: Optional[PermissionPolicy]

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsAgentToolset20260401: type: "agent\_toolset\_20260401"; configs; default\_config

type: Literal["agent\_toolset\_20260401"]



configs: List[[BetaManagedAgentsAgentToolConfig](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

One of the following:



class BetaManagedAgentsBashToolConfig: type: "bash"; enabled; name; permission\_policy

Configuration for the bash tool.



class BetaManagedAgentsEditToolConfig: type: "edit"; enabled; name; permission\_policy

Configuration for the edit tool.



class BetaManagedAgentsReadToolConfig: type: "read"; enabled; name; permission\_policy

Configuration for the read tool.



class BetaManagedAgentsWriteToolConfig: type: "write"; enabled; name; permission\_policy

Configuration for the write tool.



class BetaManagedAgentsGlobToolConfig: type: "glob"; enabled; name; permission\_policy

Configuration for the glob tool.



class BetaManagedAgentsGrepToolConfig: type: "grep"; enabled; name; permission\_policy

Configuration for the grep tool.



class BetaManagedAgentsWebFetchToolConfig: type: "web\_fetch"; enabled; name; ... # 5 more

Configuration for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfig: type: "web\_search"; enabled; name; ... # 4 more

Configuration for the web\_search tool.



default\_config: [BetaManagedAgentsAgentToolsetDefaultConfig](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Resolved default configuration for agent tools.

enabled: bool



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsAgentToolset20260401BashInput: command; restart; timeout\_ms

Input payload for the `bash` tool of the
`agent_toolset_20260401` toolset. All fields are optional;
a normal invocation supplies `command`, while `restart=true`
(with no `command`) reboots the runner-side bash session.

command: Optional[str]

Shell command to execute. Omit only when `restart` is true.

restart: Optional[bool]

When true, restart the persistent bash session instead of
running a command. Subsequent calls without `restart` will
run against the fresh session.



timeout\_ms: Optional[int]

Per-call timeout in milliseconds. Defaults to the
runner-wide tool timeout when omitted or zero.

minimum0



class BetaManagedAgentsAgentToolset20260401EditInput: file\_path; new\_string; old\_string; replace\_all

Input payload for the `edit` tool. Performs a string
replacement in the named file; by default `old_string` must
occur exactly once.

file\_path: str

Path of the file to edit.

new\_string: str

Replacement text.

old\_string: str

Substring to find and replace.

replace\_all: Optional[bool]

When true, replace every occurrence of `old_string`
instead of requiring a unique match.



class BetaManagedAgentsAgentToolset20260401GlobInput: pattern; path

Input payload for the `glob` tool. Returns paths matching a
doublestar glob pattern, newest first.

pattern: str

Doublestar glob pattern (e.g. `**/*.go`). Absolute patterns
are only permitted when the runner is configured to allow
them.

path: Optional[str]

Optional directory root to search under. Defaults to the
runner's working directory.



class BetaManagedAgentsAgentToolset20260401GrepInput: pattern; path

Input payload for the `grep` tool. Searches file contents for
a regular expression, returning matching lines.

pattern: str

Regular expression to search for.

path: Optional[str]

Optional directory root to search under. Defaults to the
runner's working directory.



class BetaManagedAgentsAgentToolset20260401Params: type: "agent\_toolset\_20260401"; configs; default\_config

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.

type: Literal["agent\_toolset\_20260401"]



configs: Optional[Iterable[[BetaManagedAgentsAgentToolConfigParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]]

Per-tool configuration overrides.

One of the following:



class BetaManagedAgentsBashToolConfigParams: type: "bash"; name; enabled; permission\_policy

Configuration override for the bash tool.



class BetaManagedAgentsEditToolConfigParams: type: "edit"; name; enabled; permission\_policy

Configuration override for the edit tool.



class BetaManagedAgentsReadToolConfigParams: type: "read"; name; enabled; permission\_policy

Configuration override for the read tool.



class BetaManagedAgentsWriteToolConfigParams: type: "write"; name; enabled; permission\_policy

Configuration override for the write tool.



class BetaManagedAgentsGlobToolConfigParams: type: "glob"; name; enabled; permission\_policy

Configuration override for the glob tool.



class BetaManagedAgentsGrepToolConfigParams: type: "grep"; name; enabled; permission\_policy

Configuration override for the grep tool.



class BetaManagedAgentsWebFetchToolConfigParams: type: "web\_fetch"; name; allowed\_domains; ... # 5 more

Configuration override for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfigParams: type: "web\_search"; name; allowed\_domains; ... # 4 more

Configuration override for the web\_search tool.



default\_config: Optional[[BetaManagedAgentsAgentToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Default configuration applied to all tools in this set.



class BetaManagedAgentsAgentToolset20260401ReadInput: file\_path; view\_range

Input payload for the `read` tool. Reads file contents
relative to the runner's working directory (or absolute when
the runner permits).

file\_path: str

Path of the file to read.



view\_range: Optional[List[int]]

Optional `[start_line, end_line]` 1-indexed inclusive
range. When omitted the entire file is returned.
`end_line` of 0 or negative means "to end of file".

minItems2

maxItems2



class BetaManagedAgentsAgentToolset20260401WriteInput: content; file\_path

Input payload for the `write` tool. Writes (overwriting) the
entire file contents.

content: str

Full file contents to write.

file\_path: str

Path of the file to write.



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAnthropicSkill: type: "anthropic"; skill\_id; version

A resolved Anthropic-managed skill.

type: Literal["anthropic"]

skill\_id: str

version: str



class BetaManagedAgentsAnthropicSkillParams: type: "anthropic"; skill\_id; version

An Anthropic-managed skill.

type: Literal["anthropic"]



skill\_id: str

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



version: Optional[str]

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsAWSRoleExecutionIdentity: type: "aws\_role"; role\_arn

An AWS IAM role principal as returned in API responses.

type: Literal["aws\_role"]

role\_arn: str

The IAM role's ARN.



class BetaManagedAgentsAWSRoleExecutionIdentityParams: type: "aws\_role"; role\_arn

An AWS IAM role principal.

type: Literal["aws\_role"]



role\_arn: str

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



class BetaManagedAgentsBashToolConfig: type: "bash"; enabled; name; permission\_policy

Configuration for the bash tool.

type: Literal["bash"]

enabled: bool

name: Literal["bash"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsBashToolConfigParams: type: "bash"; name; enabled; permission\_policy

Configuration override for the bash tool.

type: Optional[Literal["bash"]]

name: Literal["bash"]

Must be "bash".

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsCustomSkill: type: "custom"; skill\_id; version

A resolved user-created custom skill.

type: Literal["custom"]

skill\_id: str

version: str



class BetaManagedAgentsCustomSkillParams: type: "custom"; skill\_id; version

A user-created custom skill.

type: Literal["custom"]



skill\_id: str

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



version: Optional[str]

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsCustomTool: type: "custom"; description; input\_schema; name

A custom tool as returned in API responses.

type: Literal["custom"]

description: str



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

JSON Schema for custom tool input parameters.

type: Literal["object"]

properties: Optional[Dict[str, object]]

required: Optional[List[str]]

name: str



class BetaManagedAgentsCustomToolInputSchema: type: "object"; properties; required

JSON Schema for custom tool input parameters.

type: Literal["object"]

properties: Optional[Dict[str, object]]

required: Optional[List[str]]



class BetaManagedAgentsCustomToolParams: type: "custom"; description; input\_schema; name

A custom tool that is executed by the API client rather than the agent. When the agent calls this tool, an `agent.custom_tool_use` event is emitted and the session goes idle, waiting for the client to provide the result via a `user.custom_tool_result` event.

type: Literal["custom"]



description: str

Description of what the tool does, shown to the agent to help it decide when to use the tool.

minLength1



input\_schema: [BetaManagedAgentsCustomToolInputSchemaParam](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

JSON Schema defining the expected input parameters for the tool.

type: Literal["object"]

properties: Optional[Dict[str, object]]

required: Optional[List[str]]



name: str

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.

minLength1

maxLength128



class BetaManagedAgentsEditToolConfig: type: "edit"; enabled; name; permission\_policy

Configuration for the edit tool.

type: Literal["edit"]

enabled: bool

name: Literal["edit"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsEditToolConfigParams: type: "edit"; name; enabled; permission\_policy

Configuration override for the edit tool.

type: Optional[Literal["edit"]]

name: Literal["edit"]

Must be "edit".

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsEffortHigh: type: "high"

High effort. Favors reasoning depth.

type: Literal["high"]



class BetaManagedAgentsEffortLow: type: "low"

Low effort. Favors latency over reasoning depth.

type: Literal["low"]



class BetaManagedAgentsEffortMax: type: "max"

Maximum effort. Favors reasoning depth over latency.

type: Literal["max"]



class BetaManagedAgentsEffortMedium: type: "medium"

Medium effort. Balances latency and reasoning depth.

type: Literal["medium"]



class BetaManagedAgentsEffortXhigh: type: "xhigh"

Extra-high effort. Not all models accept this level.

type: Literal["xhigh"]



type BetaManagedAgentsExecutionIdentity = ...

Execution principal for runs of this agent as returned in API responses.

One of the following:



class BetaManagedAgentsAWSRoleExecutionIdentity: type: "aws\_role"; role\_arn

An AWS IAM role principal as returned in API responses.

type: Literal["aws\_role"]

role\_arn: str

The IAM role's ARN.



class BetaManagedAgentsServiceAccountExecutionIdentity: type: "service\_account"

The Anthropic-managed service account as returned in API responses.

type: Literal["service\_account"]



type BetaManagedAgentsExecutionIdentityParams = ...

Execution principal for runs of this agent: `service_account` (the default) or `aws_role`.

One of the following:



class BetaManagedAgentsAWSRoleExecutionIdentityParams: type: "aws\_role"; role\_arn

An AWS IAM role principal.

type: Literal["aws\_role"]



role\_arn: str

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



class BetaManagedAgentsServiceAccountExecutionIdentityParams: type: "service\_account"

The Anthropic-managed service account — the default execution principal. Carries no identifier.

type: Literal["service\_account"]



class BetaManagedAgentsGlobToolConfig: type: "glob"; enabled; name; permission\_policy

Configuration for the glob tool.

type: Literal["glob"]

enabled: bool

name: Literal["glob"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsGlobToolConfigParams: type: "glob"; name; enabled; permission\_policy

Configuration override for the glob tool.

type: Optional[Literal["glob"]]

name: Literal["glob"]

Must be "glob".

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsGrepToolConfig: type: "grep"; enabled; name; permission\_policy

Configuration for the grep tool.

type: Literal["grep"]

enabled: bool

name: Literal["grep"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsGrepToolConfigParams: type: "grep"; name; enabled; permission\_policy

Configuration override for the grep tool.

type: Optional[Literal["grep"]]

name: Literal["grep"]

Must be "grep".

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsMCPServerURLDefinition: type: "url"; name; url

URL-based MCP server connection as returned in API responses.

type: Literal["url"]

name: str

url: str



class BetaManagedAgentsMCPToolConfig: enabled; name; permission\_policy

Resolved configuration for a specific MCP tool.

enabled: bool

name: str



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsMCPToolConfigParams: name; enabled; permission\_policy

Configuration override for a specific MCP tool.



name: str

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

enabled: Optional[bool]

Whether this tool is enabled. Overrides the `default_config` setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsMCPToolset: type: "mcp\_toolset"; configs; default\_config; mcp\_server\_name

type: Literal["mcp\_toolset"]



configs: List[[BetaManagedAgentsMCPToolConfig](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

enabled: bool

name: str



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



default\_config: [BetaManagedAgentsMCPToolsetDefaultConfig](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Resolved default configuration for all tools from an MCP server.

enabled: bool



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]

mcp\_server\_name: str



class BetaManagedAgentsMCPToolsetDefaultConfig: enabled; permission\_policy

Resolved default configuration for all tools from an MCP server.

enabled: bool



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsMCPToolsetDefaultConfigParams: enabled; permission\_policy

Default configuration for all tools from an MCP server.

enabled: Optional[bool]

Whether tools are enabled by default. Defaults to true if not specified.



permission\_policy: Optional[PermissionPolicy]

Default permission policy for tools from this server.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsMCPToolsetParams: type: "mcp\_toolset"; mcp\_server\_name; configs; default\_config

Configuration for tools from an MCP server defined in `mcp_servers`.

type: Literal["mcp\_toolset"]



mcp\_server\_name: str

Name of the MCP server. Must match a server name from the mcp\_servers array. 1-255 characters.

minLength1

maxLength255



configs: Optional[Iterable[[BetaManagedAgentsMCPToolConfigParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]]

Per-tool configuration overrides.



name: str

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

enabled: Optional[bool]

Whether this tool is enabled. Overrides the `default_config` setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



default\_config: Optional[[BetaManagedAgentsMCPToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Default configuration for all tools from this server.



type BetaManagedAgentsModel = Union[Literal["claude-haiku-5-5", "claude-sonnet-5-5", "claude-opus-5-5", 14 more], str]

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

str



class BetaManagedAgentsModelConfig: id; effort; inference\_geo; speed

Model identifier and configuration.



id: [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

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

str



effort: Optional[Effort]

How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.

One of the following:



class BetaManagedAgentsEffortLow: type: "low"

Low effort. Favors latency over reasoning depth.

type: Literal["low"]



class BetaManagedAgentsEffortMedium: type: "medium"

Medium effort. Balances latency and reasoning depth.

type: Literal["medium"]



class BetaManagedAgentsEffortHigh: type: "high"

High effort. Favors reasoning depth.

type: Literal["high"]



class BetaManagedAgentsEffortXhigh: type: "xhigh"

Extra-high effort. Not all models accept this level.

type: Literal["xhigh"]



class BetaManagedAgentsEffortMax: type: "max"

Maximum effort. Favors reasoning depth over latency.

type: Literal["max"]

inference\_geo: Optional[str]

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo.



speed: Optional[Literal["standard", "fast"]]

Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time.

One of the following:

"standard"

"fast"



class BetaManagedAgentsModelConfigParams: id; effort; inference\_geo; speed

An object that defines additional configuration control over model use



id: [BetaManagedAgentsModelParam](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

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

str



effort: Optional[Effort]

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

class BetaManagedAgentsEffortLow: type: "low"

Low effort. Favors latency over reasoning depth.

type: Literal["low"]



class BetaManagedAgentsEffortMedium: type: "medium"

Medium effort. Balances latency and reasoning depth.

type: Literal["medium"]



class BetaManagedAgentsEffortHigh: type: "high"

High effort. Favors reasoning depth.

type: Literal["high"]



class BetaManagedAgentsEffortXhigh: type: "xhigh"

Extra-high effort. Not all models accept this level.

type: Literal["xhigh"]



class BetaManagedAgentsEffortMax: type: "max"

Maximum effort. Favors reasoning depth over latency.

type: Literal["max"]

inference\_geo: Optional[str]

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo. On update, `model` is whole-object replacement — omitting inference\_geo clears it.



speed: Optional[Literal["standard", "fast"]]

Inference speed mode. Defaults to `standard`.

One of the following:

"standard"

"fast"



type BetaManagedAgentsMultiagentAdvisor = ...

Whether the session's primary thread can consult an advisor model.

One of the following:



class BetaManagedAgentsMultiagentAdvisorEnabled: type: "enabled"; model

The session's primary thread can consult `model` mid-turn.

type: Literal["enabled"]

model: str

The advisor model id.



class BetaManagedAgentsMultiagentAdvisorDisabled: type: "disabled"

The agent has no advisor.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentAdvisorDisabled: type: "disabled"

The agent has no advisor.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentAdvisorDisabledParams: type: "disabled"

The agent has no advisor.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentAdvisorEnabled: type: "enabled"; model

The session's primary thread can consult `model` mid-turn.

type: Literal["enabled"]

model: str

The advisor model id.



class BetaManagedAgentsMultiagentAdvisorEnabledParams: type: "enabled"; model

The session's primary thread can consult `model` mid-turn.

type: Literal["enabled"]



model: str

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsMultiagentAdvisorParams = ...

Whether the session's primary thread can consult an advisor model.

One of the following:



class BetaManagedAgentsMultiagentAdvisorEnabledParams: type: "enabled"; model

The session's primary thread can consult `model` mid-turn.

type: Literal["enabled"]



model: str

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



class BetaManagedAgentsMultiagentAdvisorDisabledParams: type: "disabled"

The agent has no advisor.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentCoordinator: type: "coordinator"; agents

Resolved coordinator topology with a concrete agent roster.

type: Literal["coordinator"]



agents: List[Agent]

Agents the coordinator may spawn as session threads, each resolved to a specific version.

One of the following:



class BetaManagedAgentsAgentReference: type: "agent"; id; version

A resolved agent reference with a concrete version.

type: Literal["agent"]

id: str



version: int

formatint32



class BetaManagedAgentsAdvisor: type: "advisor"; model

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

type: Literal["advisor"]

model: str

The advisor model id.



class BetaManagedAgentsMultiagentCoordinatorParams: type: "coordinator"; agents

A coordinator topology: the session's primary thread orchestrates work by spawning session threads, each running an agent drawn from the `agents` roster.

type: Literal["coordinator"]



agents: Sequence[[BetaManagedAgentsMultiagentRosterEntryParams](https://platform.claude.com/docs/en/api/python/beta/sessions?version=2023-06-01)]

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).

One of the following:

str



class BetaManagedAgentsAgentParams: type: "agent"; id; version

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: Literal["agent"]



id: str

The `agent` ID.

minLength1

maxLength128



version: Optional[int]

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



class BetaManagedAgentsAdvisorParams: type: "advisor"; model

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

type: Literal["advisor"]



model: str

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



type BetaManagedAgentsMultiagentInlineAgents = ...

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabled: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabled: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentInlineAgentsEnabled: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



type BetaManagedAgentsMultiagentInlineAgentsParams = ...

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



type BetaManagedAgentsMultiagentPredefinedAgentParams = ...

One agent in a `predefined_agents` list. It is an agent ID string, an `agent` reference with an optional `version`, or `self` for the agent that owns this configuration.

One of the following:

str



class BetaManagedAgentsAgentParams: type: "agent"; id; version

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: Literal["agent"]



id: str

The `agent` ID.

minLength1

maxLength128



version: Optional[int]

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



type BetaManagedAgentsMultiagentSubagents = ...

Whether the agent can spawn session threads.

One of the following:



class BetaManagedAgentsMultiagentSubagentsEnabled: type: "enabled"; inline\_agents; predefined\_agents

The agent can spawn session threads.

type: Literal["enabled"]



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabled: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: List[[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

type: Literal["agent"]

id: str



version: int

formatint32



class BetaManagedAgentsMultiagentSubagentsDisabled: type: "disabled"

The agent cannot spawn session threads.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentSubagentsDisabled: type: "disabled"

The agent cannot spawn session threads.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentSubagentsDisabledParams: type: "disabled"

The agent cannot spawn session threads.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentSubagentsEnabled: type: "enabled"; inline\_agents; predefined\_agents

The agent can spawn session threads.

type: Literal["enabled"]



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabled: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: List[[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

type: Literal["agent"]

id: str



version: int

formatint32



class BetaManagedAgentsMultiagentSubagentsEnabledParams: type: "enabled"; inline\_agents; predefined\_agents

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: Literal["enabled"]



inline\_agents: Optional[[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: Optional[Sequence[[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]]

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

str



class BetaManagedAgentsAgentParams: type: "agent"; id; version

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: Literal["agent"]



id: str

The `agent` ID.

minLength1

maxLength128



version: Optional[int]

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



type BetaManagedAgentsMultiagentSubagentsParams = ...

Whether the agent can spawn session threads.

One of the following:



class BetaManagedAgentsMultiagentSubagentsEnabledParams: type: "enabled"; inline\_agents; predefined\_agents

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: Literal["enabled"]



inline\_agents: Optional[[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: Optional[Sequence[[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]]

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

str



class BetaManagedAgentsAgentParams: type: "agent"; id; version

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: Literal["agent"]



id: str

The `agent` ID.

minLength1

maxLength128



version: Optional[int]

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



class BetaManagedAgentsMultiagentSubagentsDisabledParams: type: "disabled"

The agent cannot spawn session threads.

type: Literal["disabled"]



type BetaManagedAgentsMultiagentWorkflows = ...

Whether the agent can start workflow runs.

One of the following:



class BetaManagedAgentsMultiagentWorkflowsEnabled: type: "enabled"; inline\_agents; predefined\_agents

The agent can start workflow runs.

type: Literal["enabled"]



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabled: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: List[[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

type: Literal["agent"]

id: str



version: int

formatint32



class BetaManagedAgentsMultiagentWorkflowsDisabled: type: "disabled"

The agent cannot start workflow runs.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentWorkflowsDisabled: type: "disabled"

The agent cannot start workflow runs.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentWorkflowsDisabledParams: type: "disabled"

The agent cannot start workflow runs.

type: Literal["disabled"]



class BetaManagedAgentsMultiagentWorkflowsEnabled: type: "enabled"; inline\_agents; predefined\_agents

The agent can start workflow runs.

type: Literal["enabled"]



inline\_agents: [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether a run's plan can define inline agents, which are not saved.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabled: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: List[[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

type: Literal["agent"]

id: str



version: int

formatint32



class BetaManagedAgentsMultiagentWorkflowsEnabledParams: type: "enabled"; inline\_agents; predefined\_agents

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: Literal["enabled"]



inline\_agents: Optional[[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: Optional[Sequence[[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]]

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

str



class BetaManagedAgentsAgentParams: type: "agent"; id; version

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: Literal["agent"]



id: str

The `agent` ID.

minLength1

maxLength128



version: Optional[int]

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



type BetaManagedAgentsMultiagentWorkflowsParams = ...

Whether the agent can start workflow runs.

One of the following:



class BetaManagedAgentsMultiagentWorkflowsEnabledParams: type: "enabled"; inline\_agents; predefined\_agents

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

type: Literal["enabled"]



inline\_agents: Optional[[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams: type: "enabled"

The agent can define inline agents.

type: Literal["enabled"]



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams: type: "disabled"

The agent cannot define inline agents.

type: Literal["disabled"]



predefined\_agents: Optional[Sequence[[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]]

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

str



class BetaManagedAgentsAgentParams: type: "agent"; id; version

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

type: Literal["agent"]



id: str

The `agent` ID.

minLength1

maxLength128



version: Optional[int]

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams: type: "self"

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

type: Literal["self"]



class BetaManagedAgentsMultiagentWorkflowsDisabledParams: type: "disabled"

The agent cannot start workflow runs.

type: Literal["disabled"]



class BetaManagedAgentsMultiagent20261001: type: "multiagent\_20261001"; advisor; subagents; workflows

Resolved multiagent configuration with three members, each enabled or disabled on its own.

type: Literal["multiagent\_20261001"]



advisor: [BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether the session's primary thread can consult an advisor model.

One of the following:



class BetaManagedAgentsMultiagentAdvisorEnabled: type: "enabled"; model

The session's primary thread can consult `model` mid-turn.

type: Literal["enabled"]

model: str

The advisor model id.



class BetaManagedAgentsMultiagentAdvisorDisabled: type: "disabled"

The agent has no advisor.

type: Literal["disabled"]



subagents: [BetaManagedAgentsMultiagentSubagents](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether the agent can spawn session threads.

One of the following:



class BetaManagedAgentsMultiagentSubagentsEnabled: type: "enabled"; inline\_agents; predefined\_agents

The agent can spawn session threads.



class BetaManagedAgentsMultiagentSubagentsDisabled: type: "disabled"

The agent cannot spawn session threads.

type: Literal["disabled"]



workflows: [BetaManagedAgentsMultiagentWorkflows](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Whether the agent can start workflow runs.

One of the following:



class BetaManagedAgentsMultiagentWorkflowsEnabled: type: "enabled"; inline\_agents; predefined\_agents

The agent can start workflow runs.



class BetaManagedAgentsMultiagentWorkflowsDisabled: type: "disabled"

The agent cannot start workflow runs.

type: Literal["disabled"]



class BetaManagedAgentsMultiagent20261001Params: type: "multiagent\_20261001"; advisor; subagents; workflows

Multiagent configuration with three members, each enabled or disabled on its own. On an update, if the agent's stored `multiagent` also has type `multiagent_20261001`, this configuration is merged into the stored one, level by level, instead of replacing it. A key that the update omits keeps its stored value. A key sent as null takes its default, on create as well, so `"workflows": null` enables workflows. An object sent with a `type` other than the stored one replaces the stored object, and the keys that it omits take their defaults. A `predefined_agents` list that is sent replaces the stored list. Every object that is sent needs its `type`, and an enabled `advisor` needs its `model`. Other validation applies to the merged result.

type: Literal["multiagent\_20261001"]



advisor: Optional[[BetaManagedAgentsMultiagentAdvisorParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

One of the following:



class BetaManagedAgentsMultiagentAdvisorEnabledParams: type: "enabled"; model

The session's primary thread can consult `model` mid-turn.

type: Literal["enabled"]



model: str

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



class BetaManagedAgentsMultiagentAdvisorDisabledParams: type: "disabled"

The agent has no advisor.

type: Literal["disabled"]



subagents: Optional[[BetaManagedAgentsMultiagentSubagentsParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether the agent can spawn session threads. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentSubagentsEnabledParams: type: "enabled"; inline\_agents; predefined\_agents

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



class BetaManagedAgentsMultiagentSubagentsDisabledParams: type: "disabled"

The agent cannot spawn session threads.

type: Literal["disabled"]



workflows: Optional[[BetaManagedAgentsMultiagentWorkflowsParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether the agent can start workflow runs. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentWorkflowsEnabledParams: type: "enabled"; inline\_agents; predefined\_agents

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



class BetaManagedAgentsMultiagentWorkflowsDisabledParams: type: "disabled"

The agent cannot start workflow runs.

type: Literal["disabled"]



class BetaManagedAgentsReadToolConfig: type: "read"; enabled; name; permission\_policy

Configuration for the read tool.

type: Literal["read"]

enabled: bool

name: Literal["read"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsReadToolConfigParams: type: "read"; name; enabled; permission\_policy

Configuration override for the read tool.

type: Optional[Literal["read"]]

name: Literal["read"]

Must be "read".

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsServiceAccountExecutionIdentity: type: "service\_account"

The Anthropic-managed service account as returned in API responses.

type: Literal["service\_account"]



class BetaManagedAgentsServiceAccountExecutionIdentityParams: type: "service\_account"

The Anthropic-managed service account — the default execution principal. Carries no identifier.

type: Literal["service\_account"]



class BetaManagedAgentsSessionThreadAgent: type: "agent"; id; description; ... # 8 more

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.

type: Literal["agent"]

id: str

description: Optional[str]



execution\_identity: [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



class BetaManagedAgentsAWSRoleExecutionIdentity: type: "aws\_role"; role\_arn

An AWS IAM role principal as returned in API responses.

type: Literal["aws\_role"]

role\_arn: str

The IAM role's ARN.



class BetaManagedAgentsServiceAccountExecutionIdentity: type: "service\_account"

The Anthropic-managed service account as returned in API responses.

type: Literal["service\_account"]



mcp\_servers: List[[BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

type: Literal["url"]

name: str

url: str



model: [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

Model identifier and configuration.

name: str



skills: List[Skill]

One of the following:



class BetaManagedAgentsAnthropicSkill: type: "anthropic"; skill\_id; version

A resolved Anthropic-managed skill.

type: Literal["anthropic"]

skill\_id: str

version: str



class BetaManagedAgentsCustomSkill: type: "custom"; skill\_id; version

A resolved user-created custom skill.

type: Literal["custom"]

skill\_id: str

version: str

system: Optional[str]



tools: List[Tool]

One of the following:



class BetaManagedAgentsAgentToolset20260401: type: "agent\_toolset\_20260401"; configs; default\_config



class BetaManagedAgentsMCPToolset: type: "mcp\_toolset"; configs; default\_config; mcp\_server\_name



class BetaManagedAgentsCustomTool: type: "custom"; description; input\_schema; name

A custom tool as returned in API responses.

type: Literal["custom"]

description: str



input\_schema: [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)

JSON Schema for custom tool input parameters.

type: Literal["object"]

properties: Optional[Dict[str, object]]

required: Optional[List[str]]

name: str



version: int

formatint32



type BetaManagedAgentsSkillParams = ...

Skill to load in the session container.

One of the following:



class BetaManagedAgentsAnthropicSkillParams: type: "anthropic"; skill\_id; version

An Anthropic-managed skill.

type: Literal["anthropic"]



skill\_id: str

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



version: Optional[str]

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsCustomSkillParams: type: "custom"; skill\_id; version

A user-created custom skill.

type: Literal["custom"]



skill\_id: str

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



version: Optional[str]

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsURLMCPServerParams: type: "url"; name; url

URL-based MCP server connection.

type: Literal["url"]



name: str

Unique name for this server, referenced by mcp\_toolset configurations. 1-255 characters.

minLength1

maxLength255



url: str

Endpoint URL for the MCP server.

maxLength2048



class BetaManagedAgentsUserLocation: type: "approximate"; city; country; ... # 2 more

Approximate user location for search result localization.

type: Literal["approximate"]

Location precision. Only "approximate" is supported.



city: Optional[str]

City name.

minLength1

maxLength255

country: Optional[str]

Two-letter ISO 3166-1 country code, uppercase.



region: Optional[str]

Region or state name.

minLength1

maxLength255



timezone: Optional[str]

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



class BetaManagedAgentsWebFetchToolConfig: type: "web\_fetch"; enabled; name; ... # 5 more

Configuration for the web\_fetch tool.

type: Literal["web\_fetch"]

enabled: bool

name: Literal["web\_fetch"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



url\_sources: Optional[[BetaManagedAgentsWebFetchURLSources](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.

allowed\_domains: Optional[List[str]]

blocked\_domains: Optional[List[str]]



max\_content\_tokens: Optional[int]

formatint32



class BetaManagedAgentsWebFetchToolConfigParams: type: "web\_fetch"; name; allowed\_domains; ... # 5 more

Configuration override for the web\_fetch tool.

type: Optional[Literal["web\_fetch"]]

name: Literal["web\_fetch"]

Must be "web\_fetch".

allowed\_domains: Optional[Sequence[str]]

Only fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

blocked\_domains: Optional[Sequence[str]]

Never fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



max\_content\_tokens: Optional[int]

Maximum number of tokens of fetched text content to include in context per call. Does not apply to binary content such as PDFs.

formatint32



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



url\_sources: Optional[[BetaManagedAgentsWebFetchURLSourcesParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which sources contribute URLs the tool may fetch. Omit to allow every source.



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceExcept: type: "except"; tools

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: Literal["except"]



tools: List[[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



class BetaManagedAgentsWebFetchURLSourceOnly: type: "only"; tools

Only the named tools' results contribute URLs that may be fetched.

type: Literal["only"]



tools: List[[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



type BetaManagedAgentsWebFetchURLSourceShorthand = Literal["all", "none"]

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = ...

Which tools' results contribute URLs that may be fetched.

One of the following:



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



class BetaManagedAgentsWebFetchURLSourceOnly: type: "only"; tools

Only the named tools' results contribute URLs that may be fetched.

type: Literal["only"]



tools: List[[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchURLSourceExcept: type: "except"; tools

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: Literal["except"]



tools: List[[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



type BetaManagedAgentsWebFetchURLSourceToolFilterParams = Union[[BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01), [BetaManagedAgentsWebFetchURLSourceToolFilterParam](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which tools' results contribute URLs that may be fetched. Accepts the string "all" or "none", or an object whose type is "all", "none", "only" or "except". Responses use the object form.

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = Literal["all", "none"]

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = ...

Which tools' results contribute URLs that may be fetched.

One of the following:



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



class BetaManagedAgentsWebFetchURLSourceOnly: type: "only"; tools

Only the named tools' results contribute URLs that may be fetched.

type: Literal["only"]



tools: List[[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchURLSourceExcept: type: "except"; tools

Every tool's results contribute URLs that may be fetched, except the named tools' results.

type: Literal["except"]



tools: List[[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchURLSourceToolReference: type: "tool\_reference"; name

Names one tool in an only or except list.

type: Literal["tool\_reference"]

Must be "tool\_reference".



name: str

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



type BetaManagedAgentsWebFetchURLSourceUserInput = ...

Whether URLs in the text of user messages may be fetched.

One of the following:



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



type BetaManagedAgentsWebFetchURLSourceUserInputParams = Union[[BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01), [BetaManagedAgentsWebFetchURLSourceUserInputParam](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether URLs in the text of user messages may be fetched. Accepts the string "all" or "none", or the object {"type": "all"} or {"type": "none"}. Responses use the object form.

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = Literal["all", "none"]

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceUserInput = ...

Whether URLs in the text of user messages may be fetched.

One of the following:



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



class BetaManagedAgentsWebFetchURLSources: client\_tool\_results; server\_tool\_results; user\_input

Which sources contribute URLs the web\_fetch tool may fetch. A key that is null was not set and allows every URL from that source.



client\_tool\_results: Optional[[BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

One of the following:



server\_tool\_results: Optional[[BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

One of the following:



user\_input: Optional[[BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.

One of the following:



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



class BetaManagedAgentsWebFetchURLSourcesParams: client\_tool\_results; server\_tool\_results; user\_input

Which sources contribute URLs the web\_fetch tool may fetch. When web\_fetch is limited to URLs the conversation has already shown the model (in a user message, a custom tool's result, or an earlier web\_search or web\_fetch result), each key narrows one of those sources and defaults to "all". Setting all three keys to "none" is rejected.



client\_tool\_results: Optional[[BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which custom tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be a custom tool in the same tools array.

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = Literal["all", "none"]

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = ...

Which tools' results contribute URLs that may be fetched.

One of the following:



server\_tool\_results: Optional[[BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be "web\_search" or "web\_fetch".

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = Literal["all", "none"]

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceToolFilter = ...

Which tools' results contribute URLs that may be fetched.

One of the following:



user\_input: Optional[[BetaManagedAgentsWebFetchURLSourceUserInputParams](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Whether URLs in the text of user messages may be fetched: "all" (the default) or "none".

One of the following:



type BetaManagedAgentsWebFetchURLSourceShorthand = Literal["all", "none"]

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

One of the following:

"all"

"none"



type BetaManagedAgentsWebFetchURLSourceUserInput = ...

Whether URLs in the text of user messages may be fetched.

One of the following:



class BetaManagedAgentsWebFetchURLSourceAll: type: "all"

Every URL from this source may be fetched. This is the default.

type: Literal["all"]



class BetaManagedAgentsWebFetchURLSourceNone: type: "none"

This source contributes no URLs that may be fetched.

type: Literal["none"]



class BetaManagedAgentsWebSearchToolConfig: type: "web\_search"; enabled; name; ... # 4 more

Configuration for the web\_search tool.

type: Literal["web\_search"]

enabled: bool

name: Literal["web\_search"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]

allowed\_domains: Optional[List[str]]

blocked\_domains: Optional[List[str]]



user\_location: Optional[[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Approximate user location for search result localization.

type: Literal["approximate"]

Location precision. Only "approximate" is supported.



city: Optional[str]

City name.

minLength1

maxLength255

country: Optional[str]

Two-letter ISO 3166-1 country code, uppercase.



region: Optional[str]

Region or state name.

minLength1

maxLength255



timezone: Optional[str]

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



class BetaManagedAgentsWebSearchToolConfigParams: type: "web\_search"; name; allowed\_domains; ... # 4 more

Configuration override for the web\_search tool.

type: Optional[Literal["web\_search"]]

name: Literal["web\_search"]

Must be "web\_search".

allowed\_domains: Optional[Sequence[str]]

Only return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

blocked\_domains: Optional[Sequence[str]]

Never return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



user\_location: Optional[[BetaManagedAgentsUserLocationParam](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

Approximate user location for search result localization.

type: Literal["approximate"]

Location precision. Only "approximate" is supported.



city: Optional[str]

City name.

minLength1

maxLength255

country: Optional[str]

Two-letter ISO 3166-1 country code, uppercase.



region: Optional[str]

Region or state name.

minLength1

maxLength255



timezone: Optional[str]

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



class BetaManagedAgentsWriteToolConfig: type: "write"; enabled; name; permission\_policy

Configuration for the write tool.

type: Literal["write"]

enabled: bool

name: Literal["write"]



permission\_policy: PermissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]



class BetaManagedAgentsWriteToolConfigParams: type: "write"; name; enabled; permission\_policy

Configuration override for the write tool.

type: Optional[Literal["write"]]

name: Literal["write"]

Must be "write".

enabled: Optional[bool]

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



permission\_policy: Optional[PermissionPolicy]

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy: type: "always\_allow"

Tool calls are automatically approved without user confirmation.

type: Literal["always\_allow"]



class BetaManagedAgentsAlwaysAskPolicy: type: "always\_ask"

Tool calls require user confirmation before execution.

type: Literal["always\_ask"]



class BetaManagedAgentsAutoPolicy: type: "auto"

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

type: Literal["auto"]

#### Agents[Versions](https://platform.claude.com/docs/en/api/python/beta/agents/versions?version=2023-06-01)

##### [List Agent Versions](https://platform.claude.com/docs/en/api/python/beta/agents/versions/list?version=2023-06-01)

beta.agents.versions.list(agent\_id, \*\*kwargs) -> SyncPageCursor[[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/python/beta/agents?version=2023-06-01)]

GET/v1/agents/{agent\_id}/versions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Fbeta%2Fagents+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
