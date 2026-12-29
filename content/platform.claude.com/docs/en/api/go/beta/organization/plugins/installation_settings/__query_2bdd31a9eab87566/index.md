# Installation Settings

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings).

##### Endpoints

##### [List Plugin Installation Settings](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings/list?version=2023-06-01)

client.Beta.Organization.Plugins.InstallationSettings.List(ctx, pluginID, params) (\*PageCursor[[BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01)], error)

GET/v1/organizations/plugins/{plugin\_id}/installation\_settings

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

##### [Set Plugin Installation Setting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings/set?version=2023-06-01)

client.Beta.Organization.Plugins.InstallationSettings.Set(ctx, target, params) (\*[BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01), error)

POST/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

##### [Remove Plugin Installation Setting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings/remove?version=2023-06-01)

client.Beta.Organization.Plugins.InstallationSettings.Remove(ctx, target, params) (\*[BetaDeletedPluginInstallationSetting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01), error)

DELETE/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

##### Models



type BetaDeletedPluginInstallationSetting struct { Type: "plugin\_installation\_setting\_deleted"; PluginID; Target }

Confirmation that one target's installation setting was removed, naming
the Plugin and the target in place of an ID.



Type PluginInstallationSettingDeleted

Always `plugin_installation_setting_deleted`.

defaultplugin\_installation\_setting\_deleted

PluginID string

The Plugin's ID.



Target BetaDeletedPluginInstallationSettingTargetUnion

Whose setting was removed.

One of the following:



type BetaPluginTargetOrganization struct { Type: "organization" }



Type Organization

Every member of the organization.

defaultorganization



type BetaPluginTargetRBACGroup struct { Type: "rbac\_group"; RBACGroupID }



Type RBACGroup

An RBAC Group.

defaultrbac\_group

RBACGroupID string

The RBAC Group's ID.



type BetaPluginTargetOrganizationMember struct { Type: "organization\_member"; UserID }



Type OrganizationMember

One member of the organization.

defaultorganization\_member

UserID string

The member's User ID.



type BetaPluginInstallationSetting struct { Type: "plugin\_installation\_setting"; CreatedAt; InstallationPreference; /\* 3 more \*/ }

The installation setting an organization-owned Plugin holds for one
target. It has no ID of its own: it is addressed by the Plugin's ID and the
target.



Type PluginInstallationSetting

Always `plugin_installation_setting`.

defaultplugin\_installation\_setting



CreatedAt Time

When the target was first given a setting for this Plugin.

formatdate-time



InstallationPreference BetaPluginInstallationSettingInstallationPreference

The setting the target holds for this Plugin. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

One of the following:

const BetaPluginInstallationSettingInstallationPreferenceAutoInstall BetaPluginInstallationSettingInstallationPreference = "auto\_install"

const BetaPluginInstallationSettingInstallationPreferenceAvailable BetaPluginInstallationSettingInstallationPreference = "available"

const BetaPluginInstallationSettingInstallationPreferenceNotAvailable BetaPluginInstallationSettingInstallationPreference = "not\_available"

const BetaPluginInstallationSettingInstallationPreferenceRequired BetaPluginInstallationSettingInstallationPreference = "required"

PluginID string

The Plugin's ID.



Target BetaPluginInstallationSettingTargetUnion

Whose setting this is: `organization` (the Plugin's own organization-wide setting) or `rbac_group` (one RBAC Group's own setting); `organization_member` does not occur here.

One of the following:



type BetaPluginTargetOrganization struct { Type: "organization" }



Type Organization

Every member of the organization.

defaultorganization



type BetaPluginTargetRBACGroup struct { Type: "rbac\_group"; RBACGroupID }



Type RBACGroup

An RBAC Group.

defaultrbac\_group

RBACGroupID string

The RBAC Group's ID.



type BetaPluginTargetOrganizationMember struct { Type: "organization\_member"; UserID }



Type OrganizationMember

One member of the organization.

defaultorganization\_member

UserID string

The member's User ID.



UpdatedAt Time

When its setting last changed.

formatdate-time

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fplugins%2Finstallation_settings+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
