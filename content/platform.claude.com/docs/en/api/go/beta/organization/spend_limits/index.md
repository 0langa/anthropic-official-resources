---
title: Spend Limits
url: https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits
---

# Spend Limits

## Set Spend Limit

`client.Beta.Organization.SpendLimits.Set(ctx, params) (*BetaSpendLimit, error)`

**POST** `/v1/organizations/spend_limits`

Set a spend limit.

Upsert keyed on (scope, period): setting a limit that already exists
overwrites it in place. A Claude Enterprise organization sets `user`
limits. Its seat-tier, group, and organization-level defaults are configured
in claude.ai. A Claude Console organization sets `organization` and
`workspace` limits, which are monthly and always carry an amount. Setting those
limits is in an early access preview. To request access, contact your
Anthropic account team.

### Parameters

- `params BetaOrganizationSpendLimitSetParams`

  - `Amount param.Opt[string]`

    Limit amount as a non-negative integer decimal string in the minor unit of the organization's billing currency (cents for USD): "50000" is $500.00. `null` sets an explicit no-limit override for this scope and `period` only — each period resolves independently, so caps for other periods still apply.

  - `Scope BetaOrganizationSpendLimitSetParamsScopeUnion`

    What the limit applies to. Claude Enterprise organizations set `user` limits. Claude Console organizations set `organization` and `workspace` limits. Any other combination returns 400. Setting `organization` and `workspace` limits through the API is in an early access preview. To request access, contact your Anthropic account team.

    - `type BetaSpendLimitUserScope`

      Scope selecting a single member of the organization.

      - `Type User`

        Scope type. Always `user` for this scope.

        default: user

      - `UserID string`

        Tagged ID of the member the spend limit applies to.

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

  - `Period BetaSpendLimitPeriod Optional`

  - `Betas []AnthropicBeta Optional` (header parameter)

    Optional header to specify the beta version(s) you want to use.

    - `const AnthropicBetaComputerUse2024_10_22 AnthropicBeta = "computer-use-2024-10-22"`

    - `const AnthropicBetaComputerUse2025_01_24 AnthropicBeta = "computer-use-2025-01-24"`

    - `const AnthropicBetaOutput128k2025_02_19 AnthropicBeta = "output-128k-2025-02-19"`

    - `const AnthropicBetaMCPClient2025_04_04 AnthropicBeta = "mcp-client-2025-04-04"`

    - `const AnthropicBetaMCPClient2025_11_20 AnthropicBeta = "mcp-client-2025-11-20"`

    - `const AnthropicBetaDevFullThinking2025_05_14 AnthropicBeta = "dev-full-thinking-2025-05-14"`

    - `const AnthropicBetaInterleavedThinking2025_05_14 AnthropicBeta = "interleaved-thinking-2025-05-14"`

    - `const AnthropicBetaCodeExecution2025_05_22 AnthropicBeta = "code-execution-2025-05-22"`

    - `const AnthropicBetaContext1m2025_08_07 AnthropicBeta = "context-1m-2025-08-07"`

    - `const AnthropicBetaContextManagement2025_06_27 AnthropicBeta = "context-management-2025-06-27"`

    - `const AnthropicBetaModelContextWindowExceeded2025_08_26 AnthropicBeta = "model-context-window-exceeded-2025-08-26"`

    - `const AnthropicBetaFastMode2026_02_01 AnthropicBeta = "fast-mode-2026-02-01"`

    - `const AnthropicBetaOutput300k2026_03_24 AnthropicBeta = "output-300k-2026-03-24"`

    - `const AnthropicBetaUserProfiles2026_03_24 AnthropicBeta = "user-profiles-2026-03-24"`

    - `const AnthropicBetaUserProfiles2026_08_18 AnthropicBeta = "user-profiles-2026-08-18"`

    - `const AnthropicBetaUserProfiles2026_09_04 AnthropicBeta = "user-profiles-2026-09-04"`

    - `const AnthropicBetaAdvisorTool2026_03_01 AnthropicBeta = "advisor-tool-2026-03-01"`

    - `const AnthropicBetaManagedAgents2026_04_01 AnthropicBeta = "managed-agents-2026-04-01"`

    - `const AnthropicBetaDreaming2026_04_21 AnthropicBeta = "dreaming-2026-04-21"`

    - `const AnthropicBetaThinkingTokenCount2026_05_13 AnthropicBeta = "thinking-token-count-2026-05-13"`

    - `const AnthropicBetaServerSideFallback2026_06_01 AnthropicBeta = "server-side-fallback-2026-06-01"`

    - `const AnthropicBetaServerSideFallback2026_07_01 AnthropicBeta = "server-side-fallback-2026-07-01"`

    - `const AnthropicBetaFallbackCredit2026_06_01 AnthropicBeta = "fallback-credit-2026-06-01"`

    - `const AnthropicBetaFallbackCredit2026_07_01 AnthropicBeta = "fallback-credit-2026-07-01"`

    - `const AnthropicBetaAgentMemory2026_07_22 AnthropicBeta = "agent-memory-2026-07-22"`

    - `const AnthropicBetaMidConversationToolChanges2026_07_01 AnthropicBeta = "mid-conversation-tool-changes-2026-07-01"`

    - `const AnthropicBetaCompact2026_01_12 AnthropicBeta = "compact-2026-01-12"`

    - `const AnthropicBetaComputerUse2025_11_24 AnthropicBeta = "computer-use-2025-11-24"`

    - `const AnthropicBetaMCPTunnels2026_06_22 AnthropicBeta = "mcp-tunnels-2026-06-22"`

    - `const AnthropicBetaStructuredOutputs2025_11_13 AnthropicBeta = "structured-outputs-2025-11-13"`

    - `const AnthropicBetaTaskBudgets2026_03_13 AnthropicBeta = "task-budgets-2026-03-13"`

    - `const AnthropicBetaThinkingDisplayUpdates2026_08_18 AnthropicBeta = "thinking-display-updates-2026-08-18"`

    - `const AnthropicBetaMidConversationOutputConfig2026_07_01 AnthropicBeta = "mid-conversation-output-config-2026-07-01"`

    - `const AnthropicBetaThinkingBindingControls2026_08_01 AnthropicBeta = "thinking-binding-controls-2026-08-01"`

    - `const AnthropicBetaMidConversationSystemClearAt2026_08_21 AnthropicBeta = "mid-conversation-system-clear-at-2026-08-21"`

    - `const AnthropicBetaCompact2026_09_04 AnthropicBeta = "compact-2026-09-04"`

    - `const AnthropicBetaInlineTools2026_09_15 AnthropicBeta = "inline-tools-2026-09-15"`

    - `const AnthropicBetaMCPClient2026_09_15 AnthropicBeta = "mcp-client-2026-09-15"`

    - `const AnthropicBetaCEPlugins2026_09_01 AnthropicBeta = "ce-plugins-2026-09-01"`

    - `const AnthropicBetaSpendLimitReads2026_09_26 AnthropicBeta = "spend-limit-reads-2026-09-26"`

    - `const AnthropicBetaTelemetryDestinations2026_08_11 AnthropicBeta = "telemetry-destinations-2026-08-11"`

    - `const AnthropicBetaWebhooks2026_10_07 AnthropicBeta = "webhooks-2026-10-07"`

    - `const AnthropicBetaAdminUserSignOut2026_10_08 AnthropicBeta = "admin-user-sign-out-2026-10-08"`

    - `const AnthropicBetaMessageThreads2026_08_12 AnthropicBeta = "message-threads-2026-08-12"`

    - `const AnthropicBetaAnalyticsUsageCost2026_08_24 AnthropicBeta = "analytics-usage-cost-2026-08-24"`

    - `const AnthropicBetaExperimentalClaudeTag2026_10_21 AnthropicBeta = "experimental-claude-tag-2026-10-21"`

    - `const AnthropicBetaAdminIPAllowlist2026_10_22 AnthropicBeta = "admin-ip-allowlist-2026-10-22"`

    - `const AnthropicBetaCEClaudeCodeManagedSettings2026_10_06 AnthropicBeta = "ce-claude-code-managed-settings-2026-10-06"`

    - `const AnthropicBetaCEConnectors2026_09_16 AnthropicBeta = "ce-connectors-2026-09-16"`

    - `const AnthropicBetaCEProjectTags2026_10_09 AnthropicBeta = "ce-project-tags-2026-10-09"`

    - `const AnthropicBetaEfs2026_10_01 AnthropicBeta = "efs-2026-10-01"`

    - `const AnthropicBetaGoogleManagedDataControls2026_09_01 AnthropicBeta = "google-managed-data-controls-2026-09-01"`

    - `const AnthropicBetaMCPClient2026_11_21 AnthropicBeta = "mcp-client-2026-11-21"`

    - `const AnthropicBetaPlatformEFSAttestation2026_11_05 AnthropicBeta = "platform-efs-attestation-2026-11-05"`

    - `const AnthropicBetaResumption2026_10_08 AnthropicBeta = "resumption-2026-10-08"`

    - `const AnthropicBetaThinkingDisplayTitles2026_12_01 AnthropicBeta = "thinking-display-titles-2026-12-01"`

    - `const AnthropicBetaUserProfilesBilling2026_10_01 AnthropicBeta = "user-profiles-billing-2026-10-01"`

### Returns

- `type BetaSpendLimit`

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

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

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

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeBetaSpendLimitsAdminAPIWritesNotEnabled` (HTTP status 403, error code `spend_limits_admin_api_writes_not_enabled`)

  The organization cannot retrieve, set or delete spend limits with an Admin API credential.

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
	betaSpendLimit, err := client.Beta.Organization.SpendLimits.Set(context.TODO(), anthropic.BetaOrganizationSpendLimitSetParams{
		Amount: anthropic.String("50000"),
		Scope: anthropic.BetaOrganizationSpendLimitSetParamsScopeUnion{
			OfUser: &anthropic.BetaSpendLimitUserScopeParam{
				UserID: "user_01WxYzAbCdEfGhJkMnPqRsTu",
			},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaSpendLimit.ID)
}
```

#### Response (200)

```json
{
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
}
```

## Get Spend Limit

`client.Beta.Organization.SpendLimits.Get(ctx, spendLimitID) (*BetaSpendLimit, error)`

**GET** `/v1/organizations/spend_limits/{spend_limit_id}`

Retrieve a spend limit by ID.

### Parameters

- `spendLimitID string` (path parameter)

  ID of the Spend Limit.

### Returns

- `type BetaSpendLimit`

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

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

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

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeBetaSpendLimitsAdminAPIWritesNotEnabled` (HTTP status 403, error code `spend_limits_admin_api_writes_not_enabled`)

  The organization cannot retrieve, set or delete spend limits with an Admin API credential.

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
	betaSpendLimit, err := client.Beta.Organization.SpendLimits.Get(context.TODO(), "spend_limit_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaSpendLimit.ID)
}
```

#### Response (200)

```json
{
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
}
```

## Delete Spend Limit

`client.Beta.Organization.SpendLimits.Delete(ctx, spendLimitID) (*BetaOrganizationSpendLimitDeleteResponse, error)`

**DELETE** `/v1/organizations/spend_limits/{spend_limit_id}`

Delete a spend limit.

For a Claude Enterprise organization, this deletes a per-user override, and
the member falls back to any inherited spend limit at that period. Its
seat-tier, group, and organization-level rows cannot be deleted via this
endpoint. A Claude Console organization deletes its organization and
workspace limits, but not its `usage_tier` limit. Deleting organization and
workspace limits through the API is in an early access preview.

### Parameters

- `spendLimitID string` (path parameter)

  ID of the Spend Limit.

### Returns

- `type BetaOrganizationSpendLimitDeleteResponse`

  - `Type SpendLimitDeleted`

    default: spend_limit_deleted

  - `SpendLimitID string`

    ID of the deleted spend limit.

  - `ID string`

    **Deprecated**: Use `spend_limit_id` instead; `id` always has the same value.

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeBetaSpendLimitsAdminAPIWritesNotEnabled` (HTTP status 403, error code `spend_limits_admin_api_writes_not_enabled`)

  The organization cannot retrieve, set or delete spend limits with an Admin API credential.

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
	spendLimit, err := client.Beta.Organization.SpendLimits.Delete(context.TODO(), "spend_limit_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", spendLimit.ID)
}
```

#### Response (200)

```json
{
  "id": "id",
  "spend_limit_id": "spend_limit_id",
  "type": "spend_limit_deleted"
}
```

## List Spend Limits

`client.Beta.Organization.SpendLimits.List(ctx, params) (*PageCursor[BetaSpendLimit], error)`

**GET** `/v1/organizations/spend_limits`

List the organization's spend limits.

A Claude Console organization's limits, including any read-only `usage_tier`
limit, come newest first. Listing them is in an early access preview. To
request access, contact your Anthropic account team. A Claude Enterprise
organization's limits are grouped by scope type, in the order `organization`,
`seat_tier`, `rbac_group`, `organization_service`, `user`; within a type they
come in a fixed order that is not creation order.

### Parameters

- `params BetaOrganizationSpendLimitListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Maximum number of limits per page. Defaults to `20`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `ScopeType []string Optional` (query parameter)

    Return only limits with these scope types. Omit for all. A scope type that doesn't apply to the organization gets a 400 error.

    maxItems: 100

    - `"organization"`

    - `"organization_service"`

    - `"rbac_group"`

    - `"seat_tier"`

    - `"usage_tier"`

    - `"user"`

    - `"workspace"`

  - `WorkspaceID param.Opt[string] Optional` (query parameter)

    Return only the limits whose `scope.workspace_id` is this workspace (`wrkspc_...`). Claude Console organizations only; other organizations get a 400 error.

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `spend-limit-reads-2026-09-26` in this header.

    - `const AnthropicBetaComputerUse2024_10_22 AnthropicBeta = "computer-use-2024-10-22"`

    - `const AnthropicBetaComputerUse2025_01_24 AnthropicBeta = "computer-use-2025-01-24"`

    - `const AnthropicBetaOutput128k2025_02_19 AnthropicBeta = "output-128k-2025-02-19"`

    - `const AnthropicBetaMCPClient2025_04_04 AnthropicBeta = "mcp-client-2025-04-04"`

    - `const AnthropicBetaMCPClient2025_11_20 AnthropicBeta = "mcp-client-2025-11-20"`

    - `const AnthropicBetaDevFullThinking2025_05_14 AnthropicBeta = "dev-full-thinking-2025-05-14"`

    - `const AnthropicBetaInterleavedThinking2025_05_14 AnthropicBeta = "interleaved-thinking-2025-05-14"`

    - `const AnthropicBetaCodeExecution2025_05_22 AnthropicBeta = "code-execution-2025-05-22"`

    - `const AnthropicBetaContext1m2025_08_07 AnthropicBeta = "context-1m-2025-08-07"`

    - `const AnthropicBetaContextManagement2025_06_27 AnthropicBeta = "context-management-2025-06-27"`

    - `const AnthropicBetaModelContextWindowExceeded2025_08_26 AnthropicBeta = "model-context-window-exceeded-2025-08-26"`

    - `const AnthropicBetaFastMode2026_02_01 AnthropicBeta = "fast-mode-2026-02-01"`

    - `const AnthropicBetaOutput300k2026_03_24 AnthropicBeta = "output-300k-2026-03-24"`

    - `const AnthropicBetaUserProfiles2026_03_24 AnthropicBeta = "user-profiles-2026-03-24"`

    - `const AnthropicBetaUserProfiles2026_08_18 AnthropicBeta = "user-profiles-2026-08-18"`

    - `const AnthropicBetaUserProfiles2026_09_04 AnthropicBeta = "user-profiles-2026-09-04"`

    - `const AnthropicBetaAdvisorTool2026_03_01 AnthropicBeta = "advisor-tool-2026-03-01"`

    - `const AnthropicBetaManagedAgents2026_04_01 AnthropicBeta = "managed-agents-2026-04-01"`

    - `const AnthropicBetaDreaming2026_04_21 AnthropicBeta = "dreaming-2026-04-21"`

    - `const AnthropicBetaThinkingTokenCount2026_05_13 AnthropicBeta = "thinking-token-count-2026-05-13"`

    - `const AnthropicBetaServerSideFallback2026_06_01 AnthropicBeta = "server-side-fallback-2026-06-01"`

    - `const AnthropicBetaServerSideFallback2026_07_01 AnthropicBeta = "server-side-fallback-2026-07-01"`

    - `const AnthropicBetaFallbackCredit2026_06_01 AnthropicBeta = "fallback-credit-2026-06-01"`

    - `const AnthropicBetaFallbackCredit2026_07_01 AnthropicBeta = "fallback-credit-2026-07-01"`

    - `const AnthropicBetaAgentMemory2026_07_22 AnthropicBeta = "agent-memory-2026-07-22"`

    - `const AnthropicBetaMidConversationToolChanges2026_07_01 AnthropicBeta = "mid-conversation-tool-changes-2026-07-01"`

    - `const AnthropicBetaCompact2026_01_12 AnthropicBeta = "compact-2026-01-12"`

    - `const AnthropicBetaComputerUse2025_11_24 AnthropicBeta = "computer-use-2025-11-24"`

    - `const AnthropicBetaMCPTunnels2026_06_22 AnthropicBeta = "mcp-tunnels-2026-06-22"`

    - `const AnthropicBetaStructuredOutputs2025_11_13 AnthropicBeta = "structured-outputs-2025-11-13"`

    - `const AnthropicBetaTaskBudgets2026_03_13 AnthropicBeta = "task-budgets-2026-03-13"`

    - `const AnthropicBetaThinkingDisplayUpdates2026_08_18 AnthropicBeta = "thinking-display-updates-2026-08-18"`

    - `const AnthropicBetaMidConversationOutputConfig2026_07_01 AnthropicBeta = "mid-conversation-output-config-2026-07-01"`

    - `const AnthropicBetaThinkingBindingControls2026_08_01 AnthropicBeta = "thinking-binding-controls-2026-08-01"`

    - `const AnthropicBetaMidConversationSystemClearAt2026_08_21 AnthropicBeta = "mid-conversation-system-clear-at-2026-08-21"`

    - `const AnthropicBetaCompact2026_09_04 AnthropicBeta = "compact-2026-09-04"`

    - `const AnthropicBetaInlineTools2026_09_15 AnthropicBeta = "inline-tools-2026-09-15"`

    - `const AnthropicBetaMCPClient2026_09_15 AnthropicBeta = "mcp-client-2026-09-15"`

    - `const AnthropicBetaCEPlugins2026_09_01 AnthropicBeta = "ce-plugins-2026-09-01"`

    - `const AnthropicBetaSpendLimitReads2026_09_26 AnthropicBeta = "spend-limit-reads-2026-09-26"`

    - `const AnthropicBetaTelemetryDestinations2026_08_11 AnthropicBeta = "telemetry-destinations-2026-08-11"`

    - `const AnthropicBetaWebhooks2026_10_07 AnthropicBeta = "webhooks-2026-10-07"`

    - `const AnthropicBetaAdminUserSignOut2026_10_08 AnthropicBeta = "admin-user-sign-out-2026-10-08"`

    - `const AnthropicBetaMessageThreads2026_08_12 AnthropicBeta = "message-threads-2026-08-12"`

    - `const AnthropicBetaAnalyticsUsageCost2026_08_24 AnthropicBeta = "analytics-usage-cost-2026-08-24"`

    - `const AnthropicBetaExperimentalClaudeTag2026_10_21 AnthropicBeta = "experimental-claude-tag-2026-10-21"`

    - `const AnthropicBetaAdminIPAllowlist2026_10_22 AnthropicBeta = "admin-ip-allowlist-2026-10-22"`

    - `const AnthropicBetaCEClaudeCodeManagedSettings2026_10_06 AnthropicBeta = "ce-claude-code-managed-settings-2026-10-06"`

    - `const AnthropicBetaCEConnectors2026_09_16 AnthropicBeta = "ce-connectors-2026-09-16"`

    - `const AnthropicBetaCEProjectTags2026_10_09 AnthropicBeta = "ce-project-tags-2026-10-09"`

    - `const AnthropicBetaEfs2026_10_01 AnthropicBeta = "efs-2026-10-01"`

    - `const AnthropicBetaGoogleManagedDataControls2026_09_01 AnthropicBeta = "google-managed-data-controls-2026-09-01"`

    - `const AnthropicBetaMCPClient2026_11_21 AnthropicBeta = "mcp-client-2026-11-21"`

    - `const AnthropicBetaPlatformEFSAttestation2026_11_05 AnthropicBeta = "platform-efs-attestation-2026-11-05"`

    - `const AnthropicBetaResumption2026_10_08 AnthropicBeta = "resumption-2026-10-08"`

    - `const AnthropicBetaThinkingDisplayTitles2026_12_01 AnthropicBeta = "thinking-display-titles-2026-12-01"`

    - `const AnthropicBetaUserProfilesBilling2026_10_01 AnthropicBeta = "user-profiles-billing-2026-10-01"`

### Returns

- `type BetaSpendLimit`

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

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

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

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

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
	page, err := client.Beta.Organization.SpendLimits.List(context.TODO(), anthropic.BetaOrganizationSpendLimitListParams{})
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
    }
  ],
  "next_page": "next_page"
}
```

## Domain types

### Beta Spend Limit

- `type BetaSpendLimit`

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

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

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

### Beta Spend Limit Auto Raise

- `type BetaSpendLimitAutoRaise`

  An automatic raise on a per-user limit, set when a member's spend-limit
  increase request was approved automatically. Anthropic reverts the limit
  some time after `expires_at`, unless it is set to a different amount
  first.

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

### Beta Spend Limit Auto Raise Reverts To

- `type BetaSpendLimitAutoRaiseRevertsToUnion interface{…}`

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

### Beta Spend Limit Auto Raise Reverts To Amount

- `type BetaSpendLimitAutoRaiseRevertsToAmount`

  The member had a per-user limit before the raise. The revert restores
  this amount.

  - `Type Amount`

    Always `amount` for this variant.

    default: amount

  - `Amount string`

    The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

### Beta Spend Limit Auto Raise Reverts To Inherited

- `type BetaSpendLimitAutoRaiseRevertsToInherited`

  The member had no per-user limit for this period before the raise. The
  revert removes this limit, and any inherited limit applies again.

  - `Type Inherited`

    Always `inherited` for this variant.

    default: inherited

### Beta Spend Limit Organization Scope

- `type BetaSpendLimitOrganizationScope`

  - `Type Organization`

    default: organization

### Beta Spend Limit Organization Service Scope

- `type BetaSpendLimitOrganizationServiceScope`

  - `Type OrganizationService`

    default: organization_service

  - `Service string`

### Beta Spend Limit Period

- `type BetaSpendLimitPeriod string`

  - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

  - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

  - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

### Beta Spend Limit RBAC Group Scope

- `type BetaSpendLimitRBACGroupScope`

  - `Type RBACGroup`

    default: rbac_group

  - `RBACGroupID string`

### Beta Spend Limit Scoped API Key Actor

- `type BetaSpendLimitScopedAPIKeyActor`

  A scoped Admin API key acting on behalf of the organization.

  - `Type ScopedAPIKeyActor`

    default: scoped_api_key_actor

  - `ScopedAPIKeyID string`

### Beta Spend Limit Seat Tier Scope

- `type BetaSpendLimitSeatTierScope`

  - `Type SeatTier`

    default: seat_tier

  - `SeatTier string`

### Beta Spend Limit Usage Tier Scope

- `type BetaSpendLimitUsageTierScope`

  Scope of the monthly spend cap Anthropic sets for a Claude Console
  organization from its usage tier, or a higher cap Anthropic granted the
  organization. Read-only; its `created_at` and `updated_at` are the
  organization's creation time, so `amount` can change while `updated_at` stays
  the same.

  - `Type UsageTier`

    Scope type. Always `usage_tier` for this scope.

    default: usage_tier

### Beta Spend Limit User Actor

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

### Beta Spend Limit User Scope

- `type BetaSpendLimitUserScope`

  Scope selecting a single member of the organization.

  - `Type User`

    Scope type. Always `user` for this scope.

    default: user

  - `UserID string`

    Tagged ID of the member the spend limit applies to.

### Beta Spend Limit Workspace Scope

- `type BetaSpendLimitWorkspaceScope`

  Scope selecting one workspace of a Claude Console organization.

  - `Type Workspace`

    Scope type. Always `workspace` for this scope.

    default: workspace

  - `WorkspaceID string`

    Tagged ID of the workspace the spend limit applies to.

### Beta Spend Limits Admin API Writes Not Enabled Error Details

- `type BetaSpendLimitsAdminAPIWritesNotEnabledErrorDetails`

  - `ErrorCode BetaSpendLimitsAdminAPIWritesNotEnabledErrorCode`

### Beta Spend Summary

- `type BetaSpendSummary`

  Per-member effective-limit report row (`GET /spend_limits/effective`).

  - `Actor BetaSpendSummaryActorUnion`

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

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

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

## Errors

### ErrorCodeBetaSpendLimitsAdminAPIWritesNotEnabled

HTTP status 403, error code `spend_limits_admin_api_writes_not_enabled`

- `const ErrorCodeBetaSpendLimitsAdminAPIWritesNotEnabled ErrorCode = "spend_limits_admin_api_writes_not_enabled"`

  The organization cannot retrieve, set or delete spend limits with an Admin API credential.

## Spend Limits › Effective

### List Effective Spend Limits

`client.Beta.Organization.SpendLimits.Effective.List(ctx, query) (*PageCursor[BetaSpendSummary], error)`

**GET** `/v1/organizations/spend_limits/effective`

List each member's effective spend limit and period-to-date spend.

Returns one row per (member, period) the member resolves a spend limit
for, with the `source` scope the spend limit was inherited from.
Paginates by member, so a member's periods never split across pages.
Supported for Claude Enterprise organizations only, not for Claude Console
organizations.

#### Parameters

- `query BetaOrganizationSpendLimitEffectiveListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Maximum number of members per page. A member's period rows never split across pages, so a page may carry more rows than this. Defaults to `20`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `Period []BetaSpendLimitPeriod Optional` (query parameter)

    Restrict the report to these limit periods. Omit to return one row per period each member resolves a spend limit for.

    maxItems: 3

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

  - `UserIDs []string Optional` (query parameter)

    Restrict the report to these members, by tagged user ID (`user_...`). At most 100 entries.

    maxItems: 100

#### Returns

- `type BetaSpendSummary`

  Per-member effective-limit report row (`GET /spend_limits/effective`).

  - `Actor BetaSpendSummaryActorUnion`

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

    - `const BetaSpendLimitPeriodDaily BetaSpendLimitPeriod = "daily"`

    - `const BetaSpendLimitPeriodMonthly BetaSpendLimitPeriod = "monthly"`

    - `const BetaSpendLimitPeriodWeekly BetaSpendLimitPeriod = "weekly"`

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

#### Example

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
	page, err := client.Beta.Organization.SpendLimits.Effective.List(context.TODO(), anthropic.BetaOrganizationSpendLimitEffectiveListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

```json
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
    }
  ],
  "next_page": "next_page"
}
```

## Spend Limits › Increase Requests

### List Spend Limit Increase Requests

`client.Beta.Organization.SpendLimits.IncreaseRequests.List(ctx, query) (*PageCursor[BetaSpendLimitIncreaseRequest], error)`

**GET** `/v1/organizations/spend_limit_increase_requests`

List spend limit increase requests, most recent first.

Pending requests include a live `spend_summary` for the requester.
Requests whose requester is no longer a member are excluded.

#### Parameters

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

#### Returns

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

#### Example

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

##### Response (200)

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

### Get Spend Limit Increase Request

`client.Beta.Organization.SpendLimits.IncreaseRequests.Get(ctx, spendLimitIncreaseRequestID) (*BetaSpendLimitIncreaseRequest, error)`

**GET** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}`

Retrieve a spend limit increase request.

While `pending`, the response includes a live `spend_summary` for the
requester at the request's period.

#### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

#### Returns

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

#### Example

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

##### Response (200)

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

### Approve Spend Limit Increase Request

`client.Beta.Organization.SpendLimits.IncreaseRequests.Approve(ctx, spendLimitIncreaseRequestID, body) (*BetaOrganizationSpendLimitIncreaseRequestApproveResponse, error)`

**POST** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/approve`

Approve a pending spend limit increase request.

Writes a per-user spend limit at `amount` for the requester and
transitions the request to `approved`. `period` defaults to the period
the member was blocked on. Anthropic emails the requester unless
`suppress_notification` is set.

#### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

- `body BetaOrganizationSpendLimitIncreaseRequestApproveParams`

  - `Amount string`

    New per-user spend limit as a non-negative integer decimal string (minor units).

  - `Period BetaSpendLimitPeriod Optional`

  - `SuppressNotification param.Opt[bool] Optional`

#### Returns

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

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

##### Response (200)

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

### Deny Spend Limit Increase Request

`client.Beta.Organization.SpendLimits.IncreaseRequests.Deny(ctx, spendLimitIncreaseRequestID, body) (*BetaSpendLimitIncreaseRequest, error)`

**POST** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/deny`

Deny a pending spend limit increase request.

Idempotent on `denied`; denying an already-`approved` request returns
400. Anthropic emails the requester unless `suppress_notification` is set.

#### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

- `body BetaOrganizationSpendLimitIncreaseRequestDenyParams`

  - `SuppressNotification param.Opt[bool] Optional`

#### Returns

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

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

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

##### Response (200)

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
