# List Spend Limit Increase Requests

List spend limit increase requests, most recent first.

GET/v1/organizations/spend\_limit\_increase\_requests

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests/list).

List spend limit increase requests, most recent first.

Pending requests include a live `spend_summary` for the requester.
Requests whose requester is no longer a member are excluded.

##### Query parameters

"actor\_ids[]": optional array of string

Filter by requester, as `user_...` tagged IDs.



limit: optional number

default20

minimum1

maximum1000

page: optional string

Opaque cursor from a previous response's `next_page`.



"status[]": optional array of [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01)

Filter by status. Omit to return all.

One of the following:

"approved"

"denied"

"pending"

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



data: array of [BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/increase_requests?version=2023-06-01) { type: "spend\_limit\_increase\_request", id, actor, 6 more }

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

next\_page: string or null

List Spend Limit Increase Requests

cURL

```
curl https://api.anthropic.com/v1/organizations/spend_limit_increase_requests \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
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
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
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
  ],
  "next_page": "next_page"
}
```

List Spend Limit Increase Requests/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fspend_limits%2Fincrease_requests%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
