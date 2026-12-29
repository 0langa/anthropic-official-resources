# Get Spend Limit

Retrieve a spend limit by ID.

client.Beta.Organization.SpendLimits.Get(ctx, spendLimitID) (\*[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

GET/v1/organizations/spend\_limits/{spend\_limit\_id}

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/retrieve).

Retrieve a spend limit by ID.

##### Parameters

spendLimitID string⁠Path parameter

ID of the Spend Limit.

##### Returns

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

Get Spend Limit

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	betaSpendLimit, err := client.Beta.Organization.SpendLimits.Get(context.TODO(), "spend_limit_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaSpendLimit.ID)
}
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fspend_limits%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
