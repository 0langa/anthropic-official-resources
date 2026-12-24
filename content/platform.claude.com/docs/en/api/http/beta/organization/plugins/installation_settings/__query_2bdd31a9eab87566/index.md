# Installation Settings

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings).

##### Endpoints

##### [List Plugin Installation Settings](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings/list?version=2023-06-01)

GET/v1/organizations/plugins/{plugin\_id}/installation\_settings

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

##### [Set Plugin Installation Setting](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings/set?version=2023-06-01)

POST/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

##### [Remove Plugin Installation Setting](https://platform.claude.com/docs/en/api/http/beta/organization/plugins/installation_settings/remove?version=2023-06-01)

DELETE/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

##### Models



BetaDeletedPluginInstallationSetting object{ type: "plugin\_installation\_setting\_deleted", plugin\_id, target }

Confirmation that one target's installation setting was removed, naming
the Plugin and the target in place of an ID.



type: "plugin\_installation\_setting\_deleted"

Always `plugin_installation_setting_deleted`.

defaultplugin\_installation\_setting\_deleted

plugin\_id: string

The Plugin's ID.



target: [BetaPluginTargetOrganization](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or [BetaPluginTargetRBACGroup](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or [BetaPluginTargetOrganizationMember](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01)

Whose setting was removed.

One of the following:



BetaPluginTargetOrganization object{ type: "organization" }



type: "organization"

Every member of the organization.

defaultorganization



BetaPluginTargetRBACGroup object{ type: "rbac\_group", rbac\_group\_id }



type: "rbac\_group"

An RBAC Group.

defaultrbac\_group

rbac\_group\_id: string

The RBAC Group's ID.



BetaPluginTargetOrganizationMember object{ type: "organization\_member", user\_id }



type: "organization\_member"

One member of the organization.

defaultorganization\_member

user\_id: string

The member's User ID.



BetaPluginInstallationSetting object{ type: "plugin\_installation\_setting", created\_at, installation\_preference, 3 more }

The installation setting an organization-owned Plugin holds for one
target. It has no ID of its own: it is addressed by the Plugin's ID and the
target.



type: "plugin\_installation\_setting"

Always `plugin_installation_setting`.

defaultplugin\_installation\_setting



created\_at: string

When the target was first given a setting for this Plugin.

formatdate-time



installation\_preference: "auto\_install" or "available" or "not\_available" or "required"

The setting the target holds for this Plugin. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

One of the following:

"auto\_install"

"available"

"not\_available"

"required"

plugin\_id: string

The Plugin's ID.



target: [BetaPluginTargetOrganization](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or [BetaPluginTargetRBACGroup](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01) or [BetaPluginTargetOrganizationMember](https://platform.claude.com/docs/en/api/http/beta/organization/plugins?version=2023-06-01)

Whose setting this is: `organization` (the Plugin's own organization-wide setting) or `rbac_group` (one RBAC Group's own setting); `organization_member` does not occur here.

One of the following:



BetaPluginTargetOrganization object{ type: "organization" }



type: "organization"

Every member of the organization.

defaultorganization



BetaPluginTargetRBACGroup object{ type: "rbac\_group", rbac\_group\_id }



type: "rbac\_group"

An RBAC Group.

defaultrbac\_group

rbac\_group\_id: string

The RBAC Group's ID.



BetaPluginTargetOrganizationMember object{ type: "organization\_member", user\_id }



type: "organization\_member"

One member of the organization.

defaultorganization\_member

user\_id: string

The member's User ID.



updated\_at: string

When its setting last changed.

formatdate-time

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fplugins%2Finstallation_settings+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
