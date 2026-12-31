# Increase Requests

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests).

##### Endpoints

##### [List Spend Limit Increase Requests](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/list?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.List(ctx, query) (\*PageCursor[[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01)], error)

GET/v1/organizations/spend\_limit\_increase\_requests

List spend limit increase requests, most recent first.

##### [Get Spend Limit Increase Request](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/retrieve?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.Get(ctx, spendLimitIncreaseRequestID) (\*[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01), error)

GET/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}

Retrieve a spend limit increase request.

##### [Approve Spend Limit Increase Request](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/approve?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.Approve(ctx, spendLimitIncreaseRequestID, body) (\*[BetaOrganizationSpendLimitIncreaseRequestApproveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01), error)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/approve

Approve a pending spend limit increase request.

##### [Deny Spend Limit Increase Request](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/deny?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.Deny(ctx, spendLimitIncreaseRequestID, body) (\*[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01), error)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/deny

Deny a pending spend limit increase request.

##### Models



type BetaSpendLimitIncreaseRequest struct { Type: "spend\_limit\_increase\_request"; ID; Actor; /\* 6 more \*/ }



Type SpendLimitIncreaseRequest

defaultspend\_limit\_increase\_request

ID string



Actor BetaSpendLimitIncreaseRequestActorUnion

One of the following:



type BetaSpendLimitUserActor struct { Type: "user\_actor"; Deleted; EmailAddress; /\* 2 more \*/ }

A user within the organization. `name` and `email_address` are
null when the underlying account is unavailable or has been deleted;
`deleted` is true only for deleted accounts.



Type UserActor

Actor type. Always `user_actor`.

defaultuser\_actor



Deleted bool

True only when the underlying account has been deleted.

defaultfalse

EmailAddress string

The user's email address. Null when the account is unavailable or has been deleted.

Name string

The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

UserID string

Tagged ID of the user.



type BetaSpendLimitScopedAPIKeyActor struct { Type: "scoped\_api\_key\_actor"; ScopedAPIKeyID }

A scoped Admin API key acting on behalf of the organization.



Type ScopedAPIKeyActor

defaultscoped\_api\_key\_actor

ScopedAPIKeyID string



CreatedAt Time

formatdate-time



Period [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)

One of the following:

const BetaSpendLimitPeriodDaily [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "daily"

const BetaSpendLimitPeriodMonthly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "monthly"

const BetaSpendLimitPeriodWeekly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "weekly"



ResolvedAt Time

formatdate-time



ResolvedBy BetaSpendLimitIncreaseRequestResolvedByUnion

One of the following:



type BetaSpendLimitUserActor struct { Type: "user\_actor"; Deleted; EmailAddress; /\* 2 more \*/ }

A user within the organization. `name` and `email_address` are
null when the underlying account is unavailable or has been deleted;
`deleted` is true only for deleted accounts.



Type UserActor

Actor type. Always `user_actor`.

defaultuser\_actor



Deleted bool

True only when the underlying account has been deleted.

defaultfalse

EmailAddress string

The user's email address. Null when the account is unavailable or has been deleted.

Name string

The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

UserID string

Tagged ID of the user.



type BetaSpendLimitScopedAPIKeyActor struct { Type: "scoped\_api\_key\_actor"; ScopedAPIKeyID }

A scoped Admin API key acting on behalf of the organization.



Type ScopedAPIKeyActor

defaultscoped\_api\_key\_actor

ScopedAPIKeyID string



SpendSummary [BetaSpendSummary](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)

Per-member effective-limit report row (`GET /spend_limits/effective`).



Status [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01)

One of the following:

const BetaSpendLimitIncreaseRequestStatusApproved [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "approved"

const BetaSpendLimitIncreaseRequestStatusDenied [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "denied"

const BetaSpendLimitIncreaseRequestStatusPending [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "pending"



type BetaSpendLimitIncreaseRequestStatus string

One of the following:

const BetaSpendLimitIncreaseRequestStatusApproved [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "approved"

const BetaSpendLimitIncreaseRequestStatusDenied [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "denied"

const BetaSpendLimitIncreaseRequestStatusPending [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "pending"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fspend_limits%2Fincrease_requests+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
