

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Users

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/organizations/users).

##### Endpoints

##### [List organization users](https://platform.claude.com/docs/en/api/http/compliance/organizations/users/list?version=2023-06-01)

GET/v1/compliance/organizations/{org\_uuid}/users

List current user members of an organization.

##### Models



UserListResponse object{ id, created\_at, email, 2 more }

User member information for compliance responses.

id: string

User identifier (tagged ID)



created\_at: string

User account creation timestamp

formatdate-time

email: string

User's current email address

full\_name: string

User's current full name



organization\_role: "admin" or "billing" or "claude\_code\_user" or 8 more

User's built-in role within the organization. This is distinct from any custom RBAC roles that may also be assigned.

One of the following:

"admin"

"billing"

"claude\_code\_user"

"developer"

"managed"

"membership\_admin"

"owner"

"parent\_org\_admin"

"parent\_org\_owner"

"primary\_owner"

"user"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Forganizations%2Fusers+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
