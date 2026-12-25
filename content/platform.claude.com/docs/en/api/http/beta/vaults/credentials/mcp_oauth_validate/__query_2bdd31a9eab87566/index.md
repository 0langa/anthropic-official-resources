# Validate an MCP OAuth Credential

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}/mcp\_oauth\_validate

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/mcp_oauth_validate).

##### Path parameters

vault\_id: string

Identifier of the vault containing the credential.

credential\_id: string

Unique identifier of the credential to validate.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

This endpoint is in beta: requests must send `managed-agents-2026-04-01` in this header.

One of the following:

string

"message-batches-2024-09-24"

"prompt-caching-2024-07-31"

"computer-use-2024-10-22"

"computer-use-2025-01-24"

"pdfs-2024-09-25"

"token-counting-2024-11-01"

"token-efficient-tools-2025-02-19"

"output-128k-2025-02-19"

"files-api-2025-04-14"

"mcp-client-2025-04-04"

"mcp-client-2025-11-20"

"dev-full-thinking-2025-05-14"

"interleaved-thinking-2025-05-14"

"code-execution-2025-05-22"

"extended-cache-ttl-2025-04-11"

"context-1m-2025-08-07"

"context-management-2025-06-27"

"model-context-window-exceeded-2025-08-26"

"skills-2025-10-02"

"fast-mode-2026-02-01"

"output-300k-2026-03-24"

"user-profiles-2026-03-24"

"user-profiles-2026-08-18"

"user-profiles-2026-09-04"

"advisor-tool-2026-03-01"

"managed-agents-2026-04-01"

"cache-diagnosis-2026-04-07"

"dreaming-2026-04-21"

"thinking-token-count-2026-05-13"

"server-side-fallback-2026-06-01"

"server-side-fallback-2026-07-01"

"fallback-credit-2026-06-01"

"fallback-credit-2026-07-01"

"agent-memory-2026-07-22"

"mid-conversation-tool-changes-2026-07-01"

"compact-2026-01-12"

"computer-use-2025-11-24"

"mcp-tunnels-2026-06-22"

"structured-outputs-2025-11-13"

"task-budgets-2026-03-13"

"thinking-display-updates-2026-08-18"

"ce-user-management-2026-07-13"

"mid-conversation-output-config-2026-07-01"

"thinking-binding-controls-2026-08-01"

"mid-conversation-system-clear-at-2026-08-21"

"compact-2026-09-04"

"inline-tools-2026-09-15"

"mcp-client-2026-09-15"

"ce-plugins-2026-09-01"

"spend-limit-reads-2026-09-26"

"telemetry-destinations-2026-08-11"

"webhooks-2026-10-07"



"anthropic-workspace-id": optional string

Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).

Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace.

##### Returns



BetaManagedAgentsCredentialValidation object{ type: "vault\_credential\_validation", credential\_id, has\_refresh\_token, 5 more }

Result of live-probing a credential against its configured MCP server.

type: "vault\_credential\_validation"

credential\_id: string

Unique identifier of the credential that was validated.

has\_refresh\_token: boolean

Whether the credential has a refresh token configured.



mcp\_probe: [BetaManagedAgentsMCPProbe](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { http\_response, method } or null

Details of the MCP probe step that failed, or `null` if the probe succeeded or there was no access token to test.



http\_response: [BetaManagedAgentsRefreshHTTPResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { body, body\_truncated, content\_type, status\_code } or null

The HTTP error response from the MCP server, or `null` if the MCP server didn't return one for the failing step, for example after a timeout or a DNS or TLS failure.

body: string

Response body. May be truncated and has sensitive values scrubbed.

body\_truncated: boolean

Whether `body` was truncated.

content\_type: string

Value of the `Content-Type` response header.



status\_code: number

HTTP status code.

formatint32

method: string

The MCP method that failed (for example `initialize` or `tools/list`).



refresh: [BetaManagedAgentsRefreshObject](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { http\_response, status } or null

Details of the refresh-token exchange attempted on a 401. Null when no refresh was attempted.



status: [BetaManagedAgentsCredentialValidationStatus](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

Overall verdict of the validation probe.

One of the following:

"valid"

The credential successfully authenticated against its MCP server.

"invalid"

The probe reached the MCP server and the server rejected the credential, or no access token is stored. A refresh, if one was tried, didn't recover it. Usually the end user needs to authorize again.

"unknown"

The probe couldn't tell whether the credential works, for example because of a network error or because a refresh succeeded but the new access token wasn't tested. Validate the credential again to find out.



validated\_at: string

When the validation probe was performed.

formatdate-time

vault\_id: string

Identifier of the vault containing the credential.

Validate an MCP OAuth Credential

cURL

```
curl https://api.anthropic.com/v1/vaults/$VAULT_ID/credentials/$CREDENTIAL_ID/mcp_oauth_validate \
    -X POST \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "credential_id": "vcrd_011CZkZEMt8gZan2iYPQfSkw",
  "has_refresh_token": true,
  "mcp_probe": null,
  "refresh": null,
  "status": "valid",
  "type": "vault_credential_validation",
  "validated_at": "2026-03-15T10:00:00Z",
  "vault_id": "vlt_011CZkZDLs7fYzm1hXNPeRjv"
}
```

##### Response examples

Response 200



```
{
  "credential_id": "vcrd_011CZkZEMt8gZan2iYPQfSkw",
  "has_refresh_token": true,
  "mcp_probe": null,
  "refresh": null,
  "status": "valid",
  "type": "vault_credential_validation",
  "validated_at": "2026-03-15T10:00:00Z",
  "vault_id": "vlt_011CZkZDLs7fYzm1hXNPeRjv"
}
```

Validate an MCP OAuth Credential/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fvaults%2Fcredentials%2Fmcp_oauth_validate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
