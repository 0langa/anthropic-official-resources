---
title: Replace IP Allowlist
url: https://platform.claude.com/docs/en/api/go/beta/organization/ip_allowlist/update
---

# Replace IP Allowlist

`client.Beta.Organization.IPAllowlist.Update(ctx, params) (*BetaIPAllowlist, error)`

**POST** `/v1/organizations/ip_allowlist`

Replace the organization's IP allowlist with a new list, in one atomic write. Ranges the request leaves out are removed. This does not turn enforcement on or off.

Send the `ip_ranges_version` from the read the change is based on. If the list has changed since then and the request would change it, the request returns `409` with the error code `ip_allowlist_version_mismatch`: read the list again, reapply your change to it, and send the new version.

While the list is enforced, it cannot be empty and must include the address the request comes from. Only that address is checked, so a replace can shut out your other systems. A change normally applies within about 15 minutes and can take longer. Until then, a removed range can still be accepted and an added one refused, so wait before you move traffic to a new range.

A request cannot grow the list past 1,000 ranges, and a new range can be no broader than `/8` in IPv4 or `/32` in IPv6. One request can add and remove up to 450 ranges in total, so make a larger change over several requests.

An SDK can retry a request by itself, so an error can follow an attempt that applied. Wait a few seconds and read the list before you retry.

**Accepted credentials:** in a Claude Enterprise organization, an organization-level Admin API key with the `write:ip_allowlist` scope. In a Claude Console organization, an Admin API key, an OAuth access token with the `org:admin` scope, or a personal key or service account key that isn't scoped to a workspace and whose linked account has the admin role.

While the list is enforced and holds a range, a request from an address outside it returns `403`.

Every request must include the beta header `anthropic-beta: admin-ip-allowlist-2026-10-22`. A request without it, or from an organization not enabled for this beta, returns `404`. The IP Allowlist API is in beta and is available to Claude Enterprise and Claude Console organizations. It is not available to organizations managed through a cloud provider.

## Parameters

- `params BetaOrganizationIPAllowlistUpdateParams`

  - `IPRanges []string`

    Every range the list should hold, each an IPv4 or IPv6 range in CIDR notation or a single address. The response returns each range in a normalized form, so `10.0.0.5/24` becomes `10.0.0.0/24`.

    maxItems: 5000

  - `IPRangesVersion string`

    The `ip_ranges_version` from the read or replace this change is based on.

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `admin-ip-allowlist-2026-10-22` in this header.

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

## Returns

- `type BetaIPAllowlist`

  The organization's IP allowlist.

  - `Type IPAllowlist`

    default: ip_allowlist

  - `Enforcement BetaIPAllowlistEnforcementUnion`

    Whether the list is enforced. Read-only: turn enforcement on or off in the organization's settings.

    - `type BetaIPAllowlistEnforcementEnabled`

      The organization's allowlist is enforced.

      - `Type Enabled`

        default: enabled

      - `AdminAccess BetaIPAllowlistAdminAccessUnion`

        Whether people who manage the list may open its settings page from an address outside it, where that page is available. This does not exempt API keys.

        - `type BetaIPAllowlistAdminAccessAnyAddress`

          People who manage the list may open its settings page from any address.

          - `Type AnyAddress`

            default: any_address

        - `type BetaIPAllowlistAdminAccessListedAddressesOnly`

          People who manage the list must open its settings page from a listed address.

          - `Type ListedAddressesOnly`

            default: listed_addresses_only

    - `type BetaIPAllowlistEnforcementDisabled`

      The organization's allowlist is not enforced.

      - `Type Disabled`

        default: disabled

  - `IPRanges []string`

    The allowed ranges in CIDR notation, sorted by their text.

  - `IPRangesVersion string`

    An opaque version of `ip_ranges`. Send it with a replace, so that the replace cannot overwrite a change made since this read.

## Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeBetaIPAllowlistCannotRemoveLastRange` (HTTP status 400, error code `ip_allowlist_cannot_remove_last_range`)

  The list cannot be empty while it is enforced. Add a range, or turn enforcement off first.

- `ErrorCodeBetaIPAllowlistDuplicateRange` (HTTP status 400, error code `ip_allowlist_duplicate_range`)

  Two elements of `ip_ranges` are the same network.

- `ErrorCodeBetaIPAllowlistRangeTooBroad` (HTTP status 400, error code `ip_allowlist_range_too_broad`)

  A range the request adds is broader than the API accepts.

- `ErrorCodeBetaIPAllowlistTooManyChanges` (HTTP status 400, error code `ip_allowlist_too_many_changes`)

  The request adds and removes more ranges than one request can. Make the change over several requests.

- `ErrorCodeBetaIPAllowlistTooManyRanges` (HTTP status 400, error code `ip_allowlist_too_many_ranges`)

  The list would grow past the most ranges it can hold.

- `ErrorCodeBetaIPAllowlistWouldLockOut` (HTTP status 400, error code `ip_allowlist_would_lock_out`)

  The list is enforced, and the new list leaves out the address the request came from.

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ErrorCodeBetaIPAllowlistChangesDisabled` (HTTP status 403, error code `ip_allowlist_changes_disabled`)

  Anthropic sets this organization's IP allowlist, so only Anthropic support can change it.

- `ErrorCodeBetaIPNotInAllowedRange` (HTTP status 403, error code `ip_not_in_allowed_range`)

  The organization's IP allowlist is enforced, and the request came from an address outside it or from an unknown address.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeBetaIPAllowlistBusy` (HTTP status 409, error code `ip_allowlist_busy`)

  Other changes to the organization were in progress, so nothing was saved. Repeat the request.

- `ErrorCodeBetaIPAllowlistVersionMismatch` (HTTP status 409, error code `ip_allowlist_version_mismatch`)

  The list has changed since `ip_ranges_version` was read, so nothing was saved. Read the list again.

## Example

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
	betaIPAllowlist, err := client.Beta.Organization.IPAllowlist.Update(context.TODO(), anthropic.BetaOrganizationIPAllowlistUpdateParams{
		IPRanges:        []string{"192.0.2.0/24", "2001:db8::/48"},
		IPRangesVersion: "308c1d686d21b8f5ba8ad995ce27a5c68ffb2278b0979e6446406b4fdb02a5ae",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaIPAllowlist.Enforcement)
}
```

### Response (200)

```json
{
  "enforcement": {
    "admin_access": {
      "type": "any_address"
    },
    "type": "enabled"
  },
  "ip_ranges": [
    "192.0.2.0/24",
    "2001:db8::/48"
  ],
  "ip_ranges_version": "308c1d686d21b8f5ba8ad995ce27a5c68ffb2278b0979e6446406b4fdb02a5ae",
  "type": "ip_allowlist"
}
```
