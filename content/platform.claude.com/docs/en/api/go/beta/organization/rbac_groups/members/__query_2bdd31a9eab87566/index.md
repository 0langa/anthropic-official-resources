# Members

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members).

##### Endpoints

##### [List RBAC Group Members](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/list?version=2023-06-01)

client.Beta.Organization.RBACGroups.Members.List(ctx, rbacGroupID, query) (\*PageCursor[[BetaRBACGroupMember](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01)], error)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

List members of an RBAC Group.

##### [Add RBAC Group Member](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/add?version=2023-06-01)

client.Beta.Organization.RBACGroups.Members.Add(ctx, rbacGroupID, body) (\*[BetaRBACGroupMember](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Remove RBAC Group Member](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/remove?version=2023-06-01)

client.Beta.Organization.RBACGroups.Members.Remove(ctx, userID, body) (\*[BetaOrganizationRBACGroupMemberRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01), error)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}/members/{user\_id}

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### Models



type BetaRBACGroupMember struct { Type: "rbac\_group\_member"; CreatedAt; Email; /\* 2 more \*/ }



Type RBACGroupMember

Object type.

For RBAC Group Members, this is always `"rbac_group_member"`.

defaultrbac\_group\_member



CreatedAt Time

RFC 3339 timestamp of when the User was added to the RBAC Group.

formatdate-time

Email string

Email of the User.

RBACGroupID string

ID of the RBAC Group.

UserID string

ID of the User.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_groups%2Fmembers+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
