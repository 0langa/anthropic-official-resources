# RBAC Roles

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles).

##### Endpoints

##### [List RBAC Roles](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/list?version=2023-06-01)

client.Beta.Organization.RBACRoles.List(ctx, query) (\*PageCursor[[BetaRBACRole](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles?version=2023-06-01)], error)

GET/v1/organizations/rbac\_roles

List RBAC Roles in the organization.

##### [Get RBAC Role](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/retrieve?version=2023-06-01)

client.Beta.Organization.RBACRoles.Get(ctx, rbacRoleID) (\*[BetaRBACRole](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles?version=2023-06-01), error)

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}

Retrieve an RBAC Role by ID.

##### Models



type BetaRBACRole struct { Type: "rbac\_role"; ID; CreatedAt; /\* 3 more \*/ }



Type RBACRole

Object type.

For RBAC Roles, this is always `"rbac_role"`.

defaultrbac\_role

ID string

ID of the RBAC Role.



CreatedAt Time

RFC 3339 datetime string indicating when the RBAC Role was created.

formatdate-time

DisplayName string

Name of the RBAC Role. For a role created by Anthropic, this name can differ from the label claude.ai shows, and Anthropic may change the name. To keep a lasting reference to a role, store its `id`.



UpdatedAt Time

RFC 3339 datetime string indicating when the RBAC Role was last updated.

formatdate-time



Name string⁠Deprecated

Deprecated: use `display_name` instead. Name of the RBAC Role; always the same value as `display_name`.

Use `display_name` instead; `name` always has the same value.

#### RBAC Roles[Permissions](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/permissions?version=2023-06-01)

##### [List RBAC Role Permissions](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/permissions/list?version=2023-06-01)

client.Beta.Organization.RBACRoles.Permissions.List(ctx, rbacRoleID, query) (\*PageCursor[[BetaRBACRolePermission](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/permissions?version=2023-06-01)], error)

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}/permissions

List the permissions an RBAC Role grants.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_roles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
