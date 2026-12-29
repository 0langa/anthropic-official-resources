---
title: Update Google-Managed Project Data Controls
url: https://platform.claude.com/docs/en/api/go/beta/organization/providers/google/projects/data_controls/update
---

# Update Google-Managed Project Data Controls

`client.Beta.Organization.Providers.Google.Projects.DataControls.Update(ctx, projectNumber, params) (*BetaGoogleManagedProjectDataControls, error)`

**POST** `/v1/organizations/providers/google/projects/{project_number}/data_controls`

Turn a control on or off, or change the key or bucket set for a region. Controls and regions that you leave out stay as they are.

Your organization must have proved that it owns the project. Only one organization at a time can have controls turned on for a project.

**Requires a credential that identifies a user or a service account**: an OAuth access token with the `org:admin` scope, or an organization-scoped API key that belongs to a user or service account whose organization role can update these controls. The `admin`, `owner` and `primary_owner` roles can. An Admin API key gets a `403` error.

## Parameters

- `projectNumber string` (path parameter)

  The Google Cloud project's number, such as `123456789012`, not its project ID.

- `params BetaOrganizationProviderGoogleProjectDataControlUpdateParams`

  - `CMEK BetaGoogleManagedProjectCMEKControlParamsUnion Optional`

    The customer-managed encryption key control. Leave it out to keep the control as it is. Send `cmek`, `storage`, or both.

  - `Storage BetaGoogleManagedProjectStorageControlParamsUnion Optional`

    The customer-owned storage control. Leave it out to keep the control as it is. Send `cmek`, `storage`, or both.

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `google-managed-data-controls-2026-09-01` in this header.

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

- `type BetaGoogleManagedProjectDataControls`

  A Google Cloud project's encryption key and storage bucket settings for Claude on Google Cloud's Agent Platform. Your organization has one of these objects for each Google Cloud project that it has proved it owns. You can read and update it, but not create or delete it. Keys and buckets are set for each region. A request's region depends on the Google endpoint it is sent to: `us` is the US multi-region endpoint and the regional endpoint of every location whose name starts with `us-`, `eu` is the EU multi-region endpoint and the regional endpoint of every location whose name starts with `europe-`, `sg` is the `asia-southeast1` regional endpoint, and `global` is the global endpoint, wherever Google serves the request. Anthropic may add regions.

  - `Type GoogleManagedProjectDataControls`

    Object type. Always `google_managed_project_data_controls`.

    default: google_managed_project_data_controls

  - `CMEK BetaGoogleManagedProjectCMEKControlUnion`

    The customer-managed encryption key control: the key in your Google Cloud KMS that is set for each region. It covers the project's requests that name no user profile, or a user profile that has no key of its own for the project.

    - `type BetaGoogleManagedProjectCMEKDisabled`

      The control is off and has no keys.

      - `Type Disabled`

        default: disabled

      - `RetiredKeys []BetaGoogleManagedProjectRetiredKey`

        Keys that a region has retired, earliest `expires_at` first.

        - `ExpiresAt Time`

          When this entry is removed, in RFC 3339 format.

          format: date-time

        - `ExternalKeyID string`

          The ID of the retired External Key (`ekey_...`).

        - `Region string`

          The code of the region that retired the key.

    - `type BetaGoogleManagedProjectCMEKEnabled`

      The control is on and has a key for at least one region.

      - `Type Enabled`

        default: enabled

      - `ExternalKeyIDs map[string]string`

        The ID of the External Key configured for each region (`ekey_...`), keyed by region code. A region with no key is left out.

      - `RetiredKeys []BetaGoogleManagedProjectRetiredKey`

        Keys that a region has retired, earliest `expires_at` first.

        - `ExpiresAt Time`

          When this entry is removed, in RFC 3339 format.

          format: date-time

        - `ExternalKeyID string`

          The ID of the retired External Key (`ekey_...`).

        - `Region string`

          The code of the region that retired the key.

      - `Status map[string]BetaGoogleManagedProjectCMEKRegionStatusUnion`

        Each region's status for the control, keyed by region code. A region that your organization is not offered may have no entry, and Anthropic may add regions.

        - `type BetaGoogleManagedProjectCMEKRegionNotConfigured`

          No key is set for this region.

          - `Type NotConfigured`

            default: not_configured

          - `EffectiveExternalKeyID string`

            The ID of the External Key that the region applies now (`ekey_...`). While a replacement key is `pending` or `failed`, this is the previous key. `null` when the region applies no key.

        - `type BetaGoogleManagedProjectCMEKRegionPending`

          The region is validating the configured key, or the key has passed validation and the region has not started to apply it.

          - `Type Pending`

            default: pending

          - `EffectiveExternalKeyID string`

            The ID of the External Key that the region applies now (`ekey_...`). While a replacement key is `pending` or `failed`, this is the previous key. `null` when the region applies no key.

          - `Error string`

            Why the latest validation attempt failed. `null` when no attempt has failed.

        - `type BetaGoogleManagedProjectCMEKRegionActive`

          The configured key passed validation, and the region applies it.

          - `Type Active`

            default: active

          - `EffectiveExternalKeyID string`

            The ID of the External Key that the region applies now (`ekey_...`). While a replacement key is `pending` or `failed`, this is the previous key. `null` when the region applies no key.

          - `Error string`

            Why Google Cloud KMS refused the region's latest use of the key. `null` when the region has no refusal to report. A `null` does not mean that the key works.

          - `LastCheckedAt Time`

            When the region last got a successful answer from Google Cloud KMS for the key, in RFC 3339 format. `null` when it has none to report.

            format: date-time

          - `ValidatedAt Time`

            When the status last became `active`, in RFC 3339 format.

            format: date-time

        - `type BetaGoogleManagedProjectCMEKRegionFailed`

          The region stopped retrying validation before the configured key passed. To restart validation, send the region a key again. It can be the same key.

          - `Type Failed`

            default: failed

          - `EffectiveExternalKeyID string`

            The ID of the External Key that the region applies now (`ekey_...`). While a replacement key is `pending` or `failed`, this is the previous key. `null` when the region applies no key.

          - `Error string`

            Why the region cannot use the configured key.

        - `type BetaGoogleManagedProjectCMEKRegionSuspended`

          Anthropic has withdrawn or paused its approval of customer-managed keys for this project, so the region does not apply the control.

          - `Type Suspended`

            default: suspended

          - `EffectiveExternalKeyID string`

            The ID of the External Key that the region applies now (`ekey_...`). While a replacement key is `pending` or `failed`, this is the previous key. `null` when the region applies no key.

  - `ProjectNumber string`

    The number of the Google Cloud project that these controls belong to, in decimal.

  - `Storage BetaGoogleManagedProjectStorageControlUnion`

    The customer-owned storage control: your Cloud Storage bucket that is set for each region. It covers the project's requests that name no user profile, or a user profile that has no bucket of its own for the project.

    - `type BetaGoogleManagedProjectStorageDisabled`

      The control is off and has no buckets.

      - `Type Disabled`

        default: disabled

      - `RetiredBuckets []BetaGoogleManagedProjectRetiredBucket`

        Buckets that a region has retired, earliest `expires_at` first.

        - `BucketName string`

          The bucket's Cloud Storage name.

        - `ExpiresAt Time`

          When this entry is removed, in RFC 3339 format.

          format: date-time

        - `ProjectNumber string`

          The number of the Google Cloud project that holds the bucket, in decimal.

        - `Region string`

          The code of the region that retired the bucket.

    - `type BetaGoogleManagedProjectStorageEnabled`

      The control is on and has a bucket for at least one region.

      - `Type Enabled`

        default: enabled

      - `Buckets map[string]BetaGoogleManagedProjectStorageBucket`

        The bucket configured for each region, keyed by region code. A region with no bucket is left out.

        - `BucketName string`

          The bucket's Cloud Storage name.

        - `KMSKeyName string`

          The resource name of the Cloud KMS key that the bucket encrypts objects under by default. `null` until the region has confirmed the bucket, and when the bucket has no default key.

        - `Location string`

          The bucket's location, as Cloud Storage reports it. `null` until the region has confirmed the bucket.

        - `ProjectID string`

          The ID of the project that holds the bucket. `null` until the region has confirmed the bucket.

        - `ProjectNumber string`

          The number of the Google Cloud project that holds the bucket, in decimal.

      - `RetiredBuckets []BetaGoogleManagedProjectRetiredBucket`

        Buckets that a region has retired, earliest `expires_at` first.

        - `BucketName string`

          The bucket's Cloud Storage name.

        - `ExpiresAt Time`

          When this entry is removed, in RFC 3339 format.

          format: date-time

        - `ProjectNumber string`

          The number of the Google Cloud project that holds the bucket, in decimal.

        - `Region string`

          The code of the region that retired the bucket.

      - `Status map[string]BetaGoogleManagedProjectStorageRegionStatusUnion`

        Each region's status for the control, keyed by region code. A region that your organization is not offered may have no entry, and Anthropic may add regions.

        - `type BetaGoogleManagedProjectStorageRegionNotConfigured`

          No bucket is set for this region.

          - `Type NotConfigured`

            default: not_configured

          - `EffectiveBucket BetaGoogleManagedProjectEffectiveBucket`

            The bucket that the region applies now. While a replacement bucket is `pending` or `failed`, this is the previous bucket. `null` when the region applies no bucket.

            - `BucketName string`

              The bucket's Cloud Storage name.

            - `ProjectNumber string`

              The number of the Google Cloud project that holds the bucket, in decimal.

        - `type BetaGoogleManagedProjectStorageRegionPending`

          The region is verifying the configured bucket.

          - `Type Pending`

            default: pending

          - `EffectiveBucket BetaGoogleManagedProjectEffectiveBucket`

            The bucket that the region applies now. While a replacement bucket is `pending` or `failed`, this is the previous bucket. `null` when the region applies no bucket.

          - `FailedChecks []BetaGoogleManagedProjectStorageFailedCheck`

            The checks that the latest reported verification attempt failed. Empty when none has failed.

            - `Check BetaGoogleManagedProjectStorageFailedCheckCheck`

              Which check failed, such as `label_mismatch` or `grant_mismatch`. Anthropic may add values.

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckBucketSettings BetaGoogleManagedProjectStorageFailedCheckCheck = "bucket_settings"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckDeletionPolicy BetaGoogleManagedProjectStorageFailedCheckCheck = "deletion_policy"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckEncryption BetaGoogleManagedProjectStorageFailedCheckCheck = "encryption"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckGrantMismatch BetaGoogleManagedProjectStorageFailedCheckCheck = "grant_mismatch"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckKMSKeyRefused BetaGoogleManagedProjectStorageFailedCheckCheck = "kms_key_refused"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckLabelMismatch BetaGoogleManagedProjectStorageFailedCheckCheck = "label_mismatch"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckLifecycleRules BetaGoogleManagedProjectStorageFailedCheckCheck = "lifecycle_rules"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckLocationMismatch BetaGoogleManagedProjectStorageFailedCheckCheck = "location_mismatch"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckProbeFailed BetaGoogleManagedProjectStorageFailedCheckCheck = "probe_failed"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckProjectNotVerified BetaGoogleManagedProjectStorageFailedCheckCheck = "project_not_verified"`

              - `const BetaGoogleManagedProjectStorageFailedCheckCheckVersioning BetaGoogleManagedProjectStorageFailedCheckCheck = "versioning"`

            - `Message string`

              What failed and, where you can fix it, what to change.

            - `Role BetaGoogleManagedProjectStorageFailedCheckRole`

              On a check about one of the accounts that Anthropic uses to reach the bucket, that account's kind of access, such as `ingest`. `null` on any other check. Anthropic may add values.

              - `const BetaGoogleManagedProjectStorageFailedCheckRoleIngest BetaGoogleManagedProjectStorageFailedCheckRole = "ingest"`

              - `const BetaGoogleManagedProjectStorageFailedCheckRoleMaintenance BetaGoogleManagedProjectStorageFailedCheckRole = "maintenance"`

              - `const BetaGoogleManagedProjectStorageFailedCheckRoleMediaErasure BetaGoogleManagedProjectStorageFailedCheckRole = "media_erasure"`

              - `const BetaGoogleManagedProjectStorageFailedCheckRoleRead BetaGoogleManagedProjectStorageFailedCheckRole = "read"`

              - `const BetaGoogleManagedProjectStorageFailedCheckRoleVerify BetaGoogleManagedProjectStorageFailedCheckRole = "verify"`

        - `type BetaGoogleManagedProjectStorageRegionActive`

          The configured bucket passed verification, and the region applies it.

          - `Type Active`

            default: active

          - `EffectiveBucket BetaGoogleManagedProjectEffectiveBucket`

            The bucket that the region applies now. While a replacement bucket is `pending` or `failed`, this is the previous bucket. `null` when the region applies no bucket.

          - `FailedChecks []BetaGoogleManagedProjectStorageFailedCheck`

            The checks that the latest reported daily verification failed. Empty when it passed.

            - `Check BetaGoogleManagedProjectStorageFailedCheckCheck`

              Which check failed, such as `label_mismatch` or `grant_mismatch`. Anthropic may add values.

            - `Message string`

              What failed and, where you can fix it, what to change.

            - `Role BetaGoogleManagedProjectStorageFailedCheckRole`

              On a check about one of the accounts that Anthropic uses to reach the bucket, that account's kind of access, such as `ingest`. `null` on any other check. Anthropic may add values.

          - `ValidatedAt Time`

            When the status last became `active`, in RFC 3339 format.

            format: date-time

        - `type BetaGoogleManagedProjectStorageRegionFailed`

          The region stopped retrying verification before the configured bucket passed. To restart verification, send the region a bucket again. It can be the same bucket.

          - `Type Failed`

            default: failed

          - `EffectiveBucket BetaGoogleManagedProjectEffectiveBucket`

            The bucket that the region applies now. While a replacement bucket is `pending` or `failed`, this is the previous bucket. `null` when the region applies no bucket.

          - `FailedChecks []BetaGoogleManagedProjectStorageFailedCheck`

            The checks that the last reported verification attempt failed.

            - `Check BetaGoogleManagedProjectStorageFailedCheckCheck`

              Which check failed, such as `label_mismatch` or `grant_mismatch`. Anthropic may add values.

            - `Message string`

              What failed and, where you can fix it, what to change.

            - `Role BetaGoogleManagedProjectStorageFailedCheckRole`

              On a check about one of the accounts that Anthropic uses to reach the bucket, that account's kind of access, such as `ingest`. `null` on any other check. Anthropic may add values.

        - `type BetaGoogleManagedProjectStorageRegionSuspended`

          Anthropic has withdrawn or paused its approval of customer-owned storage for this project, so the region does not apply the control.

          - `Type Suspended`

            default: suspended

          - `EffectiveBucket BetaGoogleManagedProjectEffectiveBucket`

            The bucket that the region applies now. While a replacement bucket is `pending` or `failed`, this is the previous bucket. `null` when the region applies no bucket.

  - `UpdatedAt Time`

    When an update last changed a control, or a region's status last changed, in RFC 3339 format. A region that starts or stops reading `suspended`, a change to `last_checked_at` alone, and the removal of a retired entry do not count.

    format: date-time

## Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCMEKNotApproved` (HTTP status 400, error code `cmek_not_approved`)

  Anthropic has not approved customer-managed encryption keys for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

- `ErrorCodeBetaExternalKeyNotFound` (HTTP status 400, error code `external_key_not_found`)

  The organization has no active External Key with this ID. The message names the field.

- `ErrorCodeBetaExternalKeyProviderMismatch` (HTTP status 400, error code `external_key_provider_mismatch`)

  The External Key is held by a key management service that this endpoint does not take. The message names the field and the service it takes.

- `ErrorCodeBetaGCPProjectNotVerified` (HTTP status 400, error code `gcp_project_not_verified`)

  The organization has not proved that it owns the Google Cloud project that holds the key or bucket. The message names the field.

- `ErrorCodeKeyProfileMismatch` (HTTP status 400, error code `key_profile_mismatch`)

  After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

- `ErrorCodeBetaOrganizationNotEligible` (HTTP status 400, error code `organization_not_eligible`)

  The feature isn't offered to this organization. The error's `message` names the kind of organization or, when it names none, says to contact your Anthropic account team.

- `ErrorCodeBetaRegionNotSupported` (HTTP status 400, error code `region_not_supported`)

  The request names a region code that the control does not take from this organization. The message names the field.

- `ErrorCodeStorageNotApproved` (HTTP status 400, error code `storage_not_approved`)

  Anthropic has not approved keeping data in a customer-owned storage bucket for the organization, project or user profile this request applies to, or has paused or withdrawn its approval. If you did not expect this, contact Anthropic.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeBetaGCPProjectControlledByAnotherOrganization` (HTTP status 409, error code `gcp_project_controlled_by_another_organization`)

  Another organization has data controls turned on for this Google Cloud project, or turned them off recently. The message says how long to wait.

- `ErrorCodeBetaStorageInUse` (HTTP status 409, error code `storage_in_use`)

  The bucket is already in use, or was in use recently. Name a different bucket.

- `ErrorCodeAuthorizationCheckUnavailable` (HTTP status 503, error code `authorization_check_unavailable`)

  One of the organization's approvals from Anthropic could not be read right now, so nothing was done. Retry, after the `Retry-After` delay if the response gives one.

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
	betaGoogleManagedProjectDataControls, err := client.Beta.Organization.Providers.Google.Projects.DataControls.Update(
		context.TODO(),
		"123456789012",
		anthropic.BetaOrganizationProviderGoogleProjectDataControlUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaGoogleManagedProjectDataControls.CMEK)
}
```

### Response (200)

```json
{
  "cmek": {
    "retired_keys": [
      {
        "expires_at": "2019-12-27T18:11:19.117Z",
        "external_key_id": "ekey_01SDCCSbTxrXDpWc1phhtcfK",
        "region": "us"
      }
    ],
    "type": "disabled"
  },
  "project_number": "123456789012",
  "storage": {
    "retired_buckets": [
      {
        "bucket_name": "bucket_name",
        "expires_at": "2019-12-27T18:11:19.117Z",
        "project_number": "project_number",
        "region": "us"
      }
    ],
    "type": "disabled"
  },
  "type": "google_managed_project_data_controls",
  "updated_at": "2019-12-27T18:11:19.117Z"
}
```
