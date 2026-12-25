# Approve Spend Limit Increase Request

Approve a pending spend limit increase request.

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/approve

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/approve).

Approve a pending spend limit increase request.

Writes a per-user spend limit at `amount` for the requester and
transitions the request to `approved`. `period` defaults to the period
the member was blocked on. Anthropic emails the requester unless
`suppress_notification` is set.

##### Path parameters

spend\_limit\_increase\_request\_id: string

ID of the spend limit increase request.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Body

amount: string

New per-user spend limit as a non-negative integer decimal string (minor units).



period: optional [BetaSpendLimitPeriod](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) or null

One of the following:

"daily"

"monthly"

"weekly"

suppress\_notification: optional boolean

##### Returns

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

spend\_summary: [BetaSpendSummary](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits?version=2023-06-01) { actor, amount, currency, 5 more } or null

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

status: [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01)

One of the following:

"approved"

"denied"

"pending"

Approve Spend Limit Increase Request

cURL

```
curl https://api.anthropic.com/v1/organizations/spend_limit_increase_requests/$SPEND_LIMIT_INCREASE_REQUEST_ID/approve \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "amount": "50000",
          "period": "monthly"
        }'
```

Response 200



```
{
  "id": "id",
  "actor": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "created_at": "2019-12-27T18:11:19.117Z",
  "period": "daily",
  "resolved_at": "2019-12-27T18:11:19.117Z",
  "resolved_by": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "spend_limit": {
    "id": "id",
    "amount": "50000",
    "created_at": "2019-12-27T18:11:19.117Z",
    "currency": "USD",
    "is_enabled": true,
    "period": "daily",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "type": "spend_limit",
    "updated_at": "2019-12-27T18:11:19.117Z"
  },
  "spend_summary": {
    "actor": {
      "deleted": true,
      "email_address": "email_address",
      "name": "name",
      "type": "user_actor",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "amount": "50000",
    "currency": "USD",
    "period": "daily",
    "period_to_date_spend": "12050.5",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "source": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "spend_limit_id": "spend_limit_id"
  },
  "status": "approved",
  "type": "spend_limit_increase_request"
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "actor": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "created_at": "2019-12-27T18:11:19.117Z",
  "period": "daily",
  "resolved_at": "2019-12-27T18:11:19.117Z",
  "resolved_by": {
    "deleted": true,
    "email_address": "email_address",
    "name": "name",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "spend_limit": {
    "id": "id",
    "amount": "50000",
    "created_at": "2019-12-27T18:11:19.117Z",
    "currency": "USD",
    "is_enabled": true,
    "period": "daily",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "type": "spend_limit",
    "updated_at": "2019-12-27T18:11:19.117Z"
  },
  "spend_summary": {
    "actor": {
      "deleted": true,
      "email_address": "email_address",
      "name": "name",
      "type": "user_actor",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "amount": "50000",
    "currency": "USD",
    "period": "daily",
    "period_to_date_spend": "12050.5",
    "scope": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "source": {
      "type": "user",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    },
    "spend_limit_id": "spend_limit_id"
  },
  "status": "approved",
  "type": "spend_limit_increase_request"
}
```

Approve Spend Limit Increase Request/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fspend_limits%2Fincrease_requests%2Fapprove+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
