# List Effective Spend Limits

List each member's effective spend limit and period-to-date spend.

client.Beta.Organization.SpendLimits.Effective.List(ctx, query) (\*PageCursor[[BetaSpendSummary](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)], error)

GET/v1/organizations/spend\_limits/effective

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/effective/list).

List each member's effective spend limit and period-to-date spend.

Returns one row per (member, period) the member resolves a spend limit
for, with the `source` scope the spend limit was inherited from.
Paginates by member, so a member's periods never split across pages.
Supported for Claude Enterprise organizations only, not for Claude Console
organizations.

##### Parameters



query BetaOrganizationSpendLimitEffectiveListParams



Limit param.Opt[int64] OptionalQuery parameter

Maximum number of members per page. A member's period rows never split across pages, so a page may carry more rows than this. Defaults to `20`.

minimum1

maximum1000

Page param.Opt[string] OptionalQuery parameter

Opaque cursor from a previous response's `next_page` field.



Period []string OptionalQuery parameter

Restrict the report to these limit periods. Omit to return one row per period each member resolves a spend limit for.

maxItems3

"daily"

"monthly"

"weekly"



UserIDs []string OptionalQuery parameter

Restrict the report to these members, by tagged user ID (`user_...`). At most 100 entries.

maxItems100

##### Returns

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

List Effective Spend Limits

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
	page, err := client.Beta.Organization.SpendLimits.Effective.List(context.TODO(), anthropic.BetaOrganizationSpendLimitEffectiveListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

Response 200



```
{
  "data": [
    {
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
    }
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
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
    }
  ],
  "next_page": "next_page"
}
```

List Effective Spend Limits/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fspend_limits%2Feffective%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
