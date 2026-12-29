---
title: Create External Storage
url: https://platform.claude.com/docs/en/api/go/beta/organization/external_storage/create
---

# Create External Storage

`client.Beta.Organization.ExternalStorage.New(ctx, params) (*BetaExternalStorage, error)`

**POST** `/v1/organizations/external_storage`

Register a bucket in the organization's own cloud account. It is saved
as `pending_configuration` and verified when activated.

## Parameters

- `params BetaOrganizationExternalStorageNewParams`

  - `ProviderConfig BetaOrganizationExternalStorageNewParamsProviderConfigUnion`

    - `type BetaAWSExternalStorageConfigParam`

      An Amazon S3 bucket.

      - `Type AWS`

      - `AccountID string`

        12-digit ID of the AWS account that owns the bucket.

      - `BucketName string`

        The bucket's name, without `s3://`: 3 to 63 lower-case letters, digits and hyphens, starting and ending with a letter or digit.

      - `Region string`

        The bucket's AWS region. Activating the storage fails if Anthropic can't use buckets in that region.

    - `type BetaGCPExternalStorageConfigParam`

      A Google Cloud Storage bucket.

      - `Type GCP`

      - `BucketName string`

        The bucket's name, without `gs://`: 3 to 63 lower-case letters, digits and hyphens, starting and ending with a letter or digit. It can't start with `goog` or contain `google`.

      - `ProjectNumber string`

        Project number, not project ID, of the Google Cloud project that holds the bucket.

      - `Region string`

        The bucket's Google Cloud region, such as `us-east5`: one of the single regions that the setup guide lists. Dual-regions and multi-regions aren't supported.

  - `DisplayName param.Opt[string] Optional`

    Human-friendly display name.

    minLength: 1, maxLength: 255

  - `UserProfileID param.Opt[string] Optional`

    The user profile to bind the storage to. It can't be changed later. The storage can be attached only to Workspaces with this profile, and the bucket's setup must name the same ID.

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `efs-2026-10-01` in this header.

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

- `type BetaExternalStorage`

  A storage bucket in the organization's own cloud account. Anthropic writes
  inference data to it from each Workspace it is attached to.

  - `Type ExternalStorage`

    default: external_storage

  - `ID string`

    The External Storage ID, which starts with `estrg_`. Through Claude Platform on AWS, storage whose `provider_config.type` is `aws` has its bucket ARN as its ID instead: `arn:<partition>:s3:::<bucket_name>`, where `<partition>` is the partition of the bucket's region.

  - `CreatedAt Time`

    format: date-time

  - `DisplayName string`

    Human-friendly display name. Null if none was set.

  - `ProviderConfig BetaExternalStorageProviderConfigUnion`

    - `type BetaAWSExternalStorageConfig`

      An Amazon S3 bucket.

      - `Type AWS`

        default: aws

      - `AccountID string`

        12-digit ID of the AWS account that owns the bucket.

      - `BucketName string`

        The bucket's name, without `s3://`.

      - `Region string`

        The bucket's AWS region.

    - `type BetaGCPExternalStorageConfig`

      A Google Cloud Storage bucket.

      - `Type GCP`

        default: gcp

      - `BucketName string`

        The bucket's name, without `gs://`.

      - `ProjectNumber string`

        Number of the Google Cloud project that holds the bucket.

      - `Region string`

        The bucket's Google Cloud region.

  - `SetupTemplateVersion string`

    The version of Anthropic's setup template whose IAM role names this storage was found to use at activation. Null if no version was recorded, as for storage not yet activated or not on S3.

  - `Status BetaExternalStorageStatusUnion`

    - `type BetaPendingConfigurationExternalStorageStatus`

      The storage isn't verified yet.

      - `Type PendingConfiguration`

        default: pending_configuration

    - `type BetaAvailableExternalStorageStatus`

      The storage is verified, no Workspace has it attached, and Anthropic doesn't use
      the bucket.

      - `Type Available`

        default: available

      - `Healthy bool`

        Whether the bucket passed its latest recorded check. It can stay `true` after the bucket stops working, so don't use it for monitoring.

      - `LastCheckedAt Time`

        When the bucket's latest recorded check ran, in RFC 3339.

        format: date-time

    - `type BetaActiveExternalStorageStatus`

      At least one Workspace has the storage attached.

      - `Type Active`

        default: active

      - `Healthy bool`

        Whether the bucket passed its latest recorded check. It can stay `true` after the bucket stops working, so don't use it for monitoring.

      - `LastCheckedAt Time`

        When the bucket's latest recorded check ran, in RFC 3339.

        format: date-time

    - `type BetaDrainingExternalStorageStatus`

      No Workspace has the storage attached. A Workspace can attach it again, unless
      `removal_started` is true.

      - `Type Draining`

        default: draining

      - `Healthy bool`

        Whether the bucket passed its latest recorded check. It can stay `true` after the bucket stops working, so don't use it for monitoring.

      - `LastCheckedAt Time`

        When the bucket's latest recorded check ran, in RFC 3339.

        format: date-time

      - `RemovalStarted bool`

        True once a delete has started removing this storage, which can't be undone. It then can't be attached, and another delete finishes the removal.

        default: false

  - `UpdatedAt Time`

    format: date-time

  - `UserProfileID string`

    The user profile the storage is bound to, or null.

## Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeAccessTransparencyRequired` (HTTP status 400, error code `access_transparency_required`)

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

- `ErrorCodeBetaGrantRequired` (HTTP status 400, error code `grant_required`)

  Anthropic has not approved External Storage for the organization, for the Workspace or, for storage bound to a user profile, for that user profile. Contact your Anthropic account team.

- `ErrorCodeBetaOrganizationNotEligible` (HTTP status 400, error code `organization_not_eligible`)

  The feature isn't offered to this organization. The error's `message` names the kind of organization or, when it names none, says to contact your Anthropic account team.

- `ErrorCodeBetaProviderNotAllowed` (HTTP status 400, error code `provider_not_allowed`)

  The request can't use External Storage on this cloud provider. The error's message says why.

- `ErrorCodeBetaUnsupportedRegion` (HTTP status 400, error code `unsupported_region`)

  `provider_config.region` is not a region where External Storage is available.

- `ErrorCodeUserProfileNotFound` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeBetaStorageAlreadyRegistered` (HTTP status 409, error code `storage_already_registered`)

  The organization already has External Storage for this bucket that it has not deleted. List the organization's External Storage to find it.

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
	betaExternalStorage, err := client.Beta.Organization.ExternalStorage.New(context.TODO(), anthropic.BetaOrganizationExternalStorageNewParams{
		ProviderConfig: anthropic.BetaOrganizationExternalStorageNewParamsProviderConfigUnion{
			OfAWS: &anthropic.BetaAWSExternalStorageConfigParam{
				AccountID:  "111122223333",
				BucketName: "acme-safety-retention",
				Region:     "us-east-1",
			},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaExternalStorage.ID)
}
```

### Response (200)

```json
{
  "id": "estrg_01SDCCSbTxrXDpWc1phhtcfK",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "display_name",
  "provider_config": {
    "account_id": "111122223333",
    "bucket_name": "acme-safety-retention",
    "region": "us-east-1",
    "type": "aws"
  },
  "setup_template_version": "2",
  "status": {
    "type": "pending_configuration"
  },
  "type": "external_storage",
  "updated_at": "2024-10-30T23:58:27.427722Z",
  "user_profile_id": "uprof_01SDCCSbTxrXDpWc1phhtcfK"
}
```

## Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	betaExternalStorage, err := client.Beta.Organization.ExternalStorage.New(context.TODO(), anthropic.BetaOrganizationExternalStorageNewParams{
		ProviderConfig: anthropic.BetaOrganizationExternalStorageNewParamsProviderConfigUnion{
			OfAWS: &anthropic.BetaAWSExternalStorageConfigParam{
				AccountID:  "111122223333",
				BucketName: "acme-safety-retention",
				Region:     "us-east-1",
			},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaExternalStorage.ID)
}
```
