# RBAC Groups

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups).

##### Endpoints

##### [Create RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/create?version=2023-06-01)

client.Beta.Organization.RBACGroups.New(ctx, body) (\*[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups

Create an RBAC Group in the Claude Enterprise tenant. Groups created via the API have source type `"direct"`.

##### [List RBAC Groups](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/list?version=2023-06-01)

client.Beta.Organization.RBACGroups.List(ctx, query) (\*PageCursor[[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01)], error)

GET/v1/organizations/rbac\_groups

List RBAC Groups in the Claude Enterprise tenant.

##### [Get RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/retrieve?version=2023-06-01)

client.Beta.Organization.RBACGroups.Get(ctx, rbacGroupID) (\*[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}

Retrieve an RBAC Group by ID.

##### [Update RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/update?version=2023-06-01)

client.Beta.Organization.RBACGroups.Update(ctx, rbacGroupID, body) (\*[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}

Update an RBAC Group's name. Groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Delete RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/delete?version=2023-06-01)

client.Beta.Organization.RBACGroups.Delete(ctx, rbacGroupID) (\*[BetaOrganizationRBACGroupDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while an organization in the tenant uses SCIM provisioning.

##### Models



type BetaRBACGroup struct { Type: "rbac\_group"; ID; CreatedAt; /\* 4 more \*/ }



Type RBACGroup

Object type.

For RBAC Groups, this is always `"rbac_group"`.

defaultrbac\_group

ID string

ID of the RBAC Group.



CreatedAt Time

RFC 3339 timestamp of when the RBAC Group was created.

formatdate-time

Name string

Name of the RBAC Group. Not uniqueness-enforced.

RoleIDs []string

RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list.



SourceType BetaRBACGroupSourceType

How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider.

One of the following:

const BetaRBACGroupSourceTypeDirect BetaRBACGroupSourceType = "direct"

const BetaRBACGroupSourceTypeSCIM BetaRBACGroupSourceType = "scim"



UpdatedAt Time

RFC 3339 timestamp of when the RBAC Group was last updated.

formatdate-time

#### RBAC Groups[Members](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01)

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frbac_groups+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
