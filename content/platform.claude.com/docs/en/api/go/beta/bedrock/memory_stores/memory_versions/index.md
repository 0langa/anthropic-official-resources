---
title: Memory Versions (Amazon Bedrock)
url: https://platform.claude.com/docs/en/api/go/beta/bedrock/memory_stores/memory_versions
---

# Memory Versions (Amazon Bedrock)

## List Memory Versions

`client.Beta.Bedrock.MemoryStores.MemoryVersions.List(ctx, memoryStoreID, params) (*PageCursor[BetaManagedAgentsBedrockMemoryVersion], error)`

**GET** `/anthropic/v1/memory_stores/{memory_store_id}/memory_versions`

List Memory Versions

### Parameters

- `memoryStoreID string` (path parameter)

  The ID of the memory store whose version history to list (`memstore_...`).

- `params BetaBedrockMemoryStoreMemoryVersionListParams`

  - `CreatedAtGte param.Opt[Time] Optional` (query parameter)

    Return versions created at or after this time (inclusive).

    format: date-time

  - `CreatedAtLte param.Opt[Time] Optional` (query parameter)

    Return versions created at or before this time (inclusive).

    format: date-time

  - `CreatedByMe param.Opt[bool] Optional` (query parameter)

    When true, returns only versions that the caller wrote through the API. Default: false.

  - `Limit param.Opt[int64] Optional` (query parameter)

    The maximum number of versions to return per page, from 1 to 100. Defaults to 20. With `view=full`, a page holds at most 20 versions.

    format: int32

  - `MemoryID param.Opt[string] Optional` (query parameter)

    Return only versions of the memory with this ID (`mem_...`). The filter follows renames and still works after the memory is deleted.

  - `Operation BetaManagedAgentsMemoryVersionOperation Optional` (query parameter)

    Return only versions that record this kind of change.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque pagination cursor from a previous response.

  - `SessionID param.Opt[string] Optional` (query parameter)

    Return only versions that an agent of the session with this ID wrote.

  - `SessionThreadID param.Opt[string] Optional` (query parameter)

    Return only versions that the agent of the thread with this ID wrote.

  - `ToolUseID param.Opt[string] Optional` (query parameter)

    Return only the version that the tool call with this `agent.tool_use` event ID appended, if it appended one.

  - `View BetaManagedAgentsMemoryView Optional` (query parameter)

    Whether a `memory` or `memory_version` in the response includes its `content`. Defaults to `full` on retrieve operations and to `basic` on list, create, and update operations.

    With `full`, list operations return at most 20 items per page.

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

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

- `type BetaManagedAgentsBedrockMemoryVersion`

  One entry in a memory's history on Amazon Bedrock, recording a single change and who made it.

  Every change to a memory adds one version, whether it came through the API or through a memory tool. Retrieving a redacted version succeeds, with `content`, `path`, `content_size_bytes`, and `content_sha256` set to `null`. Check `redacted_at` to find out whether a version was redacted.

  - `Type MemoryVersion`

  - `ID string`

    Unique identifier for this version (a `memver_...` value).

    pattern: ^memver_(local_)?[0-9A-Za-z]{24}$

  - `Content string`

    The memory's UTF-8 text content as of this version. `null` when `view=basic`, when `operation` is `deleted`, or when redacted.

  - `ContentSha256 string`

    Lowercase hex SHA-256 digest of `content` as of this version (64 characters). `null` when `operation` is `deleted` or when redacted.

  - `ContentSizeBytes int64`

    Size of `content` in bytes as of this version. `null` when `operation` is `deleted` or when redacted.

    format: int32

  - `CreatedAt Time`

    When this version was written.

    format: date-time

  - `CreatedBy BetaManagedAgentsBedrockMemoryActorUnion`

    Who made this change to the memory. Redacting the version doesn't change this field.

    - `type BetaManagedAgentsBedrockSessionActor`

      A write that an agent made through a memory tool.

      - `Type SessionActor`

      - `SessionID string`

        ID of the session (`sesn_...`).

      - `SessionThreadID string`

        ID of the thread whose agent made the call (`sthr_...`).

        pattern: ^sthr_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `ToolUseID string`

        The `id` of the call's `agent.tool_use` event (`sevt_...`).

        pattern: ^sevt_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

      - `Type PersonActor`

      - `Issuer string`

        The person's identity provider.

        maxLength: 512

      - `Subject string`

        The person's subject at that identity provider.

        maxLength: 1024

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

      - `Type RoleActor`

      - `ARN string`

        The IAM role's ARN.

        maxLength: 768

      - `RoleID string`

        The IAM role's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

      - `Type IAMUserActor`

      - `ARN string`

        The IAM user's ARN at the time of the request. Renaming the user changes its ARN and not its ID.

        maxLength: 768

      - `IAMUserID string`

        The IAM user's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

      - `Type RootUserActor`

      - `ARN string`

        The root user's ARN.

        maxLength: 768

  - `MemoryID string`

    The ID of the memory that this version belongs to (`mem_...`). It stays valid as a filter after the memory is deleted.

    pattern: ^mem_(local_)?[0-9A-Za-z]{24}$

  - `MemoryStoreID string`

    ID of the memory store this version belongs to (a `memstore_...` value).

    pattern: ^memstore_(local_)?[0-9A-Za-z]{24}$

  - `Operation BetaManagedAgentsMemoryVersionOperation`

    The kind of change this version records: `created`, `modified`, or `deleted`.

    - `const BetaManagedAgentsMemoryVersionOperationCreated BetaManagedAgentsMemoryVersionOperation = "created"`

      The memory was created. The first version in any memory's lineage.

    - `const BetaManagedAgentsMemoryVersionOperationModified BetaManagedAgentsMemoryVersionOperation = "modified"`

      The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

    - `const BetaManagedAgentsMemoryVersionOperationDeleted BetaManagedAgentsMemoryVersionOperation = "deleted"`

      The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.

  - `Path string`

    The memory's path at the time of this write. `null` when redacted.

  - `RedactedAt Time`

    When the version was redacted, or `null` if it hasn't been.

    format: date-time

  - `RedactedBy BetaManagedAgentsCallerIdentityUnion`

    The caller that redacted this version, or `null` if it has not been redacted. Never a session: no memory tool redacts.

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/bedrock"
)

func main() {
	client := anthropic.NewClient(bedrock.WithLoadDefaultConfig(context.TODO()))
	page, err := client.Beta.Bedrock.MemoryStores.MemoryVersions.List(
		context.TODO(),
		"memstore_01Wf3kQ8tZxB2mVr7HcJ4aNd",
		anthropic.BetaBedrockMemoryStoreMemoryVersionListParams{},
	)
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
      "id": "memver_011CZkZBJq5dWxk9fVLNcPht",
      "content": null,
      "content_sha256": "ba7936d94c84d948a2232088f78228f175df6a8353b2d5bc9228eee5794a0024",
      "content_size_bytes": 28,
      "created_at": "2026-03-15T10:00:00Z",
      "created_by": {
        "session_id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
        "session_thread_id": "sthr_011CZkZVWa6oJjw1rgXZpnBt",
        "tool_use_id": "sevt_011CZkZHLu7fYzm1hXNPeRjv",
        "type": "session_actor"
      },
      "memory_id": "mem_011CZkZ9X2dpNyB6YbtxvB6e",
      "memory_store_id": "memstore_01Wf3kQ8tZxB2mVr7HcJ4aNd",
      "operation": "created",
      "path": "/preferences/formatting.md",
      "redacted_at": null,
      "redacted_by": null,
      "type": "memory_version"
    }
  ],
  "next_page": "page_N"
}
```

## Retrieve a Memory Version

`client.Beta.Bedrock.MemoryStores.MemoryVersions.Get(ctx, memoryVersionID, params) (*BetaManagedAgentsBedrockMemoryVersion, error)`

**GET** `/anthropic/v1/memory_stores/{memory_store_id}/memory_versions/{memory_version_id}`

Retrieve a Memory Version

### Parameters

- `memoryVersionID string` (path parameter)

  The ID of the memory version to retrieve (`memver_...`).

- `params BetaBedrockMemoryStoreMemoryVersionGetParams`

  - `MemoryStoreID string` (path parameter)

    The ID of the memory store that holds the version (`memstore_...`).

  - `View BetaManagedAgentsMemoryView Optional` (query parameter)

    Whether a `memory` or `memory_version` in the response includes its `content`. Defaults to `full` on retrieve operations and to `basic` on list, create, and update operations.

    With `full`, list operations return at most 20 items per page.

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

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

- `type BetaManagedAgentsBedrockMemoryVersion`

  One entry in a memory's history on Amazon Bedrock, recording a single change and who made it.

  Every change to a memory adds one version, whether it came through the API or through a memory tool. Retrieving a redacted version succeeds, with `content`, `path`, `content_size_bytes`, and `content_sha256` set to `null`. Check `redacted_at` to find out whether a version was redacted.

  - `Type MemoryVersion`

  - `ID string`

    Unique identifier for this version (a `memver_...` value).

    pattern: ^memver_(local_)?[0-9A-Za-z]{24}$

  - `Content string`

    The memory's UTF-8 text content as of this version. `null` when `view=basic`, when `operation` is `deleted`, or when redacted.

  - `ContentSha256 string`

    Lowercase hex SHA-256 digest of `content` as of this version (64 characters). `null` when `operation` is `deleted` or when redacted.

  - `ContentSizeBytes int64`

    Size of `content` in bytes as of this version. `null` when `operation` is `deleted` or when redacted.

    format: int32

  - `CreatedAt Time`

    When this version was written.

    format: date-time

  - `CreatedBy BetaManagedAgentsBedrockMemoryActorUnion`

    Who made this change to the memory. Redacting the version doesn't change this field.

    - `type BetaManagedAgentsBedrockSessionActor`

      A write that an agent made through a memory tool.

      - `Type SessionActor`

      - `SessionID string`

        ID of the session (`sesn_...`).

      - `SessionThreadID string`

        ID of the thread whose agent made the call (`sthr_...`).

        pattern: ^sthr_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `ToolUseID string`

        The `id` of the call's `agent.tool_use` event (`sevt_...`).

        pattern: ^sevt_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

      - `Type PersonActor`

      - `Issuer string`

        The person's identity provider.

        maxLength: 512

      - `Subject string`

        The person's subject at that identity provider.

        maxLength: 1024

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

      - `Type RoleActor`

      - `ARN string`

        The IAM role's ARN.

        maxLength: 768

      - `RoleID string`

        The IAM role's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

      - `Type IAMUserActor`

      - `ARN string`

        The IAM user's ARN at the time of the request. Renaming the user changes its ARN and not its ID.

        maxLength: 768

      - `IAMUserID string`

        The IAM user's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

      - `Type RootUserActor`

      - `ARN string`

        The root user's ARN.

        maxLength: 768

  - `MemoryID string`

    The ID of the memory that this version belongs to (`mem_...`). It stays valid as a filter after the memory is deleted.

    pattern: ^mem_(local_)?[0-9A-Za-z]{24}$

  - `MemoryStoreID string`

    ID of the memory store this version belongs to (a `memstore_...` value).

    pattern: ^memstore_(local_)?[0-9A-Za-z]{24}$

  - `Operation BetaManagedAgentsMemoryVersionOperation`

    The kind of change this version records: `created`, `modified`, or `deleted`.

    - `const BetaManagedAgentsMemoryVersionOperationCreated BetaManagedAgentsMemoryVersionOperation = "created"`

      The memory was created. The first version in any memory's lineage.

    - `const BetaManagedAgentsMemoryVersionOperationModified BetaManagedAgentsMemoryVersionOperation = "modified"`

      The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

    - `const BetaManagedAgentsMemoryVersionOperationDeleted BetaManagedAgentsMemoryVersionOperation = "deleted"`

      The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.

  - `Path string`

    The memory's path at the time of this write. `null` when redacted.

  - `RedactedAt Time`

    When the version was redacted, or `null` if it hasn't been.

    format: date-time

  - `RedactedBy BetaManagedAgentsCallerIdentityUnion`

    The caller that redacted this version, or `null` if it has not been redacted. Never a session: no memory tool redacts.

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/bedrock"
)

func main() {
	client := anthropic.NewClient(bedrock.WithLoadDefaultConfig(context.TODO()))
	betaManagedAgentsBedrockMemoryVersion, err := client.Beta.Bedrock.MemoryStores.MemoryVersions.Get(
		context.TODO(),
		"memver_011CZkZBJq5dWxk9fVLNcPht",
		anthropic.BetaBedrockMemoryStoreMemoryVersionGetParams{
			MemoryStoreID: "memstore_01Wf3kQ8tZxB2mVr7HcJ4aNd",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaManagedAgentsBedrockMemoryVersion.ID)
}
```

#### Response (200)

```json
{
  "id": "memver_011CZkZBJq5dWxk9fVLNcPht",
  "content": null,
  "content_sha256": "ba7936d94c84d948a2232088f78228f175df6a8353b2d5bc9228eee5794a0024",
  "content_size_bytes": 28,
  "created_at": "2026-03-15T10:00:00Z",
  "created_by": {
    "session_id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
    "session_thread_id": "sthr_011CZkZVWa6oJjw1rgXZpnBt",
    "tool_use_id": "sevt_011CZkZHLu7fYzm1hXNPeRjv",
    "type": "session_actor"
  },
  "memory_id": "mem_011CZkZ9X2dpNyB6YbtxvB6e",
  "memory_store_id": "memstore_01Wf3kQ8tZxB2mVr7HcJ4aNd",
  "operation": "created",
  "path": "/preferences/formatting.md",
  "redacted_at": null,
  "redacted_by": null,
  "type": "memory_version"
}
```

## Redact a Memory Version

`client.Beta.Bedrock.MemoryStores.MemoryVersions.Redact(ctx, memoryVersionID, params) (*BetaManagedAgentsBedrockMemoryVersion, error)`

**POST** `/anthropic/v1/memory_stores/{memory_store_id}/memory_versions/{memory_version_id}/redact`

Redact a Memory Version

### Parameters

- `memoryVersionID string` (path parameter)

  The ID of the memory version to redact (`memver_...`).

- `params BetaBedrockMemoryStoreMemoryVersionRedactParams`

  - `MemoryStoreID string` (path parameter)

    The ID of the memory store that holds the version (`memstore_...`).

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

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

- `type BetaManagedAgentsBedrockMemoryVersion`

  One entry in a memory's history on Amazon Bedrock, recording a single change and who made it.

  Every change to a memory adds one version, whether it came through the API or through a memory tool. Retrieving a redacted version succeeds, with `content`, `path`, `content_size_bytes`, and `content_sha256` set to `null`. Check `redacted_at` to find out whether a version was redacted.

  - `Type MemoryVersion`

  - `ID string`

    Unique identifier for this version (a `memver_...` value).

    pattern: ^memver_(local_)?[0-9A-Za-z]{24}$

  - `Content string`

    The memory's UTF-8 text content as of this version. `null` when `view=basic`, when `operation` is `deleted`, or when redacted.

  - `ContentSha256 string`

    Lowercase hex SHA-256 digest of `content` as of this version (64 characters). `null` when `operation` is `deleted` or when redacted.

  - `ContentSizeBytes int64`

    Size of `content` in bytes as of this version. `null` when `operation` is `deleted` or when redacted.

    format: int32

  - `CreatedAt Time`

    When this version was written.

    format: date-time

  - `CreatedBy BetaManagedAgentsBedrockMemoryActorUnion`

    Who made this change to the memory. Redacting the version doesn't change this field.

    - `type BetaManagedAgentsBedrockSessionActor`

      A write that an agent made through a memory tool.

      - `Type SessionActor`

      - `SessionID string`

        ID of the session (`sesn_...`).

      - `SessionThreadID string`

        ID of the thread whose agent made the call (`sthr_...`).

        pattern: ^sthr_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `ToolUseID string`

        The `id` of the call's `agent.tool_use` event (`sevt_...`).

        pattern: ^sevt_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

      - `Type PersonActor`

      - `Issuer string`

        The person's identity provider.

        maxLength: 512

      - `Subject string`

        The person's subject at that identity provider.

        maxLength: 1024

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

      - `Type RoleActor`

      - `ARN string`

        The IAM role's ARN.

        maxLength: 768

      - `RoleID string`

        The IAM role's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

      - `Type IAMUserActor`

      - `ARN string`

        The IAM user's ARN at the time of the request. Renaming the user changes its ARN and not its ID.

        maxLength: 768

      - `IAMUserID string`

        The IAM user's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

      - `Type RootUserActor`

      - `ARN string`

        The root user's ARN.

        maxLength: 768

  - `MemoryID string`

    The ID of the memory that this version belongs to (`mem_...`). It stays valid as a filter after the memory is deleted.

    pattern: ^mem_(local_)?[0-9A-Za-z]{24}$

  - `MemoryStoreID string`

    ID of the memory store this version belongs to (a `memstore_...` value).

    pattern: ^memstore_(local_)?[0-9A-Za-z]{24}$

  - `Operation BetaManagedAgentsMemoryVersionOperation`

    The kind of change this version records: `created`, `modified`, or `deleted`.

    - `const BetaManagedAgentsMemoryVersionOperationCreated BetaManagedAgentsMemoryVersionOperation = "created"`

      The memory was created. The first version in any memory's lineage.

    - `const BetaManagedAgentsMemoryVersionOperationModified BetaManagedAgentsMemoryVersionOperation = "modified"`

      The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

    - `const BetaManagedAgentsMemoryVersionOperationDeleted BetaManagedAgentsMemoryVersionOperation = "deleted"`

      The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.

  - `Path string`

    The memory's path at the time of this write. `null` when redacted.

  - `RedactedAt Time`

    When the version was redacted, or `null` if it hasn't been.

    format: date-time

  - `RedactedBy BetaManagedAgentsCallerIdentityUnion`

    The caller that redacted this version, or `null` if it has not been redacted. Never a session: no memory tool redacts.

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/bedrock"
)

func main() {
	client := anthropic.NewClient(bedrock.WithLoadDefaultConfig(context.TODO()))
	betaManagedAgentsBedrockMemoryVersion, err := client.Beta.Bedrock.MemoryStores.MemoryVersions.Redact(
		context.TODO(),
		"memver_011CZkZBJq5dWxk9fVLNcPht",
		anthropic.BetaBedrockMemoryStoreMemoryVersionRedactParams{
			MemoryStoreID: "memstore_01Wf3kQ8tZxB2mVr7HcJ4aNd",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", betaManagedAgentsBedrockMemoryVersion.ID)
}
```

#### Response (200)

```json
{
  "id": "memver_011CZkZBJq5dWxk9fVLNcPht",
  "content": null,
  "content_sha256": "ba7936d94c84d948a2232088f78228f175df6a8353b2d5bc9228eee5794a0024",
  "content_size_bytes": 28,
  "created_at": "2026-03-15T10:00:00Z",
  "created_by": {
    "session_id": "sesn_011CZkZAtmR3yMPDzynEDxu7",
    "session_thread_id": "sthr_011CZkZVWa6oJjw1rgXZpnBt",
    "tool_use_id": "sevt_011CZkZHLu7fYzm1hXNPeRjv",
    "type": "session_actor"
  },
  "memory_id": "mem_011CZkZ9X2dpNyB6YbtxvB6e",
  "memory_store_id": "memstore_01Wf3kQ8tZxB2mVr7HcJ4aNd",
  "operation": "created",
  "path": "/preferences/formatting.md",
  "redacted_at": null,
  "redacted_by": null,
  "type": "memory_version"
}
```

## Domain types

### Beta Managed Agents Bedrock Memory Actor

- `type BetaManagedAgentsBedrockMemoryActorUnion interface{…}`

  Who wrote a memory version. A write through a memory tool is a `session_actor`. A write through the API is the caller, with the fields `created_by` has on a memory store. Treat a `type` you don't know as an unknown writer.

  - `type BetaManagedAgentsBedrockSessionActor`

    A write that an agent made through a memory tool.

    - `Type SessionActor`

    - `SessionID string`

      ID of the session (`sesn_...`).

    - `SessionThreadID string`

      ID of the thread whose agent made the call (`sthr_...`).

      pattern: ^sthr_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

    - `ToolUseID string`

      The `id` of the call's `agent.tool_use` event (`sevt_...`).

      pattern: ^sevt_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

  - `type BetaManagedAgentsPersonActor`

    A person who signed in through an identity provider.

    - `Type PersonActor`

    - `Issuer string`

      The person's identity provider.

      maxLength: 512

    - `Subject string`

      The person's subject at that identity provider.

      maxLength: 1024

  - `type BetaManagedAgentsRoleActor`

    An IAM role.

    - `Type RoleActor`

    - `ARN string`

      The IAM role's ARN.

      maxLength: 768

    - `RoleID string`

      The IAM role's unique ID.

      maxLength: 128

  - `type BetaManagedAgentsIAMUserActor`

    An IAM user.

    - `Type IAMUserActor`

    - `ARN string`

      The IAM user's ARN at the time of the request. Renaming the user changes its ARN and not its ID.

      maxLength: 768

    - `IAMUserID string`

      The IAM user's unique ID.

      maxLength: 128

  - `type BetaManagedAgentsRootUserActor`

    The root user of an AWS account.

    - `Type RootUserActor`

    - `ARN string`

      The root user's ARN.

      maxLength: 768

### Beta Managed Agents Bedrock Memory Version

- `type BetaManagedAgentsBedrockMemoryVersion`

  One entry in a memory's history on Amazon Bedrock, recording a single change and who made it.

  Every change to a memory adds one version, whether it came through the API or through a memory tool. Retrieving a redacted version succeeds, with `content`, `path`, `content_size_bytes`, and `content_sha256` set to `null`. Check `redacted_at` to find out whether a version was redacted.

  - `Type MemoryVersion`

  - `ID string`

    Unique identifier for this version (a `memver_...` value).

    pattern: ^memver_(local_)?[0-9A-Za-z]{24}$

  - `Content string`

    The memory's UTF-8 text content as of this version. `null` when `view=basic`, when `operation` is `deleted`, or when redacted.

  - `ContentSha256 string`

    Lowercase hex SHA-256 digest of `content` as of this version (64 characters). `null` when `operation` is `deleted` or when redacted.

  - `ContentSizeBytes int64`

    Size of `content` in bytes as of this version. `null` when `operation` is `deleted` or when redacted.

    format: int32

  - `CreatedAt Time`

    When this version was written.

    format: date-time

  - `CreatedBy BetaManagedAgentsBedrockMemoryActorUnion`

    Who made this change to the memory. Redacting the version doesn't change this field.

    - `type BetaManagedAgentsBedrockSessionActor`

      A write that an agent made through a memory tool.

      - `Type SessionActor`

      - `SessionID string`

        ID of the session (`sesn_...`).

      - `SessionThreadID string`

        ID of the thread whose agent made the call (`sthr_...`).

        pattern: ^sthr_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

      - `ToolUseID string`

        The `id` of the call's `agent.tool_use` event (`sevt_...`).

        pattern: ^sevt_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

      - `Type PersonActor`

      - `Issuer string`

        The person's identity provider.

        maxLength: 512

      - `Subject string`

        The person's subject at that identity provider.

        maxLength: 1024

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

      - `Type RoleActor`

      - `ARN string`

        The IAM role's ARN.

        maxLength: 768

      - `RoleID string`

        The IAM role's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

      - `Type IAMUserActor`

      - `ARN string`

        The IAM user's ARN at the time of the request. Renaming the user changes its ARN and not its ID.

        maxLength: 768

      - `IAMUserID string`

        The IAM user's unique ID.

        maxLength: 128

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

      - `Type RootUserActor`

      - `ARN string`

        The root user's ARN.

        maxLength: 768

  - `MemoryID string`

    The ID of the memory that this version belongs to (`mem_...`). It stays valid as a filter after the memory is deleted.

    pattern: ^mem_(local_)?[0-9A-Za-z]{24}$

  - `MemoryStoreID string`

    ID of the memory store this version belongs to (a `memstore_...` value).

    pattern: ^memstore_(local_)?[0-9A-Za-z]{24}$

  - `Operation BetaManagedAgentsMemoryVersionOperation`

    The kind of change this version records: `created`, `modified`, or `deleted`.

    - `const BetaManagedAgentsMemoryVersionOperationCreated BetaManagedAgentsMemoryVersionOperation = "created"`

      The memory was created. The first version in any memory's lineage.

    - `const BetaManagedAgentsMemoryVersionOperationModified BetaManagedAgentsMemoryVersionOperation = "modified"`

      The memory's `content`, `path`, or both were changed via update. Writes the agent makes through the filesystem mount also appear as `modified`.

    - `const BetaManagedAgentsMemoryVersionOperationDeleted BetaManagedAgentsMemoryVersionOperation = "deleted"`

      The memory was deleted. The `content`, `content_size_bytes`, and `content_sha256` fields are `null` on this version. The preceding version, while it is retained, records the deleted content's size and hash.

  - `Path string`

    The memory's path at the time of this write. `null` when redacted.

  - `RedactedAt Time`

    When the version was redacted, or `null` if it hasn't been.

    format: date-time

  - `RedactedBy BetaManagedAgentsCallerIdentityUnion`

    The caller that redacted this version, or `null` if it has not been redacted. Never a session: no memory tool redacts.

    - `type BetaManagedAgentsPersonActor`

      A person who signed in through an identity provider.

    - `type BetaManagedAgentsRoleActor`

      An IAM role.

    - `type BetaManagedAgentsIAMUserActor`

      An IAM user.

    - `type BetaManagedAgentsRootUserActor`

      The root user of an AWS account.

### Beta Managed Agents Bedrock Session Actor

- `type BetaManagedAgentsBedrockSessionActor`

  A write that an agent made through a memory tool.

  - `Type SessionActor`

  - `SessionID string`

    ID of the session (`sesn_...`).

  - `SessionThreadID string`

    ID of the thread whose agent made the call (`sthr_...`).

    pattern: ^sthr_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$

  - `ToolUseID string`

    The `id` of the call's `agent.tool_use` event (`sevt_...`).

    pattern: ^sevt_(local_)?01[1-9A-HJ-NP-Za-km-z]{22}$
