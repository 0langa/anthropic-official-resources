

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# List project collaborators

List the users, groups, and organization-wide grants on a project.

GET/v1/compliance/apps/projects/{project\_id}/collaborators

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators/list).

List the users, groups, and organization-wide grants on a project.

Each entry represents one active role assignment on the project. Principals
are returned as a discriminated union on `type` — an individual user, an
RBAC group, the whole organization, or all holders of an organization-level
role.

##### Path parameters

project\_id: string

The project ID, as the list endpoint returns it (e.g., claude\_proj\_abc123)

##### Query parameters



limit: optional number

Maximum results (default: 20, max: 100)

default20

minimum1

maximum100

page: optional string

Opaque pagination token from a previous response's `next_page` field. Pass this to retrieve the next page of results. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



data: array of User or Group or Organization or OrganizationRole

List of collaborators sorted chronologically by granted\_at, tie break by the underlying role-assignment UUID

One of the following:



User object{ type: "user", granted\_at, role, user\_id }

An individual user granted a role on a project.



type: "user"

Discriminator marking this as an individual user collaborator

defaultuser



granted\_at: string

When this collaborator was granted access (RFC 3339 format)

formatdate-time



role: "admin" or "editor" or "owner" or "viewer"

Role granted on the project

One of the following:

"admin"

"editor"

"owner"

"viewer"

user\_id: string or null

Identifier of the user granted access (tagged ID), or null if their account has since been deleted



Group object{ type: "group", granted\_at, group\_id, role }

An RBAC group granted a role on a project.



type: "group"

Discriminator marking this as a group collaborator

defaultgroup



granted\_at: string

When this collaborator was granted access (RFC 3339 format)

formatdate-time

group\_id: string

Identifier of the group granted access (tagged ID)



role: "admin" or "editor" or "owner" or "viewer"

Role granted on the project

One of the following:

"admin"

"editor"

"owner"

"viewer"



Organization object{ type: "organization", granted\_at, organization\_uuid, role }

An entire organization granted a role on a project.



type: "organization"

Discriminator marking this as an organization-wide grant

defaultorganization



granted\_at: string

When this collaborator was granted access (RFC 3339 format)

formatdate-time

organization\_uuid: string

UUID of the organization granted access



role: "admin" or "editor" or "owner" or "viewer"

Role granted on the project

One of the following:

"admin"

"editor"

"owner"

"viewer"



OrganizationRole object{ type: "organization\_role", granted\_at, organization\_role, role }

All holders of an organization-level role granted a role on a project.



type: "organization\_role"

Discriminator marking this as a grant to all organization members holding a specific org-level role

defaultorganization\_role



granted\_at: string

When this collaborator was granted access (RFC 3339 format)

formatdate-time

organization\_role: string

The organization-level role whose holders are granted access



role: "admin" or "editor" or "owner" or "viewer"

Role granted on the project

One of the following:

"admin"

"editor"

"owner"

"viewer"

has\_more: boolean

Whether more records exist beyond the current result set

next\_page: string or null

To get the next page, use the 'next\_page' from the current response as the 'page' in your next request

List project collaborators

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/projects/$PROJECT_ID/collaborators \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "granted_at": "2019-12-27T18:11:19.117Z",
      "role": "admin",
      "type": "user",
      "user_id": "user_id"
    }
  ],
  "has_more": true,
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "granted_at": "2019-12-27T18:11:19.117Z",
      "role": "admin",
      "type": "user",
      "user_id": "user_id"
    }
  ],
  "has_more": true,
  "next_page": "next_page"
}
```

List project collaborators/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fcollaborators%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
