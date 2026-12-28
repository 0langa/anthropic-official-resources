# Agents

API versionAPI version: 2023-06-01

LanguageLanguage: Java



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/beta/agents).

##### Endpoints

##### [Create Agent](https://platform.claude.com/docs/en/api/java/beta/agents/create?version=2023-06-01)

[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) beta().agents().create(params, requestOptions = RequestOptions.none())

POST/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Agents](https://platform.claude.com/docs/en/api/java/beta/agents/list?version=2023-06-01)

AgentListPage beta().agents().list(params = AgentListParams.none(), requestOptions = RequestOptions.none())

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Agent](https://platform.claude.com/docs/en/api/java/beta/agents/retrieve?version=2023-06-01)

[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) beta().agents().retrieve(params = AgentRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Agent](https://platform.claude.com/docs/en/api/java/beta/agents/update?version=2023-06-01)

[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) beta().agents().update(params = AgentUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Agent](https://platform.claude.com/docs/en/api/java/beta/agents/archive?version=2023-06-01)

[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) beta().agents().archive(params = AgentArchiveParams.none(), requestOptions = RequestOptions.none())

POST/v1/agents/{agent\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



class BetaManagedAgentsAdvisor { type; model; }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

Type type

String model

The advisor model id.



class BetaManagedAgentsAgent { type; id; archivedAt; /\* 13 more \*/ }

A Managed Agents `agent`.

Type type

String id



Optional<OffsetDateTime> archivedAt

When the agent was archived. Null if not archived.

formatdate-time



OffsetDateTime createdAt

A timestamp in RFC 3339 format

formatdate-time

Optional<String> description



[BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) executionIdentity

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



class BetaManagedAgentsAwsRoleExecutionIdentity { type = "aws\_role"; roleArn; }

An AWS IAM role principal as returned in API responses.

JsonValue type = "aws\_role"

String roleArn

The IAM role's ARN.



class BetaManagedAgentsServiceAccountExecutionIdentity { type = "service\_account"; }

The Anthropic-managed service account as returned in API responses.

JsonValue type = "service\_account"



List<[BetaManagedAgentsMcpServerUrlDefinition](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> mcpServers

Type type

String name

String url

Metadata metadata



[BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) model

Model identifier and configuration.



Optional<[BetaManagedAgentsMultiagent](https://platform.claude.com/docs/en/api/java/beta/sessions?version=2023-06-01)> multiagent

Multiagent orchestration configuration. Null when the agent is single-threaded.

One of the following:

String name



List<Skill> skills

One of the following:



class BetaManagedAgentsAnthropicSkill { type; skillId; version; }

A resolved Anthropic-managed skill.

Type type

String skillId

String version



class BetaManagedAgentsCustomSkill { type; skillId; version; }

A resolved user-created custom skill.

Type type

String skillId

String version

Optional<String> system



List<Tool> tools

One of the following:



class BetaManagedAgentsAgentToolset20260401 { type; configs; defaultConfig; }



class BetaManagedAgentsMcpToolset { type; configs; defaultConfig; mcpServerName; }



class BetaManagedAgentsCustomTool { type; description; inputSchema; name; }

A custom tool as returned in API responses.

Type type

String description



[BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inputSchema

JSON Schema for custom tool input parameters.

JsonValue type = "object"

Optional<Properties> properties

Optional<List<String>> required

String name



OffsetDateTime updatedAt

A timestamp in RFC 3339 format

formatdate-time



int version

The agent's current version. Starts at 1 and increments when the agent is modified.

formatint32



class BetaManagedAgentsAgentReference { type; id; version; }

A resolved agent reference with a concrete version.

Type type

String id



int version

formatint32



class BetaManagedAgentsAgentToolConfig: union

Configuration for a specific agent tool.



class BetaManagedAgentsBashToolConfig { type = "bash"; enabled; name; permissionPolicy; }

Configuration for the bash tool.

JsonValue type = "bash"

boolean enabled

JsonValue name = "bash"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsEditToolConfig { type = "edit"; enabled; name; permissionPolicy; }

Configuration for the edit tool.

JsonValue type = "edit"

boolean enabled

JsonValue name = "edit"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsReadToolConfig { type = "read"; enabled; name; permissionPolicy; }

Configuration for the read tool.

JsonValue type = "read"

boolean enabled

JsonValue name = "read"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsWriteToolConfig { type = "write"; enabled; name; permissionPolicy; }

Configuration for the write tool.

JsonValue type = "write"

boolean enabled

JsonValue name = "write"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGlobToolConfig { type = "glob"; enabled; name; permissionPolicy; }

Configuration for the glob tool.

JsonValue type = "glob"

boolean enabled

JsonValue name = "glob"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGrepToolConfig { type = "grep"; enabled; name; permissionPolicy; }

Configuration for the grep tool.

JsonValue type = "grep"

boolean enabled

JsonValue name = "grep"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsWebFetchToolConfig { type = "web\_fetch"; enabled; name; /\* 5 more \*/ }

Configuration for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfig { type = "web\_search"; enabled; name; /\* 4 more \*/ }

Configuration for the web\_search tool.



class BetaManagedAgentsAgentToolConfigParams: union

Configuration override for a specific tool within a toolset.



class BetaManagedAgentsBashToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the bash tool.



class BetaManagedAgentsEditToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the edit tool.



class BetaManagedAgentsReadToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the read tool.



class BetaManagedAgentsWriteToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the write tool.



class BetaManagedAgentsGlobToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the glob tool.



class BetaManagedAgentsGrepToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the grep tool.



class BetaManagedAgentsWebFetchToolConfigParams { type; name; allowedDomains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfigParams { type; name; allowedDomains; /\* 4 more \*/ }

Configuration override for the web\_search tool.



class BetaManagedAgentsAgentToolsetDefaultConfig { enabled; permissionPolicy; }

Resolved default configuration for agent tools.

boolean enabled



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsAgentToolsetDefaultConfigParams { enabled; permissionPolicy; }

Default configuration for all tools in a toolset.

Optional<Boolean> enabled

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.



Optional<PermissionPolicy> permissionPolicy

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsAgentToolset20260401 { type; configs; defaultConfig; }

Type type



List<[BetaManagedAgentsAgentToolConfig](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> configs

One of the following:



class BetaManagedAgentsBashToolConfig { type = "bash"; enabled; name; permissionPolicy; }

Configuration for the bash tool.

JsonValue type = "bash"

boolean enabled

JsonValue name = "bash"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsEditToolConfig { type = "edit"; enabled; name; permissionPolicy; }

Configuration for the edit tool.

JsonValue type = "edit"

boolean enabled

JsonValue name = "edit"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsReadToolConfig { type = "read"; enabled; name; permissionPolicy; }

Configuration for the read tool.

JsonValue type = "read"

boolean enabled

JsonValue name = "read"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsWriteToolConfig { type = "write"; enabled; name; permissionPolicy; }

Configuration for the write tool.

JsonValue type = "write"

boolean enabled

JsonValue name = "write"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGlobToolConfig { type = "glob"; enabled; name; permissionPolicy; }

Configuration for the glob tool.

JsonValue type = "glob"

boolean enabled

JsonValue name = "glob"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGrepToolConfig { type = "grep"; enabled; name; permissionPolicy; }

Configuration for the grep tool.

JsonValue type = "grep"

boolean enabled

JsonValue name = "grep"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsWebFetchToolConfig { type = "web\_fetch"; enabled; name; /\* 5 more \*/ }

Configuration for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfig { type = "web\_search"; enabled; name; /\* 4 more \*/ }

Configuration for the web\_search tool.



[BetaManagedAgentsAgentToolsetDefaultConfig](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) defaultConfig

Resolved default configuration for agent tools.

boolean enabled



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsAgentToolset20260401BashInput { command; restart; timeoutMs; }

Input payload for the `bash` tool of the
`agent_toolset_20260401` toolset. All fields are optional;
a normal invocation supplies `command`, while `restart=true`
(with no `command`) reboots the runner-side bash session.

Optional<String> command

Shell command to execute. Omit only when `restart` is true.

Optional<Boolean> restart

When true, restart the persistent bash session instead of
running a command. Subsequent calls without `restart` will
run against the fresh session.



Optional<Long> timeoutMs

Per-call timeout in milliseconds. Defaults to the
runner-wide tool timeout when omitted or zero.

minimum0



class BetaManagedAgentsAgentToolset20260401EditInput { filePath; newString; oldString; replaceAll; }

Input payload for the `edit` tool. Performs a string
replacement in the named file; by default `old_string` must
occur exactly once.

String filePath

Path of the file to edit.

String newString

Replacement text.

String oldString

Substring to find and replace.

Optional<Boolean> replaceAll

When true, replace every occurrence of `old_string`
instead of requiring a unique match.



class BetaManagedAgentsAgentToolset20260401GlobInput { pattern; path; }

Input payload for the `glob` tool. Returns paths matching a
doublestar glob pattern, newest first.

String pattern

Doublestar glob pattern (e.g. `**/*.go`). Absolute patterns
are only permitted when the runner is configured to allow
them.

Optional<String> path

Optional directory root to search under. Defaults to the
runner's working directory.



class BetaManagedAgentsAgentToolset20260401GrepInput { pattern; path; }

Input payload for the `grep` tool. Searches file contents for
a regular expression, returning matching lines.

String pattern

Regular expression to search for.

Optional<String> path

Optional directory root to search under. Defaults to the
runner's working directory.



class BetaManagedAgentsAgentToolset20260401Params { type; configs; defaultConfig; }

Configuration for built-in agent tools. Use this to enable or disable groups of tools available to the agent.

Type type



Optional<List<[BetaManagedAgentsAgentToolConfigParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)>> configs

Per-tool configuration overrides.

One of the following:



class BetaManagedAgentsBashToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the bash tool.



class BetaManagedAgentsEditToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the edit tool.



class BetaManagedAgentsReadToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the read tool.



class BetaManagedAgentsWriteToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the write tool.



class BetaManagedAgentsGlobToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the glob tool.



class BetaManagedAgentsGrepToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the grep tool.



class BetaManagedAgentsWebFetchToolConfigParams { type; name; allowedDomains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.



class BetaManagedAgentsWebSearchToolConfigParams { type; name; allowedDomains; /\* 4 more \*/ }

Configuration override for the web\_search tool.



Optional<[BetaManagedAgentsAgentToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> defaultConfig

Default configuration applied to all tools in this set.

Optional<Boolean> enabled

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.



Optional<PermissionPolicy> permissionPolicy

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsAgentToolset20260401ReadInput { filePath; viewRange; }

Input payload for the `read` tool. Reads file contents
relative to the runner's working directory (or absolute when
the runner permits).

String filePath

Path of the file to read.



Optional<List<Long>> viewRange

Optional `[start_line, end_line]` 1-indexed inclusive
range. When omitted the entire file is returned.
`end_line` of 0 or negative means "to end of file".

minItems2

maxItems2



class BetaManagedAgentsAgentToolset20260401WriteInput { content; filePath; }

Input payload for the `write` tool. Writes (overwriting) the
entire file contents.

String content

Full file contents to write.

String filePath

Path of the file to write.



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAnthropicSkill { type; skillId; version; }

A resolved Anthropic-managed skill.

Type type

String skillId

String version



class BetaManagedAgentsAnthropicSkillParams { type; skillId; version; }

An Anthropic-managed skill.

Type type



String skillId

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



Optional<String> version

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsAwsRoleExecutionIdentity { type = "aws\_role"; roleArn; }

An AWS IAM role principal as returned in API responses.

JsonValue type = "aws\_role"

String roleArn

The IAM role's ARN.



class BetaManagedAgentsAwsRoleExecutionIdentityParams { type = "aws\_role"; roleArn; }

An AWS IAM role principal.

JsonValue type = "aws\_role"



String roleArn

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



class BetaManagedAgentsBashToolConfig { type = "bash"; enabled; name; permissionPolicy; }

Configuration for the bash tool.

JsonValue type = "bash"

boolean enabled

JsonValue name = "bash"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsBashToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the bash tool.

Optional<Type> type

JsonValue name = "bash"

Must be "bash".

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsCustomSkill { type; skillId; version; }

A resolved user-created custom skill.

Type type

String skillId

String version



class BetaManagedAgentsCustomSkillParams { type; skillId; version; }

A user-created custom skill.

Type type



String skillId

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



Optional<String> version

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsCustomTool { type; description; inputSchema; name; }

A custom tool as returned in API responses.

Type type

String description



[BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inputSchema

JSON Schema for custom tool input parameters.

JsonValue type = "object"

Optional<Properties> properties

Optional<List<String>> required

String name



class BetaManagedAgentsCustomToolInputSchema { type = "object"; properties; required; }

JSON Schema for custom tool input parameters.

JsonValue type = "object"

Optional<Properties> properties

Optional<List<String>> required



class BetaManagedAgentsCustomToolParams { type; description; inputSchema; name; }

A custom tool that is executed by the API client rather than the agent. When the agent calls this tool, an `agent.custom_tool_use` event is emitted and the session goes idle, waiting for the client to provide the result via a `user.custom_tool_result` event.

Type type



String description

Description of what the tool does, shown to the agent to help it decide when to use the tool.

minLength1



[BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inputSchema

JSON Schema defining the expected input parameters for the tool.

JsonValue type = "object"

Optional<Properties> properties

Optional<List<String>> required



String name

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.

minLength1

maxLength128



class BetaManagedAgentsEditToolConfig { type = "edit"; enabled; name; permissionPolicy; }

Configuration for the edit tool.

JsonValue type = "edit"

boolean enabled

JsonValue name = "edit"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsEditToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the edit tool.

Optional<Type> type

JsonValue name = "edit"

Must be "edit".

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsEffortHigh { type; }

High effort. Favors reasoning depth.

Type type



class BetaManagedAgentsEffortLow { type; }

Low effort. Favors latency over reasoning depth.

Type type



class BetaManagedAgentsEffortMax { type; }

Maximum effort. Favors reasoning depth over latency.

Type type



class BetaManagedAgentsEffortMedium { type; }

Medium effort. Balances latency and reasoning depth.

Type type



class BetaManagedAgentsEffortXhigh { type; }

Extra-high effort. Not all models accept this level.

Type type



class BetaManagedAgentsExecutionIdentity: union

Execution principal for runs of this agent as returned in API responses.



class BetaManagedAgentsAwsRoleExecutionIdentity { type = "aws\_role"; roleArn; }

An AWS IAM role principal as returned in API responses.

JsonValue type = "aws\_role"

String roleArn

The IAM role's ARN.



class BetaManagedAgentsServiceAccountExecutionIdentity { type = "service\_account"; }

The Anthropic-managed service account as returned in API responses.

JsonValue type = "service\_account"



class BetaManagedAgentsExecutionIdentityParams: union

Execution principal for runs of this agent: `service_account` (the default) or `aws_role`.



class BetaManagedAgentsAwsRoleExecutionIdentityParams { type = "aws\_role"; roleArn; }

An AWS IAM role principal.

JsonValue type = "aws\_role"



String roleArn

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.

maxLength2048



class BetaManagedAgentsServiceAccountExecutionIdentityParams { type = "service\_account"; }

The Anthropic-managed service account — the default execution principal. Carries no identifier.

JsonValue type = "service\_account"



class BetaManagedAgentsGlobToolConfig { type = "glob"; enabled; name; permissionPolicy; }

Configuration for the glob tool.

JsonValue type = "glob"

boolean enabled

JsonValue name = "glob"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGlobToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the glob tool.

Optional<Type> type

JsonValue name = "glob"

Must be "glob".

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGrepToolConfig { type = "grep"; enabled; name; permissionPolicy; }

Configuration for the grep tool.

JsonValue type = "grep"

boolean enabled

JsonValue name = "grep"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsGrepToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the grep tool.

Optional<Type> type

JsonValue name = "grep"

Must be "grep".

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsMcpServerUrlDefinition { type; name; url; }

URL-based MCP server connection as returned in API responses.

Type type

String name

String url



class BetaManagedAgentsMcpToolConfig { enabled; name; permissionPolicy; }

Resolved configuration for a specific MCP tool.

boolean enabled

String name



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsMcpToolConfigParams { name; enabled; permissionPolicy; }

Configuration override for a specific MCP tool.



String name

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

Optional<Boolean> enabled

Whether this tool is enabled. Overrides the `default_config` setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsMcpToolset { type; configs; defaultConfig; mcpServerName; }

Type type



List<[BetaManagedAgentsMcpToolConfig](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> configs

boolean enabled

String name



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



[BetaManagedAgentsMcpToolsetDefaultConfig](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) defaultConfig

Resolved default configuration for all tools from an MCP server.

boolean enabled



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"

String mcpServerName



class BetaManagedAgentsMcpToolsetDefaultConfig { enabled; permissionPolicy; }

Resolved default configuration for all tools from an MCP server.

boolean enabled



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsMcpToolsetDefaultConfigParams { enabled; permissionPolicy; }

Default configuration for all tools from an MCP server.

Optional<Boolean> enabled

Whether tools are enabled by default. Defaults to true if not specified.



Optional<PermissionPolicy> permissionPolicy

Default permission policy for tools from this server.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsMcpToolsetParams { type; mcpServerName; configs; defaultConfig; }

Configuration for tools from an MCP server defined in `mcp_servers`.

Type type



String mcpServerName

Name of the MCP server. Must match a server name from the mcp\_servers array. 1-255 characters.

minLength1

maxLength255



Optional<List<[BetaManagedAgentsMcpToolConfigParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)>> configs

Per-tool configuration overrides.



String name

Name of the MCP tool to configure. 1-128 characters.

minLength1

maxLength128

Optional<Boolean> enabled

Whether this tool is enabled. Overrides the `default_config` setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Overrides the `default_config` setting.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



Optional<[BetaManagedAgentsMcpToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> defaultConfig

Default configuration for all tools from this server.

Optional<Boolean> enabled

Whether tools are enabled by default. Defaults to true if not specified.



Optional<PermissionPolicy> permissionPolicy

Default permission policy for tools from this server.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



enum BetaManagedAgentsModel

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

CLAUDE\_HAIKU\_5\_5("claude-haiku-5-5")

Fastest model for high-volume, real-time tasks

CLAUDE\_SONNET\_5\_5("claude-sonnet-5-5")

Efficient model for coding and agents

CLAUDE\_OPUS\_5\_5("claude-opus-5-5")

Powerful intelligence for coding, knowledge work, and long-running agents

CLAUDE\_FABLE\_5\_1("claude-fable-5-1")

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

CLAUDE\_SONNET\_5("claude-sonnet-5")

Efficient model for coding and agents

CLAUDE\_FABLE\_5("claude-fable-5")

Next generation of intelligence for the hardest knowledge work and coding problems

CLAUDE\_OPUS\_5("claude-opus-5")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_8("claude-opus-4-8")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_7("claude-opus-4-7")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_6("claude-opus-4-6")

Powerful intelligence for long-running agents and coding

CLAUDE\_SONNET\_4\_6("claude-sonnet-4-6")

Best combination of speed and intelligence

CLAUDE\_HAIKU\_4\_5("claude-haiku-4-5")

CLAUDE\_HAIKU\_4\_5\_20251001("claude-haiku-4-5-20251001")

CLAUDE\_OPUS\_4\_5("claude-opus-4-5")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_5\_20251101("claude-opus-4-5-20251101")

Powerful intelligence for long-running agents and coding



CLAUDE\_SONNET\_4\_5("claude-sonnet-4-5")⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



CLAUDE\_SONNET\_4\_5\_20250929("claude-sonnet-4-5-20250929")⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



class BetaManagedAgentsModelConfig { id; effort; inferenceGeo; speed; }

Model identifier and configuration.



BetaManagedAgentsModel id

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Optional<Effort> effort

How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.

One of the following:



class BetaManagedAgentsEffortLow { type; }

Low effort. Favors latency over reasoning depth.

Type type



class BetaManagedAgentsEffortMedium { type; }

Medium effort. Balances latency and reasoning depth.

Type type



class BetaManagedAgentsEffortHigh { type; }

High effort. Favors reasoning depth.

Type type



class BetaManagedAgentsEffortXhigh { type; }

Extra-high effort. Not all models accept this level.

Type type



class BetaManagedAgentsEffortMax { type; }

Maximum effort. Favors reasoning depth over latency.

Type type

Optional<String> inferenceGeo

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo.



Optional<Speed> speed

Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time.

One of the following:

STANDARD("standard")

FAST("fast")



class BetaManagedAgentsModelConfigParams { id; effort; inferenceGeo; speed; }

An object that defines additional configuration control over model use



BetaManagedAgentsModel id

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Optional<Effort> effort

How hard Claude works on each inference call. Accepts a bare level string (`"high"`) or `{"type": "high"}`. On create, omitting it resolves the per-model default; on update, omitting it leaves the stored value unchanged.

One of the following:



enum BetaManagedAgentsEffortLevel

How hard Claude works on each turn. Higher levels favor reasoning depth over latency. Not all models accept every level; invalid combinations are rejected at create time.

LOW("low")

Low effort. Favors latency over reasoning depth.

MEDIUM("medium")

Medium effort. Balances latency and reasoning depth.

HIGH("high")

High effort. Favors reasoning depth.

XHIGH("xhigh")

Extra-high effort. Not all models accept this level.

MAX("max")

Maximum effort. Favors reasoning depth over latency.



class BetaManagedAgentsEffortLow { type; }

Low effort. Favors latency over reasoning depth.

Type type



class BetaManagedAgentsEffortMedium { type; }

Medium effort. Balances latency and reasoning depth.

Type type



class BetaManagedAgentsEffortHigh { type; }

High effort. Favors reasoning depth.

Type type



class BetaManagedAgentsEffortXhigh { type; }

Extra-high effort. Not all models accept this level.

Type type



class BetaManagedAgentsEffortMax { type; }

Maximum effort. Favors reasoning depth over latency.

Type type

Optional<String> inferenceGeo

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo. On update, `model` is whole-object replacement — omitting inference\_geo clears it.



Optional<Speed> speed

Inference speed mode. Defaults to `standard`.

One of the following:

STANDARD("standard")

FAST("fast")



class BetaManagedAgentsMultiagentAdvisor: union

Whether the session's primary thread can consult an advisor model.



class BetaManagedAgentsMultiagentAdvisorEnabled { type = "enabled"; model; }

The session's primary thread can consult `model` mid-turn.

JsonValue type = "enabled"

String model

The advisor model id.



class BetaManagedAgentsMultiagentAdvisorDisabled { type = "disabled"; }

The agent has no advisor.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentAdvisorDisabled { type = "disabled"; }

The agent has no advisor.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentAdvisorDisabledParams { type = "disabled"; }

The agent has no advisor.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentAdvisorEnabled { type = "enabled"; model; }

The session's primary thread can consult `model` mid-turn.

JsonValue type = "enabled"

String model

The advisor model id.



class BetaManagedAgentsMultiagentAdvisorEnabledParams { type = "enabled"; model; }

The session's primary thread can consult `model` mid-turn.

JsonValue type = "enabled"



String model

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



class BetaManagedAgentsMultiagentAdvisorParams: union

Whether the session's primary thread can consult an advisor model.



class BetaManagedAgentsMultiagentAdvisorEnabledParams { type = "enabled"; model; }

The session's primary thread can consult `model` mid-turn.

JsonValue type = "enabled"



String model

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



class BetaManagedAgentsMultiagentAdvisorDisabledParams { type = "disabled"; }

The agent has no advisor.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentCoordinator { type; agents; }

Resolved coordinator topology with a concrete agent roster.

Type type



List<Agent> agents

Agents the coordinator may spawn as session threads, each resolved to a specific version.

One of the following:



class BetaManagedAgentsAgentReference { type; id; version; }

A resolved agent reference with a concrete version.

Type type

String id



int version

formatint32



class BetaManagedAgentsAdvisor { type; model; }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn.

Type type

String model

The advisor model id.



class BetaManagedAgentsMultiagentCoordinatorParams { type; agents; }

A coordinator topology: the session's primary thread orchestrates work by spawning session threads, each running an agent drawn from the `agents` roster.

Type type



List<[BetaManagedAgentsMultiagentRosterEntryParams](https://platform.claude.com/docs/en/api/java/beta/sessions?version=2023-06-01)> agents

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).

One of the following:

String



class BetaManagedAgentsAgentParams { type; id; version; }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type type



String id

The `agent` ID.

minLength1

maxLength128



Optional<Integer> version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsAdvisorParams { type; model; }

Platform advisor roster entry: a model the session's primary thread may consult mid-turn. At most one per roster; the entry occupies the roster name `anthropic.advisor`.

Type type



String model

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



class BetaManagedAgentsMultiagentInlineAgents: union

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.



class BetaManagedAgentsMultiagentInlineAgentsEnabled { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabled { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabled { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentInlineAgentsEnabled { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsParams: union

Whether the agent can define inline agents. The agent defines an inline agent itself, in a workflow run's plan or when it spawns a session thread, and the inline agent is not saved.



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentPredefinedAgentParams: union

One agent in a `predefined_agents` list. It is an agent ID string, an `agent` reference with an optional `version`, or `self` for the agent that owns this configuration.

String



class BetaManagedAgentsAgentParams { type; id; version; }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type type



String id

The `agent` ID.

minLength1

maxLength128



Optional<Integer> version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsMultiagentSubagents: union

Whether the agent can spawn session threads.



class BetaManagedAgentsMultiagentSubagentsEnabled { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can spawn session threads.

JsonValue type = "enabled"



[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inlineAgents

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabled { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



List<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

Type type

String id



int version

formatint32



class BetaManagedAgentsMultiagentSubagentsDisabled { type = "disabled"; }

The agent cannot spawn session threads.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentSubagentsDisabled { type = "disabled"; }

The agent cannot spawn session threads.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentSubagentsDisabledParams { type = "disabled"; }

The agent cannot spawn session threads.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentSubagentsEnabled { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can spawn session threads.

JsonValue type = "enabled"



[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inlineAgents

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabled { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



List<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.

Type type

String id



int version

formatint32



class BetaManagedAgentsMultiagentSubagentsEnabledParams { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

JsonValue type = "enabled"



Optional<[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> inlineAgents

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



Optional<List<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)>> predefinedAgents

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

String



class BetaManagedAgentsAgentParams { type; id; version; }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type type



String id

The `agent` ID.

minLength1

maxLength128



Optional<Integer> version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsMultiagentSubagentsParams: union

Whether the agent can spawn session threads.



class BetaManagedAgentsMultiagentSubagentsEnabledParams { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

JsonValue type = "enabled"



Optional<[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> inlineAgents

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



Optional<List<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)>> predefinedAgents

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

String



class BetaManagedAgentsAgentParams { type; id; version; }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type type



String id

The `agent` ID.

minLength1

maxLength128



Optional<Integer> version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsMultiagentSubagentsDisabledParams { type = "disabled"; }

The agent cannot spawn session threads.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentWorkflows: union

Whether the agent can start workflow runs.



class BetaManagedAgentsMultiagentWorkflowsEnabled { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can start workflow runs.

JsonValue type = "enabled"



[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inlineAgents

Whether a run's plan can define inline agents, which are not saved.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabled { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



List<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

Type type

String id



int version

formatint32



class BetaManagedAgentsMultiagentWorkflowsDisabled { type = "disabled"; }

The agent cannot start workflow runs.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentWorkflowsDisabled { type = "disabled"; }

The agent cannot start workflow runs.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentWorkflowsDisabledParams { type = "disabled"; }

The agent cannot start workflow runs.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagentWorkflowsEnabled { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can start workflow runs.

JsonValue type = "enabled"



[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inlineAgents

Whether a run's plan can define inline agents, which are not saved.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabled { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabled { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



List<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.

Type type

String id



int version

formatint32



class BetaManagedAgentsMultiagentWorkflowsEnabledParams { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

JsonValue type = "enabled"



Optional<[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> inlineAgents

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



Optional<List<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)>> predefinedAgents

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

String



class BetaManagedAgentsAgentParams { type; id; version; }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type type



String id

The `agent` ID.

minLength1

maxLength128



Optional<Integer> version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsMultiagentWorkflowsParams: union

Whether the agent can start workflow runs.



class BetaManagedAgentsMultiagentWorkflowsEnabledParams { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.

JsonValue type = "enabled"



Optional<[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> inlineAgents

Whether a run's plan can define inline agents. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentInlineAgentsEnabledParams { type = "enabled"; }

The agent can define inline agents.

JsonValue type = "enabled"



class BetaManagedAgentsMultiagentInlineAgentsDisabledParams { type = "disabled"; }

The agent cannot define inline agents.

JsonValue type = "disabled"



Optional<List<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)>> predefinedAgents

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.

One of the following:

String



class BetaManagedAgentsAgentParams { type; id; version; }

Specification for an Agent. Provide a specific `version` or use the short-form `agent="agent_id"` for the most recent version

Type type



String id

The `agent` ID.

minLength1

maxLength128



Optional<Integer> version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.

formatint32



class BetaManagedAgentsMultiagentSelfParams { type; }

Sentinel roster entry meaning "the agent that owns this configuration". Resolved server-side to a concrete agent reference.

Type type



class BetaManagedAgentsMultiagentWorkflowsDisabledParams { type = "disabled"; }

The agent cannot start workflow runs.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagent20261001 { type = "multiagent\_20261001"; advisor; subagents; workflows; }

Resolved multiagent configuration with three members, each enabled or disabled on its own.

JsonValue type = "multiagent\_20261001"



[BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) advisor

Whether the session's primary thread can consult an advisor model.

One of the following:



class BetaManagedAgentsMultiagentAdvisorEnabled { type = "enabled"; model; }

The session's primary thread can consult `model` mid-turn.

JsonValue type = "enabled"

String model

The advisor model id.



class BetaManagedAgentsMultiagentAdvisorDisabled { type = "disabled"; }

The agent has no advisor.

JsonValue type = "disabled"



[BetaManagedAgentsMultiagentSubagents](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) subagents

Whether the agent can spawn session threads.

One of the following:



class BetaManagedAgentsMultiagentSubagentsEnabled { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can spawn session threads.



class BetaManagedAgentsMultiagentSubagentsDisabled { type = "disabled"; }

The agent cannot spawn session threads.

JsonValue type = "disabled"



[BetaManagedAgentsMultiagentWorkflows](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) workflows

Whether the agent can start workflow runs.

One of the following:



class BetaManagedAgentsMultiagentWorkflowsEnabled { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can start workflow runs.



class BetaManagedAgentsMultiagentWorkflowsDisabled { type = "disabled"; }

The agent cannot start workflow runs.

JsonValue type = "disabled"



class BetaManagedAgentsMultiagent20261001Params { type = "multiagent\_20261001"; advisor; subagents; workflows; }

Multiagent configuration with three members, each enabled or disabled on its own. On an update, if the agent's stored `multiagent` also has type `multiagent_20261001`, this configuration is merged into the stored one, level by level, instead of replacing it. A key that the update omits keeps its stored value. A key sent as null takes its default, on create as well, so `"workflows": null` enables workflows. An object sent with a `type` other than the stored one replaces the stored object, and the keys that it omits take their defaults. A `predefined_agents` list that is sent replaces the stored list. Every object that is sent needs its `type`, and an enabled `advisor` needs its `model`. Other validation applies to the merged result.

JsonValue type = "multiagent\_20261001"



Optional<[BetaManagedAgentsMultiagentAdvisorParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> advisor

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

One of the following:



class BetaManagedAgentsMultiagentAdvisorEnabledParams { type = "enabled"; model; }

The session's primary thread can consult `model` mid-turn.

JsonValue type = "enabled"



String model

A Claude model id. The model must be permitted as an advisor for this agent's model.

minLength1

maxLength256



class BetaManagedAgentsMultiagentAdvisorDisabledParams { type = "disabled"; }

The agent has no advisor.

JsonValue type = "disabled"



Optional<[BetaManagedAgentsMultiagentSubagentsParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> subagents

Whether the agent can spawn session threads. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentSubagentsEnabledParams { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can spawn session threads. Each thread runs a predefined agent, which is a saved agent in `predefined_agents`, or an inline agent, which the agent defines when it spawns the thread and which is not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



class BetaManagedAgentsMultiagentSubagentsDisabledParams { type = "disabled"; }

The agent cannot spawn session threads.

JsonValue type = "disabled"



Optional<[BetaManagedAgentsMultiagentWorkflowsParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> workflows

Whether the agent can start workflow runs. Defaults to enabled.

One of the following:



class BetaManagedAgentsMultiagentWorkflowsEnabledParams { type = "enabled"; inlineAgents; predefinedAgents; }

The agent can start workflow runs. Each run follows a plan, a program that the agent writes. A plan can use predefined agents, which are the saved agents in `predefined_agents`, and inline agents, which it defines itself and which are not saved. If `inline_agents` is disabled, `predefined_agents` must name at least one agent.



class BetaManagedAgentsMultiagentWorkflowsDisabledParams { type = "disabled"; }

The agent cannot start workflow runs.

JsonValue type = "disabled"



class BetaManagedAgentsReadToolConfig { type = "read"; enabled; name; permissionPolicy; }

Configuration for the read tool.

JsonValue type = "read"

boolean enabled

JsonValue name = "read"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsReadToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the read tool.

Optional<Type> type

JsonValue name = "read"

Must be "read".

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsServiceAccountExecutionIdentity { type = "service\_account"; }

The Anthropic-managed service account as returned in API responses.

JsonValue type = "service\_account"



class BetaManagedAgentsServiceAccountExecutionIdentityParams { type = "service\_account"; }

The Anthropic-managed service account — the default execution principal. Carries no identifier.

JsonValue type = "service\_account"



class BetaManagedAgentsSessionThreadAgent { type; id; description; /\* 8 more \*/ }

Resolved `agent` definition for a single `session_thread`. Snapshot of the agent at thread creation time. The multiagent roster is not repeated here; read it from `Session.agent`.

Type type

String id

Optional<String> description



[BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) executionIdentity

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

One of the following:



class BetaManagedAgentsAwsRoleExecutionIdentity { type = "aws\_role"; roleArn; }

An AWS IAM role principal as returned in API responses.

JsonValue type = "aws\_role"

String roleArn

The IAM role's ARN.



class BetaManagedAgentsServiceAccountExecutionIdentity { type = "service\_account"; }

The Anthropic-managed service account as returned in API responses.

JsonValue type = "service\_account"



List<[BetaManagedAgentsMcpServerUrlDefinition](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> mcpServers

Type type

String name

String url



[BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) model

Model identifier and configuration.

String name



List<Skill> skills

One of the following:



class BetaManagedAgentsAnthropicSkill { type; skillId; version; }

A resolved Anthropic-managed skill.

Type type

String skillId

String version



class BetaManagedAgentsCustomSkill { type; skillId; version; }

A resolved user-created custom skill.

Type type

String skillId

String version

Optional<String> system



List<Tool> tools

One of the following:



class BetaManagedAgentsAgentToolset20260401 { type; configs; defaultConfig; }



class BetaManagedAgentsMcpToolset { type; configs; defaultConfig; mcpServerName; }



class BetaManagedAgentsCustomTool { type; description; inputSchema; name; }

A custom tool as returned in API responses.

Type type

String description



[BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01) inputSchema

JSON Schema for custom tool input parameters.

JsonValue type = "object"

Optional<Properties> properties

Optional<List<String>> required

String name



int version

formatint32



class BetaManagedAgentsSkillParams: union

Skill to load in the session container.



class BetaManagedAgentsAnthropicSkillParams { type; skillId; version; }

An Anthropic-managed skill.

Type type



String skillId

Identifier of the Anthropic skill (e.g., "xlsx").

minLength1

maxLength64



Optional<String> version

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsCustomSkillParams { type; skillId; version; }

A user-created custom skill.

Type type



String skillId

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

minLength1

maxLength64



Optional<String> version

Version to pin. Defaults to latest if omitted.

minLength1

maxLength64



class BetaManagedAgentsUrlMcpServerParams { type; name; url; }

URL-based MCP server connection.

Type type



String name

Unique name for this server, referenced by mcp\_toolset configurations. 1-255 characters.

minLength1

maxLength255



String url

Endpoint URL for the MCP server.

maxLength2048



class BetaManagedAgentsUserLocation { type = "approximate"; city; country; /\* 2 more \*/ }

Approximate user location for search result localization.

JsonValue type = "approximate"

Location precision. Only "approximate" is supported.



Optional<String> city

City name.

minLength1

maxLength255

Optional<String> country

Two-letter ISO 3166-1 country code, uppercase.



Optional<String> region

Region or state name.

minLength1

maxLength255



Optional<String> timezone

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



class BetaManagedAgentsWebFetchToolConfig { type = "web\_fetch"; enabled; name; /\* 5 more \*/ }

Configuration for the web\_fetch tool.

JsonValue type = "web\_fetch"

boolean enabled

JsonValue name = "web\_fetch"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



Optional<[BetaManagedAgentsWebFetchUrlSources](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> urlSources

Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.



Optional<[BetaManagedAgentsWebFetchUrlSourceToolFilter](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> clientToolResults

Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

One of the following:



Optional<[BetaManagedAgentsWebFetchUrlSourceToolFilter](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> serverToolResults

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

One of the following:



Optional<[BetaManagedAgentsWebFetchUrlSourceUserInput](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> userInput

Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.

One of the following:



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"

Optional<List<String>> allowedDomains

Optional<List<String>> blockedDomains



Optional<Integer> maxContentTokens

formatint32



class BetaManagedAgentsWebFetchToolConfigParams { type; name; allowedDomains; /\* 5 more \*/ }

Configuration override for the web\_fetch tool.

Optional<Type> type

JsonValue name = "web\_fetch"

Must be "web\_fetch".

Optional<List<String>> allowedDomains

Only fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

Optional<List<String>> blockedDomains

Never fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<Integer> maxContentTokens

Maximum number of tokens of fetched text content to include in context per call. Does not apply to binary content such as PDFs.

formatint32



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



Optional<[BetaManagedAgentsWebFetchUrlSourcesParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> urlSources

Which sources contribute URLs the tool may fetch. Omit to allow every source.



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceExcept { type = "except"; tools; }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

JsonValue type = "except"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourceOnly { type = "only"; tools; }

Only the named tools' results contribute URLs that may be fetched.

JsonValue type = "only"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



enum BetaManagedAgentsWebFetchUrlSourceShorthand

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

ALL("all")

NONE("none")



class BetaManagedAgentsWebFetchUrlSourceToolFilter: union

Which tools' results contribute URLs that may be fetched.



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourceOnly { type = "only"; tools; }

Only the named tools' results contribute URLs that may be fetched.

JsonValue type = "only"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceExcept { type = "except"; tools; }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

JsonValue type = "except"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceToolFilterParams: union

Which tools' results contribute URLs that may be fetched. Accepts the string "all" or "none", or an object whose type is "all", "none", "only" or "except". Responses use the object form.



enum BetaManagedAgentsWebFetchUrlSourceShorthand

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

ALL("all")

NONE("none")



class BetaManagedAgentsWebFetchUrlSourceToolFilter: union

Which tools' results contribute URLs that may be fetched.



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourceOnly { type = "only"; tools; }

Only the named tools' results contribute URLs that may be fetched.

JsonValue type = "only"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceExcept { type = "except"; tools; }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

JsonValue type = "except"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceToolReference { type = "tool\_reference"; name; }

Names one tool in an only or except list.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceUserInput: union

Whether URLs in the text of user messages may be fetched.



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourceUserInputParams: union

Whether URLs in the text of user messages may be fetched. Accepts the string "all" or "none", or the object {"type": "all"} or {"type": "none"}. Responses use the object form.



enum BetaManagedAgentsWebFetchUrlSourceShorthand

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

ALL("all")

NONE("none")



class BetaManagedAgentsWebFetchUrlSourceUserInput: union

Whether URLs in the text of user messages may be fetched.



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSources { clientToolResults; serverToolResults; userInput; }

Which sources contribute URLs the web\_fetch tool may fetch. A key that is null was not set and allows every URL from that source.



Optional<[BetaManagedAgentsWebFetchUrlSourceToolFilter](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> clientToolResults

Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

One of the following:



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourceOnly { type = "only"; tools; }

Only the named tools' results contribute URLs that may be fetched.

JsonValue type = "only"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceExcept { type = "except"; tools; }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

JsonValue type = "except"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



Optional<[BetaManagedAgentsWebFetchUrlSourceToolFilter](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> serverToolResults

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

One of the following:



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourceOnly { type = "only"; tools; }

Only the named tools' results contribute URLs that may be fetched.

JsonValue type = "only"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



class BetaManagedAgentsWebFetchUrlSourceExcept { type = "except"; tools; }

Every tool's results contribute URLs that may be fetched, except the named tools' results.

JsonValue type = "except"



List<[BetaManagedAgentsWebFetchUrlSourceToolReference](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.

JsonValue type = "tool\_reference"

Must be "tool\_reference".



String name

Name of the tool. Compared exactly, so upper and lower case letters are different.

minLength1

maxLength128



Optional<[BetaManagedAgentsWebFetchUrlSourceUserInput](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> userInput

Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.

One of the following:



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebFetchUrlSourcesParams { clientToolResults; serverToolResults; userInput; }

Which sources contribute URLs the web\_fetch tool may fetch. When web\_fetch is limited to URLs the conversation has already shown the model (in a user message, a custom tool's result, or an earlier web\_search or web\_fetch result), each key narrows one of those sources and defaults to "all". Setting all three keys to "none" is rejected.



Optional<[BetaManagedAgentsWebFetchUrlSourceToolFilterParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> clientToolResults

Which custom tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be a custom tool in the same tools array.

One of the following:



enum BetaManagedAgentsWebFetchUrlSourceShorthand

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

ALL("all")

NONE("none")



class BetaManagedAgentsWebFetchUrlSourceToolFilter: union

Which tools' results contribute URLs that may be fetched.



Optional<[BetaManagedAgentsWebFetchUrlSourceToolFilterParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> serverToolResults

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be "web\_search" or "web\_fetch".

One of the following:



enum BetaManagedAgentsWebFetchUrlSourceShorthand

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

ALL("all")

NONE("none")



class BetaManagedAgentsWebFetchUrlSourceToolFilter: union

Which tools' results contribute URLs that may be fetched.



Optional<[BetaManagedAgentsWebFetchUrlSourceUserInputParams](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> userInput

Whether URLs in the text of user messages may be fetched: "all" (the default) or "none".

One of the following:



enum BetaManagedAgentsWebFetchUrlSourceShorthand

String form of a url\_sources value that has no field other than its type: "all" means {"type": "all"} and "none" means {"type": "none"}.

ALL("all")

NONE("none")



class BetaManagedAgentsWebFetchUrlSourceUserInput: union

Whether URLs in the text of user messages may be fetched.



class BetaManagedAgentsWebFetchUrlSourceAll { type = "all"; }

Every URL from this source may be fetched. This is the default.

JsonValue type = "all"



class BetaManagedAgentsWebFetchUrlSourceNone { type = "none"; }

This source contributes no URLs that may be fetched.

JsonValue type = "none"



class BetaManagedAgentsWebSearchToolConfig { type = "web\_search"; enabled; name; /\* 4 more \*/ }

Configuration for the web\_search tool.

JsonValue type = "web\_search"

boolean enabled

JsonValue name = "web\_search"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"

Optional<List<String>> allowedDomains

Optional<List<String>> blockedDomains



Optional<[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> userLocation

Approximate user location for search result localization.

JsonValue type = "approximate"

Location precision. Only "approximate" is supported.



Optional<String> city

City name.

minLength1

maxLength255

Optional<String> country

Two-letter ISO 3166-1 country code, uppercase.



Optional<String> region

Region or state name.

minLength1

maxLength255



Optional<String> timezone

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



class BetaManagedAgentsWebSearchToolConfigParams { type; name; allowedDomains; /\* 4 more \*/ }

Configuration override for the web\_search tool.

Optional<Type> type

JsonValue name = "web\_search"

Must be "web\_search".

Optional<List<String>> allowedDomains

Only return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

Optional<List<String>> blockedDomains

Never return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



Optional<[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/java/beta/agents?version=2023-06-01)> userLocation

Approximate user location for search result localization.

JsonValue type = "approximate"

Location precision. Only "approximate" is supported.



Optional<String> city

City name.

minLength1

maxLength255

Optional<String> country

Two-letter ISO 3166-1 country code, uppercase.



Optional<String> region

Region or state name.

minLength1

maxLength255



Optional<String> timezone

IANA timezone identifier, e.g. "America/Los\_Angeles".

minLength1

maxLength255



class BetaManagedAgentsWriteToolConfig { type = "write"; enabled; name; permissionPolicy; }

Configuration for the write tool.

JsonValue type = "write"

boolean enabled

JsonValue name = "write"



PermissionPolicy permissionPolicy

Permission policy for tool execution.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"



class BetaManagedAgentsWriteToolConfigParams { type; name; enabled; permissionPolicy; }

Configuration override for the write tool.

Optional<Type> type

JsonValue name = "write"

Must be "write".

Optional<Boolean> enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.



Optional<PermissionPolicy> permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

One of the following:



class BetaManagedAgentsAlwaysAllowPolicy { type; }

Tool calls are automatically approved without user confirmation.

Type type



class BetaManagedAgentsAlwaysAskPolicy { type; }

Tool calls require user confirmation before execution.

Type type



class BetaManagedAgentsAutoPolicy { type = "auto"; }

The server decides each tool call individually: it judges, from the tool, its input, and the session content so far, whether the call is safe to execute or high-risk, and evaluates it to allow when judged safe and to deny when judged high-risk. A call the server cannot reach a judgement on evaluates to ask.

JsonValue type = "auto"

#### Agents[Versions](https://platform.claude.com/docs/en/api/java/beta/agents/versions?version=2023-06-01)

##### [List Agent Versions](https://platform.claude.com/docs/en/api/java/beta/agents/versions/list?version=2023-06-01)

VersionListPage beta().agents().versions().list(params = VersionListParams.none(), requestOptions = RequestOptions.none())

GET/v1/agents/{agent\_id}/versions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Fbeta%2Fagents+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
