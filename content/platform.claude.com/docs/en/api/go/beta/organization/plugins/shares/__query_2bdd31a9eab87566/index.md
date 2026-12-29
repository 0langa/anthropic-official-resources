# Shares

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/shares).

##### Endpoints

##### [List Plugin Shares](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/shares/list?version=2023-06-01)

client.Beta.Organization.Plugins.Shares.List(ctx, pluginID, params) (\*PageCursor[[BetaPluginShare](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/shares?version=2023-06-01)], error)

GET/v1/organizations/plugins/{plugin\_id}/shares

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

##### Models



type BetaPluginShare struct { Type: "plugin\_share"; GrantedAt; PluginID; Target }

One share the owner of a member-owned Plugin has given. Shares are
read-only in this API and have no ID of their own; who gave a share is
recorded on the Compliance API activity feed, not here.



Type PluginShare

Always `plugin_share`.

defaultplugin\_share



GrantedAt Time

When the share was given; a share whose role is later changed in claude.ai is re-granted and carries the time of that change.

formatdate-time

PluginID string

The Plugin's ID.



Target BetaPluginShareTargetUnion

Who the Plugin is shared with: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member).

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fplugins%2Fshares+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
