# Agents

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/agents).

##### Endpoints

##### [Create Agent](https://platform.claude.com/docs/en/api/php/beta/agents/create?version=2023-06-01)

$client->beta->agents->create([Model](https://platform.claude.com/docs/en/api/php/beta/agents/create?version=2023-06-01) model, string name, ?string description, ?[BetaManagedAgentsExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) executionIdentity, ?list<[BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> mcpServers, ?array<string,string> metadata, ?[BetaManagedAgentsMultiagentParams](https://platform.claude.com/docs/en/api/php/beta/sessions?version=2023-06-01) multiagent, ?list<[BetaManagedAgentsSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> skills, ?string system, ?list<Tool> tools, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

POST/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Agents](https://platform.claude.com/docs/en/api/php/beta/agents/list?version=2023-06-01)

$client->beta->agents->list(?\Datetime createdAtGte, ?\Datetime createdAtLte, ?bool includeArchived, ?int limit, ?string page, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): PageCursor<[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)>

GET/v1/agents

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Get Agent](https://platform.claude.com/docs/en/api/php/beta/agents/retrieve?version=2023-06-01)

$client->beta->agents->retrieve(string agentID, ?int version, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

GET/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update Agent](https://platform.claude.com/docs/en/api/php/beta/agents/update?version=2023-06-01)

$client->beta->agents->update(string agentID, ?string description, ?[BetaManagedAgentsExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) executionIdentity, ?list<[BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> mcpServers, ?array<string,string> metadata, ?[Model](https://platform.claude.com/docs/en/api/php/beta/agents/update?version=2023-06-01) model, ?[BetaManagedAgentsMultiagentParams](https://platform.claude.com/docs/en/api/php/beta/sessions?version=2023-06-01) multiagent, ?string name, ?list<[BetaManagedAgentsSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> skills, ?string system, ?list<Tool> tools, ?int version, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

POST/v1/agents/{agent\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive Agent](https://platform.claude.com/docs/en/api/php/beta/agents/archive?version=2023-06-01)

$client->beta->agents->archive(string agentID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

POST/v1/agents/{agent\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



class [BetaManagedAgentsAdvisor](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $model; }

Type type

string model

The advisor model id.



class [BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $id; $archivedAt; /\* 13 more \*/ }

Type type

string id

?\Datetime archivedAt

When the agent was archived. Null if not archived.

\Datetime createdAt

A timestamp in RFC 3339 format

?string description

[BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) executionIdentity

Execution principal for runs of this agent. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

list<[BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> mcpServers

array<string,string> metadata

[BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) model

Model identifier and configuration.

?[BetaManagedAgentsMultiagent](https://platform.claude.com/docs/en/api/php/beta/sessions?version=2023-06-01) multiagent

Multiagent orchestration configuration. Null when the agent is single-threaded.

string name

list<Skill> skills

?string system

list<Tool> tools

\Datetime updatedAt

A timestamp in RFC 3339 format

int version

The agent's current version. Starts at 1 and increments when the agent is modified.



class [BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $id; $version; }

Type type

string id

int version



class [BetaManagedAgentsAgentToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsBashToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'bash'; $enabled; $name; $permissionPolicy; }

"bash" type

bool enabled

"bash" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsEditToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'edit'; $enabled; $name; $permissionPolicy; }

"edit" type

bool enabled

"edit" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsReadToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'read'; $enabled; $name; $permissionPolicy; }

"read" type

bool enabled

"read" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsWriteToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'write'; $enabled; $name; $permissionPolicy; }

"write" type

bool enabled

"write" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsGlobToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'glob'; $enabled; $name; $permissionPolicy; }

"glob" type

bool enabled

"glob" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsGrepToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'grep'; $enabled; $name; $permissionPolicy; }

"grep" type

bool enabled

"grep" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsWebFetchToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'web\_fetch'; $enabled; $name; /\* 5 more \*/ }

"web\_fetch" type

bool enabled

"web\_fetch" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.

?[BetaManagedAgentsWebFetchURLSources](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) urlSources

Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.

?list<string> allowedDomains

?list<string> blockedDomains

?int maxContentTokens



class [BetaManagedAgentsWebSearchToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'web\_search'; $enabled; $name; /\* 4 more \*/ }

"web\_search" type

bool enabled

"web\_search" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.

?list<string> allowedDomains

?list<string> blockedDomains

?[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) userLocation

Approximate user location for search result localization.



class [BetaManagedAgentsAgentToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsBashToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"bash" name

Must be "bash".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsEditToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"edit" name

Must be "edit".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsReadToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"read" name

Must be "read".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsWriteToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"write" name

Must be "write".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsGlobToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"glob" name

Must be "glob".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsGrepToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"grep" name

Must be "grep".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsWebFetchToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $allowedDomains; /\* 5 more \*/ }

?Type type

"web\_fetch" name

Must be "web\_fetch".

?list<string> allowedDomains

Only fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

?list<string> blockedDomains

Never fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?int maxContentTokens

Maximum number of tokens of fetched text content to include in context per call. Does not apply to binary content such as PDFs.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

?[BetaManagedAgentsWebFetchURLSourcesParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) urlSources

Which sources contribute URLs the tool may fetch. Omit to allow every source.



class [BetaManagedAgentsWebSearchToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $allowedDomains; /\* 4 more \*/ }

?Type type

"web\_search" name

Must be "web\_search".

?list<string> allowedDomains

Only return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

?list<string> blockedDomains

Never return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

?[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) userLocation

Approximate user location for search result localization.



class [BetaManagedAgentsAgentToolsetDefaultConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $enabled; $permissionPolicy; }

bool enabled

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsAgentToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $enabled; $permissionPolicy; }

?bool enabled

Whether tools are enabled and available to Claude by default. Defaults to true if not specified.

?PermissionPolicy permissionPolicy

Default permission policy for tools. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsAgentToolset20260401](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $configs; $defaultConfig; }

Type type

list<[BetaManagedAgentsAgentToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> configs

[BetaManagedAgentsAgentToolsetDefaultConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) defaultConfig

Resolved default configuration for agent tools.



class [BetaManagedAgentsAgentToolset20260401BashInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $command; $restart; $timeoutMs; }

?string command

Shell command to execute. Omit only when `restart` is true.

?bool restart

When true, restart the persistent bash session instead of
running a command. Subsequent calls without `restart` will
run against the fresh session.

?int timeoutMs

Per-call timeout in milliseconds. Defaults to the
runner-wide tool timeout when omitted or zero.



class [BetaManagedAgentsAgentToolset20260401EditInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $filePath; $newString; $oldString; $replaceAll; }

string filePath

Path of the file to edit.

string newString

Replacement text.

string oldString

Substring to find and replace.

?bool replaceAll

When true, replace every occurrence of `old_string`
instead of requiring a unique match.



class [BetaManagedAgentsAgentToolset20260401GlobInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $pattern; $path; }

string pattern

Doublestar glob pattern (e.g. `**/*.go`). Absolute patterns
are only permitted when the runner is configured to allow
them.

?string path

Optional directory root to search under. Defaults to the
runner's working directory.



class [BetaManagedAgentsAgentToolset20260401GrepInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $pattern; $path; }

string pattern

Regular expression to search for.

?string path

Optional directory root to search under. Defaults to the
runner's working directory.



class [BetaManagedAgentsAgentToolset20260401Params](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $configs; $defaultConfig; }

Type type

?list<[BetaManagedAgentsAgentToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> configs

Per-tool configuration overrides.

?[BetaManagedAgentsAgentToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) defaultConfig

Default configuration applied to all tools in this set.



class [BetaManagedAgentsAgentToolset20260401ReadInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $filePath; $viewRange; }

string filePath

Path of the file to read.

?list<int> viewRange

Optional `[start_line, end_line]` 1-indexed inclusive
range. When omitted the entire file is returned.
`end_line` of 0 or negative means "to end of file".



class [BetaManagedAgentsAgentToolset20260401WriteInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $content; $filePath; }

string content

Full file contents to write.

string filePath

Path of the file to write.



class [BetaManagedAgentsAlwaysAllowPolicy](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsAlwaysAskPolicy](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsAnthropicSkill](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $skillID; $version; }

Type type

string skillID

string version



class [BetaManagedAgentsAnthropicSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $skillID; $version; }

Type type

string skillID

Identifier of the Anthropic skill (e.g., "xlsx").

?string version

Version to pin. Defaults to latest if omitted.



class [BetaManagedAgentsAutoPolicy](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'auto'; }

"auto" type



class [BetaManagedAgentsAWSRoleExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'aws\_role'; $roleARN; }

"aws\_role" type

string roleARN

The IAM role's ARN.



class [BetaManagedAgentsAWSRoleExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'aws\_role'; $roleARN; }

"aws\_role" type

string roleARN

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.



class [BetaManagedAgentsBashToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'bash'; $enabled; $name; $permissionPolicy; }

"bash" type

bool enabled

"bash" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsBashToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"bash" name

Must be "bash".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsCustomSkill](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $skillID; $version; }

Type type

string skillID

string version



class [BetaManagedAgentsCustomSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $skillID; $version; }

Type type

string skillID

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

?string version

Version to pin. Defaults to latest if omitted.



class [BetaManagedAgentsCustomTool](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $description; $inputSchema; $name; }

Type type

string description

[BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inputSchema

JSON Schema for custom tool input parameters.

string name



class [BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'object'; $properties; $required; }

"object" type

?array<string,mixed> properties

?list<string> required



class [BetaManagedAgentsCustomToolParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $description; $inputSchema; $name; }

Type type

string description

Description of what the tool does, shown to the agent to help it decide when to use the tool.

[BetaManagedAgentsCustomToolInputSchema](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inputSchema

JSON Schema defining the expected input parameters for the tool.

string name

Unique name for the tool. 1-128 characters; letters, digits, underscores, and hyphens.



class [BetaManagedAgentsEditToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'edit'; $enabled; $name; $permissionPolicy; }

"edit" type

bool enabled

"edit" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsEditToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"edit" name

Must be "edit".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsEffortHigh](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsEffortLow](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsEffortMax](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsEffortMedium](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsEffortXhigh](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsAWSRoleExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'aws\_role'; $roleARN; }

"aws\_role" type

string roleARN

The IAM role's ARN.



class [BetaManagedAgentsServiceAccountExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'service\_account'; }

"service\_account" type



class [BetaManagedAgentsExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsAWSRoleExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'aws\_role'; $roleARN; }

"aws\_role" type

string roleARN

The IAM role's ARN, e.g. "arn:aws:iam::123456789012:role/my-agent-runner". Maximum 2048 characters.



class [BetaManagedAgentsServiceAccountExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'service\_account'; }

"service\_account" type



class [BetaManagedAgentsGlobToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'glob'; $enabled; $name; $permissionPolicy; }

"glob" type

bool enabled

"glob" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsGlobToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"glob" name

Must be "glob".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsGrepToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'grep'; $enabled; $name; $permissionPolicy; }

"grep" type

bool enabled

"grep" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsGrepToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"grep" name

Must be "grep".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $url; }

Type type

string name

string url



class [BetaManagedAgentsMCPToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $enabled; $name; $permissionPolicy; }

bool enabled

string name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsMCPToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $name; $enabled; $permissionPolicy; }

string name

Name of the MCP tool to configure. 1-128 characters.

?bool enabled

Whether this tool is enabled. Overrides the `default_config` setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Overrides the `default_config` setting.



class [BetaManagedAgentsMCPToolset](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $configs; $defaultConfig; $mcpServerName; }

Type type

list<[BetaManagedAgentsMCPToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> configs

[BetaManagedAgentsMCPToolsetDefaultConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) defaultConfig

Resolved default configuration for all tools from an MCP server.

string mcpServerName



class [BetaManagedAgentsMCPToolsetDefaultConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $enabled; $permissionPolicy; }

bool enabled

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsMCPToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $enabled; $permissionPolicy; }

?bool enabled

Whether tools are enabled by default. Defaults to true if not specified.

?PermissionPolicy permissionPolicy

Default permission policy for tools from this server.



class [BetaManagedAgentsMCPToolsetParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $mcpServerName; $configs; $defaultConfig; }

Type type

string mcpServerName

Name of the MCP server. Must match a server name from the mcp\_servers array. 1-255 characters.

?list<[BetaManagedAgentsMCPToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> configs

Per-tool configuration overrides.

?[BetaManagedAgentsMCPToolsetDefaultConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) defaultConfig

Default configuration for all tools from this server.



enum [BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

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

string



class [BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $id; $effort; $inferenceGeo; $speed; }



[BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) id

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

?Effort effort

How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.

?string inferenceGeo

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo.

?Speed speed

Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time.



class [BetaManagedAgentsModelConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $id; $effort; $inferenceGeo; $speed; }



[BetaManagedAgentsModel](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) id

The model that will power your agent.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

?Effort effort

How hard Claude works on each inference call. Accepts a bare level string (`"high"`) or `{"type": "high"}`. On create, omitting it resolves the per-model default; on update, omitting it leaves the stored value unchanged.

?string inferenceGeo

Geographic region for model inference. When unset, requests fall through to the workspace's default\_inference\_geo. On update, `model` is whole-object replacement — omitting inference\_geo clears it.

?Speed speed

Inference speed mode. Defaults to `standard`.



class [BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentAdvisorEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $model; }

"enabled" type

string model

The advisor model id.



class [BetaManagedAgentsMultiagentAdvisorDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentAdvisorDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentAdvisorDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentAdvisorEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $model; }

"enabled" type

string model

The advisor model id.



class [BetaManagedAgentsMultiagentAdvisorEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $model; }

"enabled" type

string model

A Claude model id. The model must be permitted as an advisor for this agent's model.



class [BetaManagedAgentsMultiagentAdvisorParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentAdvisorEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $model; }

"enabled" type

string model

A Claude model id. The model must be permitted as an advisor for this agent's model.



class [BetaManagedAgentsMultiagentAdvisorDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentCoordinator](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $agents; }

Type type

list<Agent> agents

Agents the coordinator may spawn as session threads, each resolved to a specific version.



class [BetaManagedAgentsMultiagentCoordinatorParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $agents; }

Type type

list<[BetaManagedAgentsMultiagentRosterEntryParams](https://platform.claude.com/docs/en/api/php/beta/sessions?version=2023-06-01)> agents

Agents the coordinator may spawn as session threads. 1–20 entries. Each entry is an agent ID string, a versioned `{"type":"agent","id","version"}` reference, or `{"type":"self"}` to allow recursive self-invocation. Entries must reference distinct agents (after resolving `self` and string forms); at most one `self`. Referenced agents must exist, must not be archived, and must not themselves have `multiagent` set (depth limit 1).



class [BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; }

"enabled" type



class [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentInlineAgentsDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentInlineAgentsEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; }

"enabled" type



class [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; }

"enabled" type



class [BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentInlineAgentsEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; }

"enabled" type



class [BetaManagedAgentsMultiagentInlineAgentsDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:

string



class [BetaManagedAgentsAgentParams](https://platform.claude.com/docs/en/api/php/beta/sessions?version=2023-06-01) { $type; $id; $version; }

Type type

string id

The `agent` ID.

?int version

The specific `agent` version to use. Omit to use the latest version. Must be at least 1 if specified.



class [BetaManagedAgentsMultiagentSelfParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsMultiagentSelfParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; }

Type type



class [BetaManagedAgentsMultiagentSubagents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentSubagentsEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

list<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.



class [BetaManagedAgentsMultiagentSubagentsDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentSubagentsDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentSubagentsDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentSubagentsEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether the agent can define inline agents, which are not saved, when it spawns session threads.

list<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that this agent can spawn as session threads, each resolved to a specific version.



class [BetaManagedAgentsMultiagentSubagentsEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

?[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

?list<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.



class [BetaManagedAgentsMultiagentSubagentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentSubagentsEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

?[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether the agent can define inline agents when it spawns session threads. Defaults to enabled.

?list<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents that this agent can spawn as session threads. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `workflows.predefined_agents`, and an agent in one list is not added to the other.



class [BetaManagedAgentsMultiagentSubagentsDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentWorkflows](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentWorkflowsEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether a run's plan can define inline agents, which are not saved.

list<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.



class [BetaManagedAgentsMultiagentWorkflowsDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentWorkflowsDisabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentWorkflowsDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagentWorkflowsEnabled](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

[BetaManagedAgentsMultiagentInlineAgents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether a run's plan can define inline agents, which are not saved.

list<[BetaManagedAgentsAgentReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents, which are saved agents that a run's plan can use, each resolved to a specific version.



class [BetaManagedAgentsMultiagentWorkflowsEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

?[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether a run's plan can define inline agents. Defaults to enabled.

?list<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.



class [BetaManagedAgentsMultiagentWorkflowsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsMultiagentWorkflowsEnabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'enabled'; $inlineAgents; $predefinedAgents; }

"enabled" type

?[BetaManagedAgentsMultiagentInlineAgentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) inlineAgents

Whether a run's plan can define inline agents. Defaults to enabled.

?list<[BetaManagedAgentsMultiagentPredefinedAgentParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> predefinedAgents

Predefined agents that a run's plan can use. At most 20. Defaults to null. Null and an empty list both mean no predefined agents. This list is separate from `subagents.predefined_agents`, and an agent in one list is not added to the other.



class [BetaManagedAgentsMultiagentWorkflowsDisabledParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'disabled'; }

"disabled" type



class [BetaManagedAgentsMultiagent20261001](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'multiagent\_20261001'; $advisor; $subagents; $workflows; }

"multiagent\_20261001" type

[BetaManagedAgentsMultiagentAdvisor](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) advisor

Whether the session's primary thread can consult an advisor model.

[BetaManagedAgentsMultiagentSubagents](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) subagents

Whether the agent can spawn session threads.

[BetaManagedAgentsMultiagentWorkflows](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) workflows

Whether the agent can start workflow runs.



class [BetaManagedAgentsMultiagent20261001Params](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'multiagent\_20261001'; $advisor; $subagents; $workflows; }

"multiagent\_20261001" type

?[BetaManagedAgentsMultiagentAdvisorParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) advisor

Whether the session's primary thread can consult an advisor model. Defaults to disabled.

?[BetaManagedAgentsMultiagentSubagentsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) subagents

Whether the agent can spawn session threads. Defaults to enabled.

?[BetaManagedAgentsMultiagentWorkflowsParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) workflows

Whether the agent can start workflow runs. Defaults to enabled.



class [BetaManagedAgentsReadToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'read'; $enabled; $name; $permissionPolicy; }

"read" type

bool enabled

"read" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsReadToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"read" name

Must be "read".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.



class [BetaManagedAgentsServiceAccountExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'service\_account'; }

"service\_account" type



class [BetaManagedAgentsServiceAccountExecutionIdentityParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'service\_account'; }

"service\_account" type



class [BetaManagedAgentsSessionThreadAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $id; $description; /\* 8 more \*/ }

Type type

string id

?string description

[BetaManagedAgentsExecutionIdentity](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) executionIdentity

Execution principal snapshotted from the agent at session creation. Always present; `{"type": "service_account"}` when runs carry no customer-named principal.

list<[BetaManagedAgentsMCPServerURLDefinition](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> mcpServers

[BetaManagedAgentsModelConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) model

Model identifier and configuration.

string name

list<Skill> skills

?string system

list<Tool> tools

int version



class [BetaManagedAgentsSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsAnthropicSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $skillID; $version; }

Type type

string skillID

Identifier of the Anthropic skill (e.g., "xlsx").

?string version

Version to pin. Defaults to latest if omitted.



class [BetaManagedAgentsCustomSkillParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $skillID; $version; }

Type type

string skillID

Tagged ID of the custom skill (e.g., "skill\_01XJ5...").

?string version

Version to pin. Defaults to latest if omitted.



class [BetaManagedAgentsURLMCPServerParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $url; }

Type type

string name

Unique name for this server, referenced by mcp\_toolset configurations. 1-255 characters.

string url

Endpoint URL for the MCP server.



class [BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'approximate'; $city; $country; /\* 2 more \*/ }

"approximate" type

Location precision. Only "approximate" is supported.

?string city

City name.

?string country

Two-letter ISO 3166-1 country code, uppercase.

?string region

Region or state name.

?string timezone

IANA timezone identifier, e.g. "America/Los\_Angeles".



class [BetaManagedAgentsWebFetchToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'web\_fetch'; $enabled; $name; /\* 5 more \*/ }

"web\_fetch" type

bool enabled

"web\_fetch" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.

?[BetaManagedAgentsWebFetchURLSources](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) urlSources

Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source.

?list<string> allowedDomains

?list<string> blockedDomains

?int maxContentTokens



class [BetaManagedAgentsWebFetchToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $allowedDomains; /\* 5 more \*/ }

?Type type

"web\_fetch" name

Must be "web\_fetch".

?list<string> allowedDomains

Only fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

?list<string> blockedDomains

Never fetch URLs whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme, port, or path). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?int maxContentTokens

Maximum number of tokens of fetched text content to include in context per call. Does not apply to binary content such as PDFs.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

?[BetaManagedAgentsWebFetchURLSourcesParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) urlSources

Which sources contribute URLs the tool may fetch. Omit to allow every source.



class [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'all'; }

"all" type



class [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'except'; $tools; }

"except" type

list<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.



class [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'none'; }

"none" type



class [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'only'; $tools; }

"only" type

list<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.



enum [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:

"all"

"none"



class [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'all'; }

"all" type



class [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'none'; }

"none" type



class [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'only'; $tools; }

"only" type

list<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.



class [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'except'; $tools; }

"except" type

list<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.



class [BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



enum [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:

"all"

"none"



class [BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'all'; }

"all" type



class [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'none'; }

"none" type



class [BetaManagedAgentsWebFetchURLSourceOnly](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'only'; $tools; }

"only" type

list<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> tools

The tools whose results contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "none" to allow no tool's results.



class [BetaManagedAgentsWebFetchURLSourceExcept](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'except'; $tools; }

"except" type

list<[BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)> tools

The tools whose results do not contribute. Between 1 and 128 entries, each with a different name. An empty list is rejected; use "all" to leave out no tool's results.



class [BetaManagedAgentsWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'tool\_reference'; $name; }

"tool\_reference" type

Must be "tool\_reference".

string name

Name of the tool. Compared exactly, so upper and lower case letters are different.



class [BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'all'; }

"all" type



class [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'none'; }

"none" type



class [BetaManagedAgentsWebFetchURLSourceUserInputParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



enum [BetaManagedAgentsWebFetchURLSourceShorthand](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:

"all"

"none"



class [BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)

One of the following:



class [BetaManagedAgentsWebFetchURLSourceAll](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'all'; }

"all" type



class [BetaManagedAgentsWebFetchURLSourceNone](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'none'; }

"none" type



class [BetaManagedAgentsWebFetchURLSources](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $clientToolResults; $serverToolResults; $userInput; }

?[BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) clientToolResults

Which custom tools' results contribute URLs that may be fetched. Null when not set, which allows every custom tool's results.

?[BetaManagedAgentsWebFetchURLSourceToolFilter](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) serverToolResults

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched. Null when not set, which allows both.

?[BetaManagedAgentsWebFetchURLSourceUserInput](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) userInput

Whether URLs in the text of user messages may be fetched. Null when not set, which allows them.



class [BetaManagedAgentsWebFetchURLSourcesParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $clientToolResults; $serverToolResults; $userInput; }

?[BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) clientToolResults

Which custom tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be a custom tool in the same tools array.

?[BetaManagedAgentsWebFetchURLSourceToolFilterParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) serverToolResults

Which of the web\_search and web\_fetch tools' results contribute URLs that may be fetched: "all" (the default), "none", or an only or except list. Each name in a list must be "web\_search" or "web\_fetch".

?[BetaManagedAgentsWebFetchURLSourceUserInputParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) userInput

Whether URLs in the text of user messages may be fetched: "all" (the default) or "none".



class [BetaManagedAgentsWebSearchToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'web\_search'; $enabled; $name; /\* 4 more \*/ }

"web\_search" type

bool enabled

"web\_search" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.

?list<string> allowedDomains

?list<string> blockedDomains

?[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) userLocation

Approximate user location for search result localization.



class [BetaManagedAgentsWebSearchToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $allowedDomains; /\* 4 more \*/ }

?Type type

"web\_search" name

Must be "web\_search".

?list<string> allowedDomains

Only return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "docs.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with blocked\_domains.

?list<string> blockedDomains

Never return search results whose host is one of these domains or a subdomain of one. Each entry is a plain hostname like "ads.example.com" (no scheme or port; an optional path suffix is accepted). At most 64 entries; an empty list is rejected (omit the field instead). Cannot be combined with allowed\_domains.

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

?[BetaManagedAgentsUserLocation](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) userLocation

Approximate user location for search result localization.



class [BetaManagedAgentsWriteToolConfig](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type = 'write'; $enabled; $name; $permissionPolicy; }

"write" type

bool enabled

"write" name

PermissionPolicy permissionPolicy

Permission policy for tool execution.



class [BetaManagedAgentsWriteToolConfigParams](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01) { $type; $name; $enabled; $permissionPolicy; }

?Type type

"write" name

Must be "write".

?bool enabled

Whether this tool is enabled and available to Claude. Overrides the default\_config setting.

?PermissionPolicy permissionPolicy

Permission policy for this tool. Controls whether tool calls are auto-approved or require confirmation.

#### Agents[Versions](https://platform.claude.com/docs/en/api/php/beta/agents/versions?version=2023-06-01)

##### [List Agent Versions](https://platform.claude.com/docs/en/api/php/beta/agents/versions/list?version=2023-06-01)

$client->beta->agents->versions->list(string agentID, ?int limit, ?string page, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): PageCursor<[BetaManagedAgentsAgent](https://platform.claude.com/docs/en/api/php/beta/agents?version=2023-06-01)>

GET/v1/agents/{agent\_id}/versions

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Fagents+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
