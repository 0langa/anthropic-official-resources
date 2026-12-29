# Versions

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions).

##### Endpoints

##### [Create Plugin Version](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/create?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.New(ctx, pluginID, params) (\*[BetaPluginVersion](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01), error)

POST/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

##### [List Plugin Versions](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/list?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.List(ctx, pluginID, params) (\*PageCursor[[BetaPluginVersion](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01)], error)

GET/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List a Plugin's versions, newest first.

##### [Get Plugin Version](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/retrieve?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.Get(ctx, version, params) (\*[BetaPluginVersion](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01), error)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

##### [Download Plugin Version Archive](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/download?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.Download(ctx, version, params) (\*Response, error)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}/content

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Download one version's `.zip` archive, exactly as stored. Each download of a
Plugin from a member's personal plugin marketplace is recorded on the Compliance API
activity feed.

##### Models



type BetaPluginVersion struct { Type: "plugin\_version"; ID; Components; /\* 9 more \*/ }



Type PluginVersion

Always `plugin_version`.

defaultplugin\_version

ID string

The version's ID.



Components [][BetaPluginComponent](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01)

What the version contains; null when not enumerated.



Type BetaPluginComponentType

The kind of component.

One of the following:

const BetaPluginComponentTypeAgent BetaPluginComponentType = "agent"

const BetaPluginComponentTypeCli BetaPluginComponentType = "cli"

const BetaPluginComponentTypeCommand BetaPluginComponentType = "command"

const BetaPluginComponentTypeHook BetaPluginComponentType = "hook"

const BetaPluginComponentTypeMCPServer BetaPluginComponentType = "mcp\_server"

const BetaPluginComponentTypeSkill BetaPluginComponentType = "skill"

Description string

What the component declares about itself; always null for MCP servers, hooks, and CLIs.

Name string

The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.



ContentScan [BetaPluginContentScan](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01)

This version's content scan; null when it has not been scanned.



Assessment BetaPluginContentScanAssessment

The scan's verdict; set only when `status` is `completed`.

One of the following:

const BetaPluginContentScanAssessmentFail BetaPluginContentScanAssessment = "fail"

const BetaPluginContentScanAssessmentPass BetaPluginContentScanAssessment = "pass"

const BetaPluginContentScanAssessmentUnknown BetaPluginContentScanAssessment = "unknown"

const BetaPluginContentScanAssessmentWarn BetaPluginContentScanAssessment = "warn"

Reason string

The primary mechanism behind a `warn` or `fail`, such as `credential-exposure` or `guardrail-tampering`; a mechanism this API does not yet name reads as `other`. Null on a `pass`, whenever `assessment` is null, and when no mechanism is reported for the verdict.



Status BetaPluginContentScanStatus

`processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run or its outcome cannot be read.

One of the following:

const BetaPluginContentScanStatusCompleted BetaPluginContentScanStatus = "completed"

const BetaPluginContentScanStatusErrored BetaPluginContentScanStatus = "errored"

const BetaPluginContentScanStatusProcessing BetaPluginContentScanStatus = "processing"



CreatedAt Time

RFC 3339.

formatdate-time



CreatedBy BetaPluginVersionCreatedByUnion

Who uploaded this version; null when not recorded.

One of the following:



type BetaPluginUserActor struct { Type: "user\_actor"; EmailAddress; UserID }



Type UserActor

A member of the organization.

defaultuser\_actor

EmailAddress string

The member's email address; may be null, for example when they are no longer a member of the organization.

UserID string

The member's User ID.



type BetaPluginAPIActor struct { Type: "api\_actor"; APIKeyID }



Type APIActor

An Admin API key, in the same form the Compliance API activity feed uses for it.

defaultapi\_actor

APIKeyID string

The key's ID.

Description string

The manifest's description; null when it declares none.

DisplayName string

The manifest's display name; null when it declares none.

ManifestVersion string

The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026).

PluginID string

The Plugin's ID.



Reach BetaPluginVersionReach

How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`.

One of the following:

const BetaPluginVersionReachContained BetaPluginVersionReach = "contained"

const BetaPluginVersionReachPrivileged BetaPluginVersionReach = "privileged"

const BetaPluginVersionReachRemote BetaPluginVersionReach = "remote"

ReleaseNotes string

As supplied with the upload; null when none were supplied.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fplugins%2Fversions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
