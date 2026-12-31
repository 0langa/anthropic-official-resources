# Spend Limits

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits).

##### Endpoints

##### [Set Spend Limit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/set?version=2023-06-01)

client.Beta.Organization.SpendLimits.Set(ctx, params) (\*[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

POST/v1/organizations/spend\_limits

Set a spend limit.

##### [Get Spend Limit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/retrieve?version=2023-06-01)

client.Beta.Organization.SpendLimits.Get(ctx, spendLimitID) (\*[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

GET/v1/organizations/spend\_limits/{spend\_limit\_id}

Retrieve a spend limit by ID.

##### [Delete Spend Limit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/delete?version=2023-06-01)

client.Beta.Organization.SpendLimits.Delete(ctx, spendLimitID) (\*[BetaOrganizationSpendLimitDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

DELETE/v1/organizations/spend\_limits/{spend\_limit\_id}

Delete a spend limit.

##### [List Spend Limits](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/list?version=2023-06-01)

client.Beta.Organization.SpendLimits.List(ctx, params) (\*PageCursor[[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)], error)

GET/v1/organizations/spend\_limits

Requires `anthropic-beta: spend-limit-reads-2026-09-26`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's spend limits.

##### Models



type BetaSpendLimit struct { Type: "spend\_limit"; ID; Amount; /\* 6 more \*/ }

A configured spend limit: a cap on metered spend for one scope and period.



Type SpendLimit

Object type. Always `spend_limit`.

defaultspend\_limit

ID string

Unique tagged ID of the spend limit (`spl_...`).

Amount string

Limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD): "50000" is $500.00. `null` means no numeric cap is configured at this scope — see the effective report for whether a limit applies.



CreatedAt Time

RFC 3339 datetime at which the spend limit was created.

formatdate-time

Currency string

ISO 4217 code of the organization's billing currency; the unit for `amount`.

IsEnabled bool

Read-only. `false` when extra usage is switched off for this organization (`organization` limit); `amount` is kept and applies again when it's switched back on. Always `true` for other limits.



Period [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)

Length of the window the limit resets over. `amount` caps spend within each period.

One of the following:

const BetaSpendLimitPeriodDaily [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "daily"

const BetaSpendLimitPeriodMonthly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "monthly"

const BetaSpendLimitPeriodWeekly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "weekly"



Scope BetaSpendLimitScopeUnion

What the limit applies to. A tagged union on `type`; each variant carries the identifier for its scope.

One of the following:



type BetaSpendLimitUserScope struct { Type: "user"; UserID }

Scope selecting a single member of the organization.



Type User

Scope type. Always `user` for this scope.

defaultuser

UserID string

Tagged ID of the member the spend limit applies to.



type BetaSpendLimitSeatTierScope struct { Type: "seat\_tier"; SeatTier }



Type SeatTier

defaultseat\_tier

SeatTier string



type BetaSpendLimitRBACGroupScope struct { Type: "rbac\_group"; RBACGroupID }



Type RBACGroup

defaultrbac\_group

RBACGroupID string



type BetaSpendLimitOrganizationServiceScope struct { Type: "organization\_service"; Service }



Type OrganizationService

defaultorganization\_service

Service string



type BetaSpendLimitOrganizationScope struct { Type: "organization" }



Type Organization

defaultorganization



type BetaSpendLimitWorkspaceScope struct { Type: "workspace"; WorkspaceID }

Scope selecting one workspace of a Claude Console organization.



Type Workspace

Scope type. Always `workspace` for this scope.

defaultworkspace

WorkspaceID string

Tagged ID of the workspace the spend limit applies to.



type BetaSpendLimitUsageTierScope struct { Type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



Type UsageTier

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier



UpdatedAt Time

RFC 3339 datetime at which the spend limit was last modified.

formatdate-time



type BetaSpendLimitOrganizationScope struct { Type: "organization" }



Type Organization

defaultorganization



type BetaSpendLimitOrganizationServiceScope struct { Type: "organization\_service"; Service }



Type OrganizationService

defaultorganization\_service

Service string



type BetaSpendLimitPeriod string

One of the following:

const BetaSpendLimitPeriodDaily [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "daily"

const BetaSpendLimitPeriodMonthly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "monthly"

const BetaSpendLimitPeriodWeekly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "weekly"



type BetaSpendLimitRBACGroupScope struct { Type: "rbac\_group"; RBACGroupID }



Type RBACGroup

defaultrbac\_group

RBACGroupID string



type BetaSpendLimitScopedAPIKeyActor struct { Type: "scoped\_api\_key\_actor"; ScopedAPIKeyID }

A scoped Admin API key acting on behalf of the organization.



Type ScopedAPIKeyActor

defaultscoped\_api\_key\_actor

ScopedAPIKeyID string



type BetaSpendLimitSeatTierScope struct { Type: "seat\_tier"; SeatTier }



Type SeatTier

defaultseat\_tier

SeatTier string



type BetaSpendLimitUsageTierScope struct { Type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



Type UsageTier

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier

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

type BetaSpendLimitUserScope struct { Type: "user"; UserID }

Scope selecting a single member of the organization.



Type User

Scope type. Always `user` for this scope.

defaultuser

UserID string

Tagged ID of the member the spend limit applies to.



type BetaSpendLimitWorkspaceScope struct { Type: "workspace"; WorkspaceID }

Scope selecting one workspace of a Claude Console organization.



Type Workspace

Scope type. Always `workspace` for this scope.

defaultworkspace

WorkspaceID string

Tagged ID of the workspace the spend limit applies to.



type BetaSpendSummary struct { Actor; Amount; Currency; /\* 5 more \*/ }

Per-member effective-limit report row (`GET /spend_limits/effective`).



Actor BetaSpendSummaryActorUnion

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

Amount string

Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

Currency string

ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.



Period [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)

Period this row's effective limit and spend are reported for.

One of the following:

const BetaSpendLimitPeriodDaily [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "daily"

const BetaSpendLimitPeriodMonthly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "monthly"

const BetaSpendLimitPeriodWeekly [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01) = "weekly"

PeriodToDateSpend string

The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.



Scope BetaSpendSummaryScopeUnion

One of the following:



type BetaSpendLimitUserScope struct { Type: "user"; UserID }

Scope selecting a single member of the organization.



Type User

Scope type. Always `user` for this scope.

defaultuser

UserID string

Tagged ID of the member the spend limit applies to.



type BetaSpendLimitSeatTierScope struct { Type: "seat\_tier"; SeatTier }



Type SeatTier

defaultseat\_tier

SeatTier string



type BetaSpendLimitRBACGroupScope struct { Type: "rbac\_group"; RBACGroupID }



Type RBACGroup

defaultrbac\_group

RBACGroupID string



type BetaSpendLimitOrganizationServiceScope struct { Type: "organization\_service"; Service }



Type OrganizationService

defaultorganization\_service

Service string



type BetaSpendLimitOrganizationScope struct { Type: "organization" }



Type Organization

defaultorganization



type BetaSpendLimitWorkspaceScope struct { Type: "workspace"; WorkspaceID }

Scope selecting one workspace of a Claude Console organization.



Type Workspace

Scope type. Always `workspace` for this scope.

defaultworkspace

WorkspaceID string

Tagged ID of the workspace the spend limit applies to.



type BetaSpendLimitUsageTierScope struct { Type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



Type UsageTier

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier



Source BetaSpendSummarySourceUnion

One of the following:



type BetaSpendLimitUserScope struct { Type: "user"; UserID }

Scope selecting a single member of the organization.



Type User

Scope type. Always `user` for this scope.

defaultuser

UserID string

Tagged ID of the member the spend limit applies to.



type BetaSpendLimitSeatTierScope struct { Type: "seat\_tier"; SeatTier }



Type SeatTier

defaultseat\_tier

SeatTier string



type BetaSpendLimitRBACGroupScope struct { Type: "rbac\_group"; RBACGroupID }



Type RBACGroup

defaultrbac\_group

RBACGroupID string



type BetaSpendLimitOrganizationServiceScope struct { Type: "organization\_service"; Service }



Type OrganizationService

defaultorganization\_service

Service string



type BetaSpendLimitOrganizationScope struct { Type: "organization" }



Type Organization

defaultorganization



type BetaSpendLimitWorkspaceScope struct { Type: "workspace"; WorkspaceID }

Scope selecting one workspace of a Claude Console organization.



Type Workspace

Scope type. Always `workspace` for this scope.

defaultworkspace

WorkspaceID string

Tagged ID of the workspace the spend limit applies to.



type BetaSpendLimitUsageTierScope struct { Type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



Type UsageTier

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier

SpendLimitID string

#### Spend Limits[Effective](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/effective?version=2023-06-01)

##### [List Effective Spend Limits](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/effective/list?version=2023-06-01)

client.Beta.Organization.SpendLimits.Effective.List(ctx, query) (\*PageCursor[[BetaSpendSummary](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)], error)

GET/v1/organizations/spend\_limits/effective

List each member's effective spend limit and period-to-date spend.

#### Spend Limits[Increase Requests](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01)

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fspend_limits+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
