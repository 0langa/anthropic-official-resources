# Users

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/users).

##### Endpoints

##### [List Users](https://platform.claude.com/docs/en/api/http/beta/organization/users/list?version=2023-06-01)

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/http/beta/organization/users/retrieve?version=2023-06-01)

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/http/beta/organization/users/update?version=2023-06-01)

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/http/beta/organization/users/remove?version=2023-06-01)

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

##### Models



BetaOrganizationUser object{ type: "user", id, added\_at, 3 more }



type: "user"

Object type.

For Users, this is always `"user"`.

defaultuser

id: string

ID of the User.



added\_at: string

RFC 3339 datetime string indicating when the User joined the Organization.

formatdate-time

email: string

Email of the User.

name: string

Name of the User.



role: [BetaOrganizationRole](https://platform.claude.com/docs/en/api/http/beta/organization?version=2023-06-01)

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

UserRemoveResponse object{ type: "user\_deleted", id }



type: "user\_deleted"

Deleted object type.

For Users, this is always `"user_deleted"`.

defaultuser\_deleted

id: string

ID of the User.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fusers+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
