

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Organizations

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/organizations).

##### Endpoints

##### [List organizations](https://platform.claude.com/docs/en/api/http/compliance/organizations/list?version=2023-06-01)

GET/v1/compliance/organizations

List organizations under the parent organization.

##### Models



OrganizationListResponse object{ created\_at, name, uuid, organization\_type }

Information about an organization.

created\_at: string

Organization creation time (RFC 3339 format)

name: string

Organization name

uuid: string

Unique identifier for the organization (UUID format)



organization\_type: optional "claude\_enterprise" or "claude\_platform" or "claude\_team" or null

The kind of organization: `claude_enterprise` for a claude.ai organization on the Enterprise plan, `claude_team` for a claude.ai organization on the Team plan, or `claude_platform` for a Claude Console organization. Null for an organization of any other kind. More values can be added; treat a value you don't recognize as you would null.

One of the following:

"claude\_enterprise"

"claude\_platform"

"claude\_team"

#### Organizations[Users](https://platform.claude.com/docs/en/api/http/compliance/organizations/users?version=2023-06-01)

##### [List organization users](https://platform.claude.com/docs/en/api/http/compliance/organizations/users/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/users

List current user members of an organization.

#### Organizations[User Preferences](https://platform.claude.com/docs/en/api/http/compliance/organizations/user_preferences?version=2023-06-01)

##### [List organization members' personal preferences](https://platform.claude.com/docs/en/api/http/compliance/organizations/user_preferences/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/user\_preferences

This endpoint is in beta.

#### Organizations[Roles](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles?version=2023-06-01)

##### [List Compliance Roles](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/roles

##### [Get Compliance Role](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/retrieve?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/roles/{role\_id}

#### OrganizationsRoles[Permissions](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/permissions?version=2023-06-01)

##### [List Compliance Role Permissions](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/permissions/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/roles/{role\_id}/permissions

#### Organizations[Settings](https://platform.claude.com/docs/en/api/http/compliance/organizations/settings?version=2023-06-01)

##### [Get effective organization settings](https://platform.claude.com/docs/en/api/http/compliance/organizations/settings/retrieve?version=2023-06-01)

GET/v1/compliance/organizations/{organization\_id}/settings

Retrieve the effective settings for an organization.

#### Organizations[Security Posture](https://platform.claude.com/docs/en/api/http/compliance/organizations/security_posture?version=2023-06-01)

##### [Get an organization's security posture](https://platform.claude.com/docs/en/api/http/compliance/organizations/security_posture/retrieve?version=2023-06-01)

GET/v1/compliance/organizations/{organization\_id}/security\_posture

Get an organization's security controls and their current results.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Forganizations+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
