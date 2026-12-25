# Increase Requests

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests).

##### Endpoints

##### [List Spend Limit Increase Requests](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/list?version=2023-06-01)

GET/v1/organizations/spend\_limit\_increase\_requests

List spend limit increase requests, most recent first.

##### [Get Spend Limit Increase Request](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/retrieve?version=2023-06-01)

GET/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}

Retrieve a spend limit increase request.

##### [Approve Spend Limit Increase Request](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/approve?version=2023-06-01)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/approve

Approve a pending spend limit increase request.

##### [Deny Spend Limit Increase Request](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/deny?version=2023-06-01)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/deny

Deny a pending spend limit increase request.

##### Models



BetaSpendLimitIncreaseRequest object{ type: "spend\_limit\_increase\_request", id, actor, 6 more }



type: "spend\_limit\_increase\_request"

defaultspend\_limit\_increase\_request

id: string



actor: [BetaSpendLimitUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitScopedAPIKeyActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

One of the following:



BetaSpendLimitUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

A user within the organization. `name` and `email_address` are
null when the underlying account is unavailable or has been deleted;
`deleted` is true only for deleted accounts.



type: "user\_actor"

Actor type. Always `user_actor`.

defaultuser\_actor



deleted: boolean

True only when the underlying account has been deleted.

defaultfalse

email\_address: string or null

The user's email address. Null when the account is unavailable or has been deleted.

name: string or null

The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

user\_id: string

Tagged ID of the user.



BetaSpendLimitScopedAPIKeyActor object{ type: "scoped\_api\_key\_actor", scoped\_api\_key\_id }

A scoped Admin API key acting on behalf of the organization.



type: "scoped\_api\_key\_actor"

defaultscoped\_api\_key\_actor

scoped\_api\_key\_id: string



created\_at: string

formatdate-time



period: [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

One of the following:

"daily"

"monthly"

"weekly"



resolved\_at: string or null

formatdate-time



resolved\_by: [BetaSpendLimitUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitScopedAPIKeyActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or null

One of the following:



BetaSpendLimitUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

A user within the organization. `name` and `email_address` are
null when the underlying account is unavailable or has been deleted;
`deleted` is true only for deleted accounts.



type: "user\_actor"

Actor type. Always `user_actor`.

defaultuser\_actor



deleted: boolean

True only when the underlying account has been deleted.

defaultfalse

email\_address: string or null

The user's email address. Null when the account is unavailable or has been deleted.

name: string or null

The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

user\_id: string

Tagged ID of the user.



BetaSpendLimitScopedAPIKeyActor object{ type: "scoped\_api\_key\_actor", scoped\_api\_key\_id }

A scoped Admin API key acting on behalf of the organization.



type: "scoped\_api\_key\_actor"

defaultscoped\_api\_key\_actor

scoped\_api\_key\_id: string



spend\_summary: [BetaSpendSummary](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) { actor, amount, currency, 5 more } or null

Per-member effective-limit report row (`GET /spend_limits/effective`).



status: [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01)

One of the following:

"approved"

"denied"

"pending"



BetaSpendLimitIncreaseRequestStatus = "approved" or "denied" or "pending"

One of the following:

"approved"

"denied"

"pending"



IncreaseRequestApproveResponse object{ type: "spend\_limit\_increase\_request", id, actor, 7 more }



type: "spend\_limit\_increase\_request"

defaultspend\_limit\_increase\_request

id: string



actor: [BetaSpendLimitUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitScopedAPIKeyActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

One of the following:



BetaSpendLimitUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

A user within the organization. `name` and `email_address` are
null when the underlying account is unavailable or has been deleted;
`deleted` is true only for deleted accounts.



type: "user\_actor"

Actor type. Always `user_actor`.

defaultuser\_actor



deleted: boolean

True only when the underlying account has been deleted.

defaultfalse

email\_address: string or null

The user's email address. Null when the account is unavailable or has been deleted.

name: string or null

The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

user\_id: string

Tagged ID of the user.



BetaSpendLimitScopedAPIKeyActor object{ type: "scoped\_api\_key\_actor", scoped\_api\_key\_id }

A scoped Admin API key acting on behalf of the organization.



type: "scoped\_api\_key\_actor"

defaultscoped\_api\_key\_actor

scoped\_api\_key\_id: string



created\_at: string

formatdate-time



period: [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

One of the following:

"daily"

"monthly"

"weekly"



resolved\_at: string or null

formatdate-time



resolved\_by: [BetaSpendLimitUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitScopedAPIKeyActor](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or null

One of the following:



BetaSpendLimitUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

A user within the organization. `name` and `email_address` are
null when the underlying account is unavailable or has been deleted;
`deleted` is true only for deleted accounts.



type: "user\_actor"

Actor type. Always `user_actor`.

defaultuser\_actor



deleted: boolean

True only when the underlying account has been deleted.

defaultfalse

email\_address: string or null

The user's email address. Null when the account is unavailable or has been deleted.

name: string or null

The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

user\_id: string

Tagged ID of the user.



BetaSpendLimitScopedAPIKeyActor object{ type: "scoped\_api\_key\_actor", scoped\_api\_key\_id }

A scoped Admin API key acting on behalf of the organization.



type: "scoped\_api\_key\_actor"

defaultscoped\_api\_key\_actor

scoped\_api\_key\_id: string



spend\_limit: [BetaSpendLimit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) { type: "spend\_limit", id, amount, 6 more }

A configured spend limit: a cap on metered spend for one scope and period.



spend\_summary: [BetaSpendSummary](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) { actor, amount, currency, 5 more } or null

Per-member effective-limit report row (`GET /spend_limits/effective`).



status: [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01)

One of the following:

"approved"

"denied"

"pending"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fspend_limits%2Fincrease_requests+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
