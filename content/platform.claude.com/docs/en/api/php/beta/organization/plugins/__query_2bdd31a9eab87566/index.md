# Plugins

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/organization/plugins).

##### Endpoints

##### [Create Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/create?version=2023-06-01)

$client->beta->organization->plugins->create(list<FileParam | string> files, ?string marketplaceID, ?string releaseNotes, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01)

POST/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization-owned Plugin and its first version by uploading the
version's files.

##### [Get Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/retrieve?version=2023-06-01)

$client->beta->organization->plugins->retrieve(string pluginID, ?string organizationID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a Plugin by ID.

##### [Update Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/update?version=2023-06-01)

$client->beta->organization->plugins->update(string pluginID, string servedVersionID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads are stored but no longer change what is served, and pinning cannot currently
be undone, here or in claude.ai.

##### [List Plugins](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/list?version=2023-06-01)

$client->beta->organization->plugins->list(?\Datetime createdAtGt, ?\Datetime createdAtGte, ?\Datetime createdAtLt, ?\Datetime createdAtLte, ?int limit, ?string marketplaceID, ?string organizationID, ?[OwnerType](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/list?version=2023-06-01) ownerType, ?string ownerUserID, ?string page, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): PageCursor<[Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01)>

GET/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the Plugins created under the organization, newest first: those in the
organization's own plugin marketplaces and those in members' personal plugin
marketplaces.

##### [Delete Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/delete?version=2023-06-01)

$client->beta->organization->plugins->delete(string pluginID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [DeletedPlugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Permanently delete a Plugin and every version it holds, exactly as when an
administrator deletes it in claude.ai. The Plugin may belong to the organization or
to a member, including a member who has since left the organization.

##### Models



class [DeletedPlugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'plugin\_deleted'; $id; }

"plugin\_deleted" type

Always `plugin_deleted`.

string id

The deleted Plugin's ID.



class [Plugin](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'plugin'; $id; $components; /\* 16 more \*/ }

"plugin" type

Always `plugin`.

string id

The Plugin's ID.

?list<[PluginComponent](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01)> components

What the served version contains; null when not enumerated.

?[PluginContentScan](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) contentScan

The served version's content scan; null when it has not been scanned.

\Datetime createdAt

RFC 3339.

?CreatedBy createdBy

Who created the Plugin; null when no creator is recorded.

?string description

The served version's description.

?string displayName

The served version's display name.

string latestVersionID

The newest version.

?string manifestVersion

The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when).

string marketplaceID

The ID of the plugin marketplace the Plugin lives in.

string name

Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same.

?OrganizationInstallationPreference organizationInstallationPreference

Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

?bool organizationInstallationPreferenceInherited

Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin.

Owner owner

Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in.



?Reach reach

How far the served version reaches, or `null` if it is not classified.

`remote` means it declares an MCP server or a CLI. `privileged` means it declares no MCP server or CLI, but declares a hook, monitor, language server, or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). Otherwise it is `contained`.

If the frontmatter of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if it declares an MCP server or a CLI), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, or `contained` where the same files stored today would be `privileged` or `null`.

string servedVersionID

The version claude.ai serves to members.

bool servedVersionPinned

False while the served version follows each new version; true once it has been pinned to one.

\Datetime updatedAt

RFC 3339. Moves on a new version and on a served-version change; a change to the Plugin's installation settings or shares does not move it.



class [PluginAPIActor](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'api\_actor'; $apiKeyID; }

"api\_actor" type

An Admin API key, in the same form the Compliance API activity feed uses for it.

string apiKeyID

The key's ID.



class [PluginComponent](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type; $description; $name; }

Type type

The kind of component.

?string description

What the component declares about itself; always null for MCP servers, hooks, and CLIs.

string name

The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.



class [PluginContentScan](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $assessment; $reason; $status; }

?Assessment assessment

The scan's verdict; set only when `status` is `completed`.

?string reason

The primary mechanism behind a `warn` or `fail`, such as `credential-exposure` or `guardrail-tampering`; a mechanism this API does not yet name reads as `other`. Null on a `pass`, whenever `assessment` is null, and when no mechanism is reported for the verdict.

Status status

`processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run or its outcome cannot be read.



class [PluginOwnerOrganization](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'organization'; }

"organization" type

The Plugin lives in a plugin marketplace the organization owns.



class [PluginOwnerUser](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'user'; $userID; }

"user" type

The Plugin lives in one member's personal plugin marketplace.

string userID

The member's User ID.



class [PluginTargetOrganization](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'organization'; }

"organization" type

Every member of the organization.



class [PluginTargetOrganizationMember](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'organization\_member'; $userID; }

"organization\_member" type

One member of the organization.

string userID

The member's User ID.



class [PluginTargetRBACGroup](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'rbac\_group'; $rbacGroupID; }

"rbac\_group" type

An RBAC Group.

string rbacGroupID

The RBAC Group's ID.



class [PluginUserActor](https://platform.claude.com/docs/en/api/php/beta/organization/plugins?version=2023-06-01) { $type = 'user\_actor'; $emailAddress; $userID; }

"user\_actor" type

A member of the organization.

?string emailAddress

The member's email address; may be null, for example when they are no longer a member of the organization.

string userID

The member's User ID.

#### Plugins[Versions](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions?version=2023-06-01)

##### [Create Plugin Version](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions/create?version=2023-06-01)

$client->beta->organization->plugins->versions->create(string pluginID, list<FileParam | string> files, ?string releaseNotes, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [BetaPluginVersion](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

##### [List Plugin Versions](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions/list?version=2023-06-01)

$client->beta->organization->plugins->versions->list(string pluginID, ?int limit, ?string organizationID, ?string page, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): PageCursor<[BetaPluginVersion](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions?version=2023-06-01)>

GET/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List a Plugin's versions, newest first.

##### [Get Plugin Version](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions/retrieve?version=2023-06-01)

$client->beta->organization->plugins->versions->retrieve(string version, string pluginID, ?string organizationID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [BetaPluginVersion](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

##### [Download Plugin Version Archive](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/versions/download?version=2023-06-01)

$client->beta->organization->plugins->versions->download(string version, string pluginID, ?string organizationID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): download

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}/content

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Download one version's `.zip` archive, exactly as stored. Each download of a
Plugin from a member's personal plugin marketplace is recorded on the Compliance API
activity feed.

#### Plugins[Installation Settings](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings?version=2023-06-01)

##### [List Plugin Installation Settings](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings/list?version=2023-06-01)

$client->beta->organization->plugins->installationSettings->list(string pluginID, ?int limit, ?string organizationID, ?string page, ?[TargetType](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings/list?version=2023-06-01) targetType, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): PageCursor<[BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings?version=2023-06-01)>

GET/v1/organizations/plugins/{plugin\_id}/installation\_settings

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

##### [Set Plugin Installation Setting](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings/set?version=2023-06-01)

$client->beta->organization->plugins->installationSettings->set(string target, string pluginID, [InstallationPreference](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings/set?version=2023-06-01) installationPreference, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

##### [Remove Plugin Installation Setting](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings/remove?version=2023-06-01)

$client->beta->organization->plugins->installationSettings->remove(string target, string pluginID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): [BetaDeletedPluginInstallationSetting](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/installation_settings?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

#### Plugins[Shares](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/shares?version=2023-06-01)

##### [List Plugin Shares](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/shares/list?version=2023-06-01)

$client->beta->organization->plugins->shares->list(string pluginID, ?int limit, ?string organizationID, ?string page, ?[TargetType](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/shares/list?version=2023-06-01) targetType, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas): PageCursor<[BetaPluginShare](https://platform.claude.com/docs/en/api/php/beta/organization/plugins/shares?version=2023-06-01)>

GET/v1/organizations/plugins/{plugin\_id}/shares

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Forganization%2Fplugins+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
