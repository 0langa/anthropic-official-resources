

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Collaborators

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators).

##### Endpoints

##### [List project collaborators](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/collaborators/list?version=2023-06-01)

GET/v1/compliance/apps/projects/{project\_id}/collaborators

List the users, groups, and organization-wide grants on a project.

##### Models



CollaboratorListResponse = User or Group or Organization or OrganizationRole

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fcollaborators+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
