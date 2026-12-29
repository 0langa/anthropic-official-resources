# List Spend Limit Increase Requests

List spend limit increase requests, most recent first.

client.Beta.Organization.SpendLimits.IncreaseRequests.List(ctx, query) (\*PageCursor[[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01)], error)

GET/v1/organizations/spend\_limit\_increase\_requests

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/list).

List spend limit increase requests, most recent first.

Pending requests include a live `spend_summary` for the requester.
Requests whose requester is no longer a member are excluded.

##### Parameters



query BetaOrganizationSpendLimitIncreaseRequestListParams

ActorIDs []string OptionalQuery parameter

Filter by requester, as `user_...` tagged IDs.



Limit param.Opt[int64] OptionalQuery parameter

minimum1

maximum1000

Page param.Opt[string] OptionalQuery parameter

Opaque cursor from a previous response's `next_page`.



Status [][BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) OptionalQuery parameter

Filter by status. Omit to return all.

const BetaSpendLimitIncreaseRequestStatusApproved [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "approved"

const BetaSpendLimitIncreaseRequestStatusDenied [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "denied"

const BetaSpendLimitIncreaseRequestStatusPending [BetaSpendLimitIncreaseRequestStatus](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01) = "pending"

##### Returns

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

List Spend Limit Increase Requests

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
	page, err := client.Beta.Organization.SpendLimits.IncreaseRequests.List(context.TODO(), anthropic.BetaOrganizationSpendLimitIncreaseRequestListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fspend_limits%2Fincrease_requests%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
