# Spend Limits

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits).

##### Endpoints

##### [Set Spend Limit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/set?version=2023-06-01)

POST/v1/organizations/spend\_limits

Set a spend limit.

##### [Get Spend Limit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/retrieve?version=2023-06-01)

GET/v1/organizations/spend\_limits/{spend\_limit\_id}

Retrieve a spend limit by ID.

##### [Delete Spend Limit](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/delete?version=2023-06-01)

DELETE/v1/organizations/spend\_limits/{spend\_limit\_id}

Delete a spend limit.

##### [List Spend Limits](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/list?version=2023-06-01)

GET/v1/organizations/spend\_limits

Requires `anthropic-beta: spend-limit-reads-2026-09-26`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's spend limits.

##### Models



BetaSpendLimit object{ type: "spend\_limit", id, amount, 6 more }

A configured spend limit: a cap on metered spend for one scope and period.



type: "spend\_limit"

Object type. Always `spend_limit`.

defaultspend\_limit

id: string

Unique tagged ID of the spend limit (`spl_...`).

amount: string or null

Limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD): "50000" is $500.00. `null` means no numeric cap is configured at this scope — see the effective report for whether a limit applies.



created\_at: string

RFC 3339 datetime at which the spend limit was created.

formatdate-time

currency: string

ISO 4217 code of the organization's billing currency; the unit for `amount`.

is\_enabled: boolean

Read-only. `false` when extra usage is switched off for this organization (`organization` limit); `amount` is kept and applies again when it's switched back on. Always `true` for other limits.



period: [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

Length of the window the limit resets over. `amount` caps spend within each period.

One of the following:

"daily"

"monthly"

"weekly"



scope: [BetaSpendLimitUserScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitSeatTierScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitRBACGroupScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or 4 more

What the limit applies to. A tagged union on `type`; each variant carries the identifier for its scope.

One of the following:



BetaSpendLimitUserScope object{ type: "user", user\_id }

Scope selecting a single member of the organization.



type: "user"

Scope type. Always `user` for this scope.

defaultuser

user\_id: string

Tagged ID of the member the spend limit applies to.



BetaSpendLimitSeatTierScope object{ type: "seat\_tier", seat\_tier }



type: "seat\_tier"

defaultseat\_tier

seat\_tier: string



BetaSpendLimitRBACGroupScope object{ type: "rbac\_group", rbac\_group\_id }



type: "rbac\_group"

defaultrbac\_group

rbac\_group\_id: string



BetaSpendLimitOrganizationServiceScope object{ type: "organization\_service", service }



type: "organization\_service"

defaultorganization\_service

service: string



BetaSpendLimitOrganizationScope object{ type: "organization" }



type: "organization"

defaultorganization



BetaSpendLimitWorkspaceScope object{ type: "workspace", workspace\_id }

Scope selecting one workspace of a Claude Console organization.



type: "workspace"

Scope type. Always `workspace` for this scope.

defaultworkspace

workspace\_id: string

Tagged ID of the workspace the spend limit applies to.



BetaSpendLimitUsageTierScope object{ type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



type: "usage\_tier"

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier



updated\_at: string

RFC 3339 datetime at which the spend limit was last modified.

formatdate-time



BetaSpendLimitOrganizationScope object{ type: "organization" }



type: "organization"

defaultorganization



BetaSpendLimitOrganizationServiceScope object{ type: "organization\_service", service }



type: "organization\_service"

defaultorganization\_service

service: string



BetaSpendLimitPeriod = "daily" or "monthly" or "weekly"

One of the following:

"daily"

"monthly"

"weekly"



BetaSpendLimitRBACGroupScope object{ type: "rbac\_group", rbac\_group\_id }



type: "rbac\_group"

defaultrbac\_group

rbac\_group\_id: string



BetaSpendLimitScopedAPIKeyActor object{ type: "scoped\_api\_key\_actor", scoped\_api\_key\_id }

A scoped Admin API key acting on behalf of the organization.



type: "scoped\_api\_key\_actor"

defaultscoped\_api\_key\_actor

scoped\_api\_key\_id: string



BetaSpendLimitSeatTierScope object{ type: "seat\_tier", seat\_tier }



type: "seat\_tier"

defaultseat\_tier

seat\_tier: string



BetaSpendLimitUsageTierScope object{ type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



type: "usage\_tier"

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier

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

BetaSpendLimitUserScope object{ type: "user", user\_id }

Scope selecting a single member of the organization.



type: "user"

Scope type. Always `user` for this scope.

defaultuser

user\_id: string

Tagged ID of the member the spend limit applies to.



BetaSpendLimitWorkspaceScope object{ type: "workspace", workspace\_id }

Scope selecting one workspace of a Claude Console organization.



type: "workspace"

Scope type. Always `workspace` for this scope.

defaultworkspace

workspace\_id: string

Tagged ID of the workspace the spend limit applies to.



BetaSpendSummary object{ actor, amount, currency, 5 more }

Per-member effective-limit report row (`GET /spend_limits/effective`).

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

amount: string or null

Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

currency: string

ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.



period: [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01)

Period this row's effective limit and spend are reported for.

One of the following:

"daily"

"monthly"

"weekly"

period\_to\_date\_spend: string

The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.



scope: [BetaSpendLimitUserScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitSeatTierScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitRBACGroupScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or 4 more

One of the following:



BetaSpendLimitUserScope object{ type: "user", user\_id }

Scope selecting a single member of the organization.



type: "user"

Scope type. Always `user` for this scope.

defaultuser

user\_id: string

Tagged ID of the member the spend limit applies to.



BetaSpendLimitSeatTierScope object{ type: "seat\_tier", seat\_tier }



type: "seat\_tier"

defaultseat\_tier

seat\_tier: string



BetaSpendLimitRBACGroupScope object{ type: "rbac\_group", rbac\_group\_id }



type: "rbac\_group"

defaultrbac\_group

rbac\_group\_id: string



BetaSpendLimitOrganizationServiceScope object{ type: "organization\_service", service }



type: "organization\_service"

defaultorganization\_service

service: string



BetaSpendLimitOrganizationScope object{ type: "organization" }



type: "organization"

defaultorganization



BetaSpendLimitWorkspaceScope object{ type: "workspace", workspace\_id }

Scope selecting one workspace of a Claude Console organization.



type: "workspace"

Scope type. Always `workspace` for this scope.

defaultworkspace

workspace\_id: string

Tagged ID of the workspace the spend limit applies to.



BetaSpendLimitUsageTierScope object{ type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



type: "usage\_tier"

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier



source: [BetaSpendLimitUserScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitSeatTierScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or [BetaSpendLimitRBACGroupScope](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or 4 more

One of the following:



BetaSpendLimitUserScope object{ type: "user", user\_id }

Scope selecting a single member of the organization.



type: "user"

Scope type. Always `user` for this scope.

defaultuser

user\_id: string

Tagged ID of the member the spend limit applies to.



BetaSpendLimitSeatTierScope object{ type: "seat\_tier", seat\_tier }



type: "seat\_tier"

defaultseat\_tier

seat\_tier: string



BetaSpendLimitRBACGroupScope object{ type: "rbac\_group", rbac\_group\_id }



type: "rbac\_group"

defaultrbac\_group

rbac\_group\_id: string



BetaSpendLimitOrganizationServiceScope object{ type: "organization\_service", service }



type: "organization\_service"

defaultorganization\_service

service: string



BetaSpendLimitOrganizationScope object{ type: "organization" }



type: "organization"

defaultorganization



BetaSpendLimitWorkspaceScope object{ type: "workspace", workspace\_id }

Scope selecting one workspace of a Claude Console organization.



type: "workspace"

Scope type. Always `workspace` for this scope.

defaultworkspace

workspace\_id: string

Tagged ID of the workspace the spend limit applies to.



BetaSpendLimitUsageTierScope object{ type: "usage\_tier" }

Scope of the monthly spend cap Anthropic sets for a Claude Console
organization from its usage tier, or a higher cap Anthropic granted the
organization. Read-only; its `created_at` and `updated_at` are the
organization's creation time, so `amount` can change while `updated_at` stays
the same.



type: "usage\_tier"

Scope type. Always `usage_tier` for this scope.

defaultusage\_tier

spend\_limit\_id: string



SpendLimitDeleteResponse object{ type: "spend\_limit\_deleted", id }



type: "spend\_limit\_deleted"

defaultspend\_limit\_deleted

id: string

#### Spend Limits[Effective](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/effective?version=2023-06-01)

##### [List Effective Spend Limits](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/effective/list?version=2023-06-01)

GET/v1/organizations/spend\_limits/effective

List each member's effective spend limit and period-to-date spend.

#### Spend Limits[Increase Requests](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01)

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fspend_limits+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
