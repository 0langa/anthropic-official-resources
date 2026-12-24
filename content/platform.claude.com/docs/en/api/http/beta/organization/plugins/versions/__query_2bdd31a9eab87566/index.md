# Versions

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions).

##### Endpoints

##### [Create Plugin Version](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/create?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

##### [List Plugin Versions](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/list?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List a Plugin's versions, newest first.

##### [Get Plugin Version](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/retrieve?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

##### [Download Plugin Version Archive](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/versions/download?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}/content

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Download one version's `.zip` archive, exactly as stored. Each download of a
Plugin from a member's personal plugin marketplace is recorded on the Compliance API
activity feed.

##### Models



BetaPluginVersion object{ type: "plugin\_version", id, components, 9 more }



type: "plugin\_version"

Always `plugin_version`.

defaultplugin\_version

id: string

The version's ID.



components: array of [BetaPluginComponent](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) { type, description, name } or null

What the version contains; null when not enumerated.



type: "agent" or "cli" or "command" or 3 more

The kind of component.

One of the following:

"agent"

"cli"

"command"

"hook"

"mcp\_server"

"skill"

description: string or null

What the component declares about itself; always null for MCP servers, hooks, and CLIs.

name: string

The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.



content\_scan: [BetaPluginContentScan](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) { assessment, reason, status } or null

This version's content scan; null when it has not been scanned.



assessment: "fail" or "pass" or "unknown" or "warn" or null

The scan's verdict; set only when `status` is `completed`.

One of the following:

"fail"

"pass"

"unknown"

"warn"

reason: string or null

The primary mechanism behind a `warn` or `fail`, such as `credential-exposure` or `guardrail-tampering`; a mechanism this API does not yet name reads as `other`. Null on a `pass`, whenever `assessment` is null, and when no mechanism is reported for the verdict.



status: "completed" or "errored" or "processing"

`processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run or its outcome cannot be read.

One of the following:

"completed"

"errored"

"processing"



created\_at: string

RFC 3339.

formatdate-time



created\_by: [BetaPluginUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or [BetaPluginAPIActor](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or null

Who uploaded this version; null when not recorded.

One of the following:



BetaPluginUserActor object{ type: "user\_actor", email\_address, user\_id }



type: "user\_actor"

A member of the organization.

defaultuser\_actor

email\_address: string or null

The member's email address; may be null, for example when they are no longer a member of the organization.

user\_id: string

The member's User ID.



BetaPluginAPIActor object{ type: "api\_actor", api\_key\_id }



type: "api\_actor"

An Admin API key, in the same form the Compliance API activity feed uses for it.

defaultapi\_actor

api\_key\_id: string

The key's ID.

description: string or null

The manifest's description; null when it declares none.

display\_name: string or null

The manifest's display name; null when it declares none.

manifest\_version: string or null

The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026).

plugin\_id: string

The Plugin's ID.



reach: "contained" or "privileged" or "remote" or null

How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`.

One of the following:

"contained"

"privileged"

"remote"

release\_notes: string or null

As supplied with the upload; null when none were supplied.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fplugins%2Fversions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
