

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Roles

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles).

##### Endpoints

##### [List Compliance Roles](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/roles

##### [Get Compliance Role](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/retrieve?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/roles/{role\_id}

##### Models



RoleRetrieveResponse object{ id, created\_at, description, 2 more }

Role information for compliance responses.

id: string

Role identifier (tagged ID)



created\_at: string or null

Role creation timestamp (RFC 3339)

formatdate-time

description: string

Role description

name: string

Role name



updated\_at: string or null

Role last-updated timestamp (RFC 3339)

formatdate-time



RoleListResponse object{ id, created\_at, description, 2 more }

Role information for compliance responses.

id: string

Role identifier (tagged ID)



created\_at: string or null

Role creation timestamp (RFC 3339)

formatdate-time

description: string

Role description

name: string

Role name



updated\_at: string or null

Role last-updated timestamp (RFC 3339)

formatdate-time

#### Roles[Permissions](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/permissions?version=2023-06-01)

##### [List Compliance Role Permissions](https://platform.claude.com/docs/en/api/http/compliance/organizations/roles/permissions/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/roles/{role\_id}/permissions

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Forganizations%2Froles+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
