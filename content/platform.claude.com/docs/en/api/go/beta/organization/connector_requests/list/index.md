---
title: List Connector Requests
url: https://platform.claude.com/docs/en/api/go/beta/organization/connector_requests/list
---

# List Connector Requests

`client.Beta.Organization.ConnectorRequests.List(ctx, params) (*PageCursor[BetaConnectorRequest], error)`

**GET** `/v1/organizations/connector_requests`

List the organization's Connector Requests, the most recently requested first.

A Connector Request gathers the requests that the organization's members make, in
claude.ai's connector directory, for one connector. There is one per directory connector
that a current member has asked for, identified by `directory_connector.id`, with no ID
of its own. Its `status` is `pending` while any member is waiting for a decision, and
otherwise reports the most recent decision, made through this API or by an owner in
claude.ai. When a member asks again after a decision, the same Connector Request
returns to `pending`. Only current members' requests count: when a member leaves,
their requests stop counting, and a Connector Request with no requester left is no
longer returned.

Filters combine, and apply again on every page, so a Connector Request decided while
you page through `status[]=pending` drops out of later pages, and one asked for again
while you page can appear twice or be skipped. A recent decision or block change,
made through this API or in claude.ai, may not show in reads right away.

**Accepted credentials:** an Admin API key with the `read:connectors` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

Every request must include the beta header `anthropic-beta: ce-connectors-2026-09-16`. A request without it returns `404`, exactly as if the endpoint did not exist. The Connectors API is in beta and is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

## Parameters

- `params BetaOrganizationConnectorRequestListParams`

  - `ActorIDs []string Optional` (query parameter)

    Only the Connector Requests these members asked for (user IDs, prefixed `user_`); at most 100.

  - `DirectoryConnectorIDs []string Optional` (query parameter)

    Only the Connector Requests for these directory connectors (prefixed `mcpd_`); at most 100.

  - `Limit param.Opt[int64] Optional` (query parameter)

    Page size; default 20, max 100.

    minimum: 1, maximum: 100

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:compliance_org_data` or `read:org_audit` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Connectors API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

  - `Status []BetaConnectorRequestStatus Optional` (query parameter)

    Only Connector Requests with these statuses. Omit for all.

    - `const BetaConnectorRequestStatusApproved BetaConnectorRequestStatus = "approved"`

    - `const BetaConnectorRequestStatusDenied BetaConnectorRequestStatus = "denied"`

    - `const BetaConnectorRequestStatusPending BetaConnectorRequestStatus = "pending"`

  - `Betas []AnthropicBeta Optional` (header parameter)

    This endpoint is in beta: requests must send `ce-connectors-2026-09-16` in this header.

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

- `type BetaConnectorRequest`

  The requests the organization's current members made for one directory connector,
  gathered into one object. It has no ID of its own and is addressed by
  `directory_connector.id`.

  - `Type ConnectorRequest`

    Object type. Always `connector_request`.

    default: connector_request

  - `Blocked bool`

    Whether a Connector Request Block is set on the connector, so that members cannot ask for it.

  - `ConnectorID string`

    ID of the organization's Connector for this listing (prefixed `mcpsrv_`), however it was added. null while the organization has none, including after it removed one.

  - `CreatedAt Time`

    RFC 3339 datetime string: when the earliest of its current requesters asked.

    format: date-time

  - `DirectoryConnector BetaDirectoryConnector`

    The directory connector the members asked for.

    - `Type DirectoryConnector`

      Object type. Always `directory_connector`.

      default: directory_connector

    - `ID string`

      Tagged ID of the directory listing (`mcpd_` prefix). The same for every organization; distinct from the `mcpsrv_` ID an organization's enabled connector has.

    - `Description string`

      The listing's one-line description; null when the listing gives none, or once delisted.

    - `DirectoryURL string`

      The listing's page in the connector directory on claude.ai; null when the listing has no page yet, or once delisted.

    - `Name string`

      The listing's display name as members see it; when the directory no longer lists the connector, the name it last gave it, or null.

    - `URL string`

      The origin (scheme://host[:port]) of the server's URL, never its path or query; null when the listing has no fixed URL (none, or one chosen at enable time), or once delisted.

  - `LatestRequestedAt Time`

    RFC 3339 datetime string: when a member most recently asked.

    format: date-time

  - `ResolutionID string`

    Identifies the decision that `status` reports (prefixed `rsln_`); the same on every requester that decision answered. null while `pending`, or when that decision was made before decisions had identifiers.

  - `ResolvedAt Time`

    RFC 3339 datetime string: when the decision that `status` reports was made; null while `pending`.

    format: date-time

  - `ResolvedBy BetaConnectorRequestResolvedByUnion`

    Who made the decision that `status` reports: an `api_actor` for an Admin API key, named even after the key is deleted, or a `user_actor` for an owner in claude.ai. null while `pending`, when the deciding owner has left the organization or deleted their account, or when Anthropic enabled the connector.

    - `type BetaConnectorUserActor`

      A member of the organization, by identity only: their user ID, name and
      email address.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `EmailAddress string`

        The member's email address; null if the account was deleted.

      - `Name string`

        The member's full name; null if not set or the account was deleted.

      - `UserID string`

        Tagged ID of the user (`user_` prefix).

    - `type BetaConnectorAPIActor`

      The Admin API key that acted, identified by its ID.

      - `Type APIActor`

        Actor type. Always `api_actor`.

        default: api_actor

      - `APIKeyID string`

        Tagged ID of the API key (`apikey_` prefix).

  - `Status BetaConnectorRequestStatus`

    `pending` while any member is waiting for a decision; otherwise the most recent decision, `approved` or `denied`, whether made through this API or in claude.ai. It reports the requests, not whether the connector is enabled now.

    - `const BetaConnectorRequestStatusApproved BetaConnectorRequestStatus = "approved"`

    - `const BetaConnectorRequestStatusDenied BetaConnectorRequestStatus = "denied"`

    - `const BetaConnectorRequestStatusPending BetaConnectorRequestStatus = "pending"`

## Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeBetaTooManyConnectorRequests` (HTTP status 400, error code `too_many_connector_requests`)

  There are more connector requests than this endpoint can read in one call, and retrying will not help. The message says which filter, if any, narrows the call.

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
	page, err := client.Beta.Organization.ConnectorRequests.List(context.TODO(), anthropic.BetaOrganizationConnectorRequestListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Response (200)

```json
{
  "data": [
    {
      "blocked": true,
      "connector_id": "connector_id",
      "created_at": "2019-12-27T18:11:19.117Z",
      "directory_connector": {
        "id": "id",
        "description": "description",
        "directory_url": "directory_url",
        "name": "name",
        "type": "directory_connector",
        "url": "url"
      },
      "latest_requested_at": "2019-12-27T18:11:19.117Z",
      "resolution_id": "resolution_id",
      "resolved_at": "2019-12-27T18:11:19.117Z",
      "resolved_by": {
        "email_address": "email_address",
        "name": "name",
        "type": "user_actor",
        "user_id": "user_id"
      },
      "status": "approved",
      "type": "connector_request"
    }
  ],
  "next_page": "next_page"
}
```
