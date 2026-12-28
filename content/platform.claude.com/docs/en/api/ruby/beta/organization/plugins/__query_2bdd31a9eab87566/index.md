# Plugins

API versionAPI version: 2023-06-01

LanguageLanguage: Ruby



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins).

##### Endpoints

##### [Create Plugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/create?version=2023-06-01)

beta.organization.plugins.create(\*\*kwargs) -> [BetaPlugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01)

POST/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization-owned Plugin and its first version by uploading the
version's files.

##### [Get Plugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/retrieve?version=2023-06-01)

beta.organization.plugins.retrieve(plugin\_id, \*\*kwargs) -> [BetaPlugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a Plugin by ID.

##### [Update Plugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/update?version=2023-06-01)

beta.organization.plugins.update(plugin\_id, \*\*kwargs) -> [BetaPlugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads are stored but no longer change what is served, and pinning cannot currently
be undone, here or in claude.ai.

##### [List Plugins](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/list?version=2023-06-01)

beta.organization.plugins.list(\*\*kwargs) -> PageCursor<[BetaPlugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01)>

GET/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the Plugins created under the organization, newest first: those in the
organization's own plugin marketplaces and those in members' personal plugin
marketplaces.

##### [Delete Plugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/delete?version=2023-06-01)

beta.organization.plugins.delete(plugin\_id, \*\*kwargs) -> [BetaDeletedPlugin](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Permanently delete a Plugin and every version it holds, exactly as when an
administrator deletes it in claude.ai. The Plugin may belong to the organization or
to a member, including a member who has since left the organization.

##### Models



class BetaDeletedPlugin { type: :plugin\_deleted, id }

type: :plugin\_deleted

Always `plugin_deleted`.

id: String

The deleted Plugin's ID.



class BetaPlugin { type: :plugin, id, components, 16 more }

type: :plugin

Always `plugin`.

id: String

The Plugin's ID.



components: Array[[BetaPluginComponent](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01) { type, description, name }] | nil

What the served version contains; null when not enumerated.



type: :agent | :cli | :command | 3 more

The kind of component.

One of the following:

:agent

:cli

:command

:hook

:mcp\_server

:skill

description: String | nil

What the component declares about itself; always null for MCP servers, hooks, and CLIs.

name: String

The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.



content\_scan: [BetaPluginContentScan](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01) { assessment, reason, status } | nil

The served version's content scan; null when it has not been scanned.



assessment: :fail | :pass | :unknown | :warn | nil

The scan's verdict; set only when `status` is `completed`.

One of the following:

:fail

:pass

:unknown

:warn

reason: String | nil

The primary mechanism behind a `warn` or `fail`, such as `credential-exposure` or `guardrail-tampering`; a mechanism this API does not yet name reads as `other`. Null on a `pass`, whenever `assessment` is null, and when no mechanism is reported for the verdict.



status: :completed | :errored | :processing

`processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run or its outcome cannot be read.

One of the following:

:completed

:errored

:processing



created\_at: Time

RFC 3339.

formatdate-time



created\_by: [BetaPluginUserActor](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01) | [BetaPluginAPIActor](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01) | nil

Who created the Plugin; null when no creator is recorded.

One of the following:



class BetaPluginUserActor { type: :user\_actor, email\_address, user\_id }

type: :user\_actor

A member of the organization.

email\_address: String | nil

The member's email address; may be null, for example when they are no longer a member of the organization.

user\_id: String

The member's User ID.



class BetaPluginAPIActor { type: :api\_actor, api\_key\_id }

type: :api\_actor

An Admin API key, in the same form the Compliance API activity feed uses for it.

api\_key\_id: String

The key's ID.

description: String | nil

The served version's description.

display\_name: String | nil

The served version's display name.

latest\_version\_id: String

The newest version.

manifest\_version: String | nil

The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when).

marketplace\_id: String

The ID of the plugin marketplace the Plugin lives in.

name: String

Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same.



organization\_installation\_preference: :auto\_install | :available | :not\_available | :required | nil

Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

One of the following:

:auto\_install

:available

:not\_available

:required

organization\_installation\_preference\_inherited: bool | nil

Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin.



owner: [BetaPluginOwnerOrganization](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01) | [BetaPluginOwnerUser](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins?version=2023-06-01)

Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in.

One of the following:



class BetaPluginOwnerOrganization { type: :organization }

type: :organization

The Plugin lives in a plugin marketplace the organization owns.



class BetaPluginOwnerUser { type: :user, user\_id }

type: :user

The Plugin lives in one member's personal plugin marketplace.

user\_id: String

The member's User ID.



reach: :contained | :privileged | :remote | nil

How far the served version reaches, or `null` if it is not classified.

`remote` means it declares an MCP server or a CLI. `privileged` means it declares no MCP server or CLI, but declares a hook, monitor, language server, or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). Otherwise it is `contained`.

If the frontmatter of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if it declares an MCP server or a CLI), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, or `contained` where the same files stored today would be `privileged` or `null`.

One of the following:

:contained

:privileged

:remote

served\_version\_id: String

The version claude.ai serves to members.

served\_version\_pinned: bool

False while the served version follows each new version; true once it has been pinned to one.



updated\_at: Time

RFC 3339. Moves on a new version and on a served-version change; a change to the Plugin's installation settings or shares does not move it.

formatdate-time



class BetaPluginAPIActor { type: :api\_actor, api\_key\_id }

type: :api\_actor

An Admin API key, in the same form the Compliance API activity feed uses for it.

api\_key\_id: String

The key's ID.



class BetaPluginComponent { type, description, name }



type: :agent | :cli | :command | 3 more

The kind of component.

One of the following:

:agent

:cli

:command

:hook

:mcp\_server

:skill

description: String | nil

What the component declares about itself; always null for MCP servers, hooks, and CLIs.

name: String

The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.



class BetaPluginContentScan { assessment, reason, status }



assessment: :fail | :pass | :unknown | :warn | nil

The scan's verdict; set only when `status` is `completed`.

One of the following:

:fail

:pass

:unknown

:warn

reason: String | nil

The primary mechanism behind a `warn` or `fail`, such as `credential-exposure` or `guardrail-tampering`; a mechanism this API does not yet name reads as `other`. Null on a `pass`, whenever `assessment` is null, and when no mechanism is reported for the verdict.



status: :completed | :errored | :processing

`processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run or its outcome cannot be read.

One of the following:

:completed

:errored

:processing



class BetaPluginOwnerOrganization { type: :organization }

type: :organization

The Plugin lives in a plugin marketplace the organization owns.



class BetaPluginOwnerUser { type: :user, user\_id }

type: :user

The Plugin lives in one member's personal plugin marketplace.

user\_id: String

The member's User ID.



class BetaPluginTargetOrganization { type: :organization }

type: :organization

Every member of the organization.



class BetaPluginTargetOrganizationMember { type: :organization\_member, user\_id }

type: :organization\_member

One member of the organization.

user\_id: String

The member's User ID.



class BetaPluginTargetRBACGroup { type: :rbac\_group, rbac\_group\_id }

type: :rbac\_group

An RBAC Group.

rbac\_group\_id: String

The RBAC Group's ID.



class BetaPluginUserActor { type: :user\_actor, email\_address, user\_id }

type: :user\_actor

A member of the organization.

email\_address: String | nil

The member's email address; may be null, for example when they are no longer a member of the organization.

user\_id: String

The member's User ID.

#### Plugins[Versions](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions?version=2023-06-01)

##### [Create Plugin Version](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions/create?version=2023-06-01)

beta.organization.plugins.versions.create(plugin\_id, \*\*kwargs) -> [BetaPluginVersion](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

##### [List Plugin Versions](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions/list?version=2023-06-01)

beta.organization.plugins.versions.list(plugin\_id, \*\*kwargs) -> PageCursor<[BetaPluginVersion](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions?version=2023-06-01)>

GET/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List a Plugin's versions, newest first.

##### [Get Plugin Version](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions/retrieve?version=2023-06-01)

beta.organization.plugins.versions.retrieve(version, \*\*kwargs) -> [BetaPluginVersion](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

##### [Download Plugin Version Archive](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/versions/download?version=2023-06-01)

beta.organization.plugins.versions.download(version, \*\*kwargs) -> StringIO

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}/content

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Download one version's `.zip` archive, exactly as stored. Each download of a
Plugin from a member's personal plugin marketplace is recorded on the Compliance API
activity feed.

#### Plugins[Installation Settings](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings?version=2023-06-01)

##### [List Plugin Installation Settings](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings/list?version=2023-06-01)

beta.organization.plugins.installation\_settings.list(plugin\_id, \*\*kwargs) -> PageCursor<[BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings?version=2023-06-01)>

GET/v1/organizations/plugins/{plugin\_id}/installation\_settings

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

##### [Set Plugin Installation Setting](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings/set?version=2023-06-01)

beta.organization.plugins.installation\_settings.set(target, \*\*kwargs) -> [BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

##### [Remove Plugin Installation Setting](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings/remove?version=2023-06-01)

beta.organization.plugins.installation\_settings.remove(target, \*\*kwargs) -> [BetaDeletedPluginInstallationSetting](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/installation_settings?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

#### Plugins[Shares](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/shares?version=2023-06-01)

##### [List Plugin Shares](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/shares/list?version=2023-06-01)

beta.organization.plugins.shares.list(plugin\_id, \*\*kwargs) -> PageCursor<[BetaPluginShare](https://platform.claude.com/docs/en/api/ruby/beta/organization/plugins/shares?version=2023-06-01)>

GET/v1/organizations/plugins/{plugin\_id}/shares

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fruby%2Fbeta%2Forganization%2Fplugins+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
