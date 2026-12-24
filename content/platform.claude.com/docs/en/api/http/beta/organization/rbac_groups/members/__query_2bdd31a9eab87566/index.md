# Members

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members).

##### Endpoints

##### [List RBAC Group Members](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/list?version=2023-06-01)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

List members of an RBAC Group.

##### [Add RBAC Group Member](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/add?version=2023-06-01)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Remove RBAC Group Member](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/remove?version=2023-06-01)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}/members/{user\_id}

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### Models



BetaRBACGroupMember object{ type: "rbac\_group\_member", created\_at, email, 3 more }



type: "rbac\_group\_member"

Object type.

For RBAC Group Members, this is always `"rbac_group_member"`.

defaultrbac\_group\_member



created\_at: string

RFC 3339 timestamp of when the User was added to the RBAC Group.

formatdate-time

email: string

Email of the User.

rbac\_group\_id: string

ID of the RBAC Group.

user\_id: string

ID of the User.



group\_id: string⁠Deprecated

Deprecated: use `rbac_group_id` instead. ID of the RBAC Group; always the same value as `rbac_group_id`.

Use `rbac_group_id` instead; `group_id` always has the same value.



MemberRemoveResponse object{ type: "rbac\_group\_member\_deleted", group\_id, rbac\_group\_id, user\_id }



type: "rbac\_group\_member\_deleted"

Deleted object type. For RBAC Group Members, this is always `"rbac_group_member_deleted"`.

defaultrbac\_group\_member\_deleted

rbac\_group\_id: string

ID of the RBAC Group.

user\_id: string

ID of the User.



group\_id: string⁠Deprecated

Deprecated: use `rbac_group_id` instead. ID of the RBAC Group; always the same value as `rbac_group_id`.

Use `rbac_group_id` instead; `group_id` always has the same value.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frbac_groups%2Fmembers+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
