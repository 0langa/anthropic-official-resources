# RBAC Groups

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups).

##### Endpoints

##### [Create RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/create?version=2023-06-01)

POST/v1/organizations/rbac\_groups

Create an RBAC Group in the Claude Enterprise tenant. Groups created via the API have source type `"direct"`.

##### [List RBAC Groups](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/list?version=2023-06-01)

GET/v1/organizations/rbac\_groups

List RBAC Groups in the Claude Enterprise tenant.

##### [Get RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/retrieve?version=2023-06-01)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}

Retrieve an RBAC Group by ID.

##### [Update RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/update?version=2023-06-01)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}

Update an RBAC Group's name. Groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Delete RBAC Group](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/delete?version=2023-06-01)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while an organization in the tenant uses SCIM provisioning.

##### Models



BetaRBACGroup object{ type: "rbac\_group", id, created\_at, 5 more }



type: "rbac\_group"

Object type.

For RBAC Groups, this is always `"rbac_group"`.

defaultrbac\_group

id: string

ID of the RBAC Group.



created\_at: string

RFC 3339 timestamp of when the RBAC Group was created.

formatdate-time

name: string

Name of the RBAC Group. Not uniqueness-enforced.

role\_ids: array of string or null

RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list.



source\_type: "direct" or "scim"

How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider.

One of the following:

"direct"

"scim"



updated\_at: string

RFC 3339 timestamp of when the RBAC Group was last updated.

formatdate-time



roles: array of string or null⁠Deprecated

Deprecated: use `role_ids` instead. IDs of the RBAC Roles attached to this RBAC Group; always the same value as `role_ids`, `null` included.

Use `role_ids` instead; `roles` always has the same value.



RBACGroupDeleteResponse object{ type: "rbac\_group\_deleted", id }



type: "rbac\_group\_deleted"

Deleted object type.

For RBAC Groups, this is always `"rbac_group_deleted"`.

defaultrbac\_group\_deleted

id: string

ID of the RBAC Group.

#### RBAC Groups[Members](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members?version=2023-06-01)

##### [List RBAC Group Members](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/list?version=2023-06-01)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

List members of an RBAC Group.

##### [Add RBAC Group Member](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/add?version=2023-06-01)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Remove RBAC Group Member](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/remove?version=2023-06-01)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}/members/{user\_id}

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frbac_groups+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
