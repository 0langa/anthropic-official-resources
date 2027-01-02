# Invites

API versionAPI version: 2023-06-01

LanguageLanguage: CLI

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/invites).

##### Endpoints

##### [Create Invite](https://platform.claude.com/docs/en/api/cli/beta/organization/invites/create?version=2023-06-01)

$ ant beta:organization:invites create

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/cli/beta/organization/invites/list?version=2023-06-01)

$ ant beta:organization:invites list

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/cli/beta/organization/invites/retrieve?version=2023-06-01)

$ ant beta:organization:invites retrieve

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/cli/beta/organization/invites/delete?version=2023-06-01)

$ ant beta:organization:invites delete

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

##### Models



beta\_organization\_invite: object{ type: "invite", id, accepted\_at, 6 more }



type: "invite"

Object type.

For Invites, this is always `"invite"`.

id: string

ID of the Invite.



accepted\_at: string

RFC 3339 datetime string indicating when the Invite was accepted, or null.

formatdate-time

email: string

Email of the User being invited.



expires\_at: string

RFC 3339 datetime string indicating when the Invite expires.

formatdate-time



invited\_at: string

RFC 3339 datetime string indicating when the Invite was created.

formatdate-time

rbac\_group\_ids: array of string

RBAC group IDs recorded on the Invite (Claude Enterprise organizations), to be assigned to the User when the Invite is accepted. `[]` when none.



role: "admin" or "billing" or "claude\_code\_user" or 6 more

Organization role of the User.

One of the following:

"admin"

"billing"

"claude\_code\_user"

"developer"

"managed"

"membership\_admin"

"owner"

"primary\_owner"

"user"



status: "accepted" or "deleted" or "expired" or "pending"

Status of the Invite.

One of the following:

"accepted"

"deleted"

"expired"

"pending"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Finvites+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
