# Get Spend Limit

Retrieve a spend limit by ID.

GET/v1/organizations/spend\_limits/{spend\_limit\_id}

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/spend_limits/retrieve).

Retrieve a spend limit by ID.

##### Path parameters

spend\_limit\_id: string

ID of the Spend Limit.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns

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

Get Spend Limit

cURL

```
curl https://api.anthropic.com/v1/organizations/spend_limits/$SPEND_LIMIT_ID \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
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
}
```

##### Response examples

Response 200



```
{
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
}
```

Get Spend Limit/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fspend_limits%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
