---
title: Increase Requests
url: https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests
---

# Increase Requests

## List Spend Limit Increase Requests

`client.Beta.Organization.SpendLimits.IncreaseRequests.List(ctx, query) (*PageCursor[BetaSpendLimitIncreaseRequest], error)`

**GET** `/v1/organizations/spend_limit_increase_requests`

List spend limit increase requests, most recent first.

Pending requests include a live `spend_summary` for the requester.
Requests whose requester is no longer a member are excluded.

### Parameters

- `query BetaOrganizationSpendLimitIncreaseRequestListParams`

  - `ActorIDs []string Optional` (query parameter)

    Filter by requester, as `user_...` tagged IDs.

  - `Limit param.Opt[int64] Optional` (query parameter)

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

  - `Status []BetaSpendLimitIncreaseRequestStatus Optional` (query parameter)

    Filter by status. Omit to return all.

    - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

    - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

    - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`

### Returns

- `type BetaSpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor BetaSpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period BetaSpendLimitPeriod`

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

  - `Resolution BetaSpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type BetaSpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy BetaSpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary BetaSpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor BetaSpendSummaryActorUnion`

      - `type BetaSpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type BetaSpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise BetaSpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo BetaSpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type BetaSpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type BetaSpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period BetaSpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope BetaSpendSummaryScopeUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type BetaSpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type BetaSpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type BetaSpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type BetaSpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source BetaSpendSummarySourceUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type BetaSpendLimitSeatTierScope`

      - `type BetaSpendLimitRBACGroupScope`

      - `type BetaSpendLimitOrganizationServiceScope`

      - `type BetaSpendLimitOrganizationScope`

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status BetaSpendLimitIncreaseRequestStatus`

    - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

    - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

    - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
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

#### Response (200)

```json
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
      "resolution": {
        "type": "decision"
      },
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
        "auto_raise": {
          "expires_at": "2019-12-27T18:11:19.117Z",
          "reverts_to": {
            "amount": "50000",
            "type": "amount"
          },
          "spend_limit_increase_request_id": "spend_limit_increase_request_id"
        },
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

## Get Spend Limit Increase Request

`client.Beta.Organization.SpendLimits.IncreaseRequests.Get(ctx, spendLimitIncreaseRequestID) (*BetaSpendLimitIncreaseRequest, error)`

**GET** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}`

Retrieve a spend limit increase request.

While `pending`, the response includes a live `spend_summary` for the
requester at the request's period.

### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

### Returns

- `type BetaSpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor BetaSpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period BetaSpendLimitPeriod`

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

  - `Resolution BetaSpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type BetaSpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy BetaSpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary BetaSpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor BetaSpendSummaryActorUnion`

      - `type BetaSpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type BetaSpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise BetaSpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo BetaSpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type BetaSpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type BetaSpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period BetaSpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope BetaSpendSummaryScopeUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type BetaSpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type BetaSpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type BetaSpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type BetaSpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source BetaSpendSummarySourceUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type BetaSpendLimitSeatTierScope`

      - `type BetaSpendLimitRBACGroupScope`

      - `type BetaSpendLimitOrganizationServiceScope`

      - `type BetaSpendLimitOrganizationScope`

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status BetaSpendLimitIncreaseRequestStatus`

    - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

    - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

    - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	betaSpendLimitIncreaseRequest, err := client.Beta.Organization.SpendLimits.IncreaseRequests.Get(context.TODO(), "spend_limit_increase_request_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaSpendLimitIncreaseRequest.ID)
}
```

#### Response (200)

```json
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
  "resolution": {
    "type": "decision"
  },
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
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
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

## Approve Spend Limit Increase Request

`client.Beta.Organization.SpendLimits.IncreaseRequests.Approve(ctx, spendLimitIncreaseRequestID, body) (*BetaOrganizationSpendLimitIncreaseRequestApproveResponse, error)`

**POST** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/approve`

Approve a pending spend limit increase request.

Writes a per-user spend limit at `amount` for the requester and
transitions the request to `approved`. `period` defaults to the period
the member was blocked on. Anthropic emails the requester unless
`suppress_notification` is set.

### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

- `body BetaOrganizationSpendLimitIncreaseRequestApproveParams`

  - `Amount string`

    New per-user spend limit as a non-negative integer decimal string (minor units).

  - `Period BetaSpendLimitPeriod Optional`

  - `SuppressNotification param.Opt[bool] Optional`

### Returns

- `type BetaOrganizationSpendLimitIncreaseRequestApproveResponse`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor BetaSpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period BetaSpendLimitPeriod`

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

  - `Resolution BetaSpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type BetaSpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy BetaSpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendLimit BetaSpendLimit`

    A configured spend limit: a cap on metered spend for one scope and period.

    - `Type SpendLimit`

      Object type. Always `spend_limit`.

      default: spend_limit

    - `ID string`

      Unique tagged ID of the spend limit (`spl_...`).

    - `Amount string`

      Limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD): "50000" is $500.00. `null` means no numeric cap is configured at this scope — see the effective report for whether a limit applies.

    - `AutoRaise BetaSpendLimitAutoRaise`

      Read-only. The automatic raise on this limit, or `null` if it has none. Only a Claude Enterprise member's per-user limit can have one. The raise is set when the member's spend-limit increase request is approved automatically, and Anthropic reverts the limit some time after the raise's `expires_at`. Setting the limit to a different amount before the revert, through this API or in claude.ai, ends the raise for good: this field becomes `null` and the limit is not reverted, even if a later write sets the raised amount again. Setting the same amount leaves the raise in place, and the limit still reverts. A later period's automatic approval can start a new raise on the same limit.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo BetaSpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type BetaSpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type BetaSpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `CreatedAt Time`

      RFC 3339 datetime at which the spend limit was created.

      format: date-time

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount`.

    - `IsEnabled bool`

      Read-only. `false` when extra usage is switched off for this organization (`organization` limit); `amount` is kept and applies again when it's switched back on. Always `true` for other limits.

    - `Period BetaSpendLimitPeriod`

      Length of the window the limit resets over. `amount` caps spend within each period.

    - `Scope BetaSpendLimitScopeUnion`

      What the limit applies to. A tagged union on `type`; each variant carries the identifier for its scope.

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type BetaSpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type BetaSpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type BetaSpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type BetaSpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `UpdatedAt Time`

      RFC 3339 datetime at which the spend limit was last modified.

      format: date-time

  - `SpendSummary BetaSpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor BetaSpendSummaryActorUnion`

      - `type BetaSpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type BetaSpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise BetaSpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period BetaSpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope BetaSpendSummaryScopeUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type BetaSpendLimitSeatTierScope`

      - `type BetaSpendLimitRBACGroupScope`

      - `type BetaSpendLimitOrganizationServiceScope`

      - `type BetaSpendLimitOrganizationScope`

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `Source BetaSpendSummarySourceUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type BetaSpendLimitSeatTierScope`

      - `type BetaSpendLimitRBACGroupScope`

      - `type BetaSpendLimitOrganizationServiceScope`

      - `type BetaSpendLimitOrganizationScope`

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status BetaSpendLimitIncreaseRequestStatus`

    - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

    - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

    - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	response, err := client.Beta.Organization.SpendLimits.IncreaseRequests.Approve(
		context.TODO(),
		"spend_limit_increase_request_id",
		anthropic.BetaOrganizationSpendLimitIncreaseRequestApproveParams{
			Amount: "50000",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", response.ID)
}
```

#### Response (200)

```json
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
  "resolution": {
    "type": "decision"
  },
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
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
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
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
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

## Deny Spend Limit Increase Request

`client.Beta.Organization.SpendLimits.IncreaseRequests.Deny(ctx, spendLimitIncreaseRequestID, body) (*BetaSpendLimitIncreaseRequest, error)`

**POST** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/deny`

Deny a pending spend limit increase request.

Idempotent on `denied`; denying an already-`approved` request returns
400. Anthropic emails the requester unless `suppress_notification` is set.

### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

- `body BetaOrganizationSpendLimitIncreaseRequestDenyParams`

  - `SuppressNotification param.Opt[bool] Optional`

### Returns

- `type BetaSpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor BetaSpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period BetaSpendLimitPeriod`

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

  - `Resolution BetaSpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type BetaSpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy BetaSpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary BetaSpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor BetaSpendSummaryActorUnion`

      - `type BetaSpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type BetaSpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise BetaSpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo BetaSpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type BetaSpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type BetaSpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period BetaSpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope BetaSpendSummaryScopeUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type BetaSpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type BetaSpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type BetaSpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type BetaSpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source BetaSpendSummarySourceUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type BetaSpendLimitSeatTierScope`

      - `type BetaSpendLimitRBACGroupScope`

      - `type BetaSpendLimitOrganizationServiceScope`

      - `type BetaSpendLimitOrganizationScope`

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status BetaSpendLimitIncreaseRequestStatus`

    - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

    - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

    - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	betaSpendLimitIncreaseRequest, err := client.Beta.Organization.SpendLimits.IncreaseRequests.Deny(
		context.TODO(),
		"spend_limit_increase_request_id",
		anthropic.BetaOrganizationSpendLimitIncreaseRequestDenyParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaSpendLimitIncreaseRequest.ID)
}
```

#### Response (200)

```json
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
  "resolution": {
    "type": "decision"
  },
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
    "auto_raise": {
      "expires_at": "2019-12-27T18:11:19.117Z",
      "reverts_to": {
        "amount": "50000",
        "type": "amount"
      },
      "spend_limit_increase_request_id": "spend_limit_increase_request_id"
    },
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

## Domain types

### Beta Spend Limit Increase Request

- `type BetaSpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor BetaSpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period BetaSpendLimitPeriod`

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

  - `Resolution BetaSpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type BetaSpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy BetaSpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type BetaSpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type BetaSpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary BetaSpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor BetaSpendSummaryActorUnion`

      - `type BetaSpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type BetaSpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise BetaSpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo BetaSpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type BetaSpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type BetaSpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period BetaSpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope BetaSpendSummaryScopeUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type BetaSpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type BetaSpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type BetaSpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type BetaSpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source BetaSpendSummarySourceUnion`

      - `type BetaSpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type BetaSpendLimitSeatTierScope`

      - `type BetaSpendLimitRBACGroupScope`

      - `type BetaSpendLimitOrganizationServiceScope`

      - `type BetaSpendLimitOrganizationScope`

      - `type BetaSpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type BetaSpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status BetaSpendLimitIncreaseRequestStatus`

    - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

    - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

    - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`

### Beta Spend Limit Increase Request Actor

- `type BetaSpendLimitIncreaseRequestActorUnion interface{…}`

  Who submitted the increase request.

  - `type BetaSpendLimitUserActor`

    A user within the organization. `name` and `email_address` are
    null when the underlying account is unavailable or has been deleted;
    `deleted` is true only for deleted accounts.

    - `Type UserActor`

      Actor type. Always `user_actor`.

      default: user_actor

    - `Deleted bool`

      True only when the underlying account has been deleted.

      default: false

    - `EmailAddress string`

      The user's email address. Null when the account is unavailable or has been deleted.

    - `Name string`

      The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

    - `UserID string`

      Tagged ID of the user.

  - `type BetaSpendLimitScopedAPIKeyActor`

    A scoped Admin API key acting on behalf of the organization.

    - `Type ScopedAPIKeyActor`

      default: scoped_api_key_actor

    - `ScopedAPIKeyID string`

### Beta Spend Limit Increase Request Auto Approval Resolution

- `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

  The request was approved automatically under the organization's
  auto-approval setting. The member's per-user limit for the request's
  `period` was raised by a fixed amount for the rest of that period. While
  the raise is in place, that limit's `auto_raise` field says when it
  expires.

  - `Type AutoApproval`

    Always `auto_approval` for this variant.

    default: auto_approval

  - `Amount string`

    The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

  - `Currency string`

    ISO 4217 code of the currency of `amount` and `increase_amount`.

  - `IncreaseAmount string`

    What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

### Beta Spend Limit Increase Request Decision Resolution

- `type BetaSpendLimitIncreaseRequestDecisionResolution`

  The request was resolved in some way other than automatic approval: an
  approve or deny call to this API, an admin's action in claude.ai, or an
  action by Anthropic.

  - `Type Decision`

    Always `decision` for this variant.

    default: decision

### Beta Spend Limit Increase Request Resolution

- `type BetaSpendLimitIncreaseRequestResolutionUnion interface{…}`

  How the request was resolved: `auto_approval` when it was approved automatically under the organization's auto-approval setting, and `decision` for every other resolution (an approve or deny call to this API, an admin's action in claude.ai, or an action by Anthropic).

  - `type BetaSpendLimitIncreaseRequestDecisionResolution`

    The request was resolved in some way other than automatic approval: an
    approve or deny call to this API, an admin's action in claude.ai, or an
    action by Anthropic.

    - `Type Decision`

      Always `decision` for this variant.

      default: decision

  - `type BetaSpendLimitIncreaseRequestAutoApprovalResolution`

    The request was approved automatically under the organization's
    auto-approval setting. The member's per-user limit for the request's
    `period` was raised by a fixed amount for the rest of that period. While
    the raise is in place, that limit's `auto_raise` field says when it
    expires.

    - `Type AutoApproval`

      Always `auto_approval` for this variant.

      default: auto_approval

    - `Amount string`

      The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

    - `Currency string`

      ISO 4217 code of the currency of `amount` and `increase_amount`.

    - `IncreaseAmount string`

      What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

### Beta Spend Limit Increase Request Resolved By

- `type BetaSpendLimitIncreaseRequestResolvedByUnion interface{…}`

  Who approved or denied the increase request.

  - `type BetaSpendLimitUserActor`

    A user within the organization. `name` and `email_address` are
    null when the underlying account is unavailable or has been deleted;
    `deleted` is true only for deleted accounts.

    - `Type UserActor`

      Actor type. Always `user_actor`.

      default: user_actor

    - `Deleted bool`

      True only when the underlying account has been deleted.

      default: false

    - `EmailAddress string`

      The user's email address. Null when the account is unavailable or has been deleted.

    - `Name string`

      The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

    - `UserID string`

      Tagged ID of the user.

  - `type BetaSpendLimitScopedAPIKeyActor`

    A scoped Admin API key acting on behalf of the organization.

    - `Type ScopedAPIKeyActor`

      default: scoped_api_key_actor

    - `ScopedAPIKeyID string`

### Beta Spend Limit Increase Request Status

- `type BetaSpendLimitIncreaseRequestStatus string`

  - `const BetaSpendLimitIncreaseRequestStatusApproved BetaSpendLimitIncreaseRequestStatus = "approved"`

  - `const BetaSpendLimitIncreaseRequestStatusDenied BetaSpendLimitIncreaseRequestStatus = "denied"`

  - `const BetaSpendLimitIncreaseRequestStatusPending BetaSpendLimitIncreaseRequestStatus = "pending"`
