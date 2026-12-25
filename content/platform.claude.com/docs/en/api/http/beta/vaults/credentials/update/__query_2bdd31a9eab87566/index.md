# Update a Credential

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/update).

##### Path parameters

vault\_id: string

Identifier of the vault containing the credential.

credential\_id: string

Unique identifier of the credential to update.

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

##### Body



auth: optional [BetaManagedAgentsMCPOAuthUpdateParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsStaticBearerUpdateParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsEnvironmentVariableUpdateParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

New authentication settings for the credential. The `type` must match the credential's current type, which can't be changed.

One of the following:



BetaManagedAgentsMCPOAuthUpdateParams object{ type: "mcp\_oauth", access\_token, expires\_at, refresh }

Parameters for updating an MCP OAuth credential. The `mcp_server_url` is immutable.

type: "mcp\_oauth"



access\_token: optional string or null

The new OAuth access token to replace the stored one.

minLength1

maxLength8192



expires\_at: optional string or null

When the credential's access token expires, in RFC 3339. Leave it out to keep the stored expiry.

If you send a new `access_token`, send its `expires_at` too, or the new token keeps the old expiry.

Must be in the future.

formatdate-time



refresh: optional [BetaManagedAgentsMCPOAuthRefreshUpdateParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { refresh\_token, scope, token\_endpoint\_auth } or null

Updated refresh token configuration.



refresh\_token: optional string or null

The new OAuth refresh token to replace the stored one.

minLength1

maxLength8192



scope: optional string or null

The new OAuth scope for refresh requests. Send an empty string to clear the stored scope.

maxLength8192



token\_endpoint\_auth: optional [BetaManagedAgentsTokenEndpointAuthBasicUpdateParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthPostUpdateParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

One of the following:



BetaManagedAgentsTokenEndpointAuthBasicUpdateParam object{ type: "client\_secret\_basic", client\_secret }

Updated HTTP Basic authentication parameters for the token endpoint.

type: "client\_secret\_basic"



client\_secret: optional string or null

A new OAuth client secret to replace the stored one.

The credential must already use `client_secret_basic` or `client_secret_post`. It keeps its current `token_endpoint_auth` type, even if the `type` sent with this secret is the other one.

minLength1

maxLength512



BetaManagedAgentsTokenEndpointAuthPostUpdateParam object{ type: "client\_secret\_post", client\_secret }

Updated POST body authentication parameters for the token endpoint.

type: "client\_secret\_post"



client\_secret: optional string or null

A new OAuth client secret to replace the stored one.

The credential must already use `client_secret_basic` or `client_secret_post`. It keeps its current `token_endpoint_auth` type, even if the `type` sent with this secret is the other one.

minLength1

maxLength512



BetaManagedAgentsStaticBearerUpdateParams object{ type: "static\_bearer", token }

Parameters for updating a static bearer token credential. The `mcp_server_url` is immutable.

type: "static\_bearer"



token: optional string or null

The new static bearer token to replace the stored one.

minLength1

maxLength8192



BetaManagedAgentsEnvironmentVariableUpdateParams object{ type: "environment\_variable", injection\_location, networking, secret\_value }

Parameters for updating an environment variable credential. `secret_name` is immutable.

type: "environment\_variable"



injection\_location: optional [BetaManagedAgentsInjectionLocationUpdateParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { body, header }

Updated injection location.

body: optional boolean

Substitute when the placeholder appears in the request body.

header: optional boolean

Substitute when the placeholder appears in a request header value.



networking: optional [BetaManagedAgentsCredentialNetworkingParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or null

The new networking scope, which replaces the stored one as a whole.

One of the following:



BetaManagedAgentsUnrestrictedCredentialNetworkingParams object{ type: "unrestricted" }

Substitute the secret on any host the session's Environment network policy permits egress to. The Environment's network policy is the only boundary on where the secret can reach.

type: "unrestricted"



BetaManagedAgentsLimitedCredentialNetworkingParams object{ type: "limited", allowed\_hosts }

Substitute the secret only on requests to the listed hosts.

type: "limited"



allowed\_hosts: array of string

The destination hosts of the outbound requests that the credential's secret is substituted into.

Each entry is a bare hostname (`api.example.com`), an IPv4 address (`192.0.2.1`), or a `*.` wildcard (`*.example.com`). URLs, ports, paths, and IPv6 addresses aren't accepted. The list can have up to 16 entries.



secret\_value: optional string or null

The new secret value to replace the stored one.

minLength1

maxLength4096



display\_name: optional string or null

Updated human-readable name for the credential. 1-255 characters.

minLength1

maxLength255

metadata: optional map[string] or null

Metadata patch. Set a key to a string to upsert it, or to null to delete it. Omitted keys are preserved.

##### Returns



BetaManagedAgentsCredential object{ type: "vault\_credential", id, archived\_at, 6 more }

A credential stored in a vault. Sensitive fields are never returned in responses.

type: "vault\_credential"

id: string

The unique ID of the credential (`vcrd_...`).



archived\_at: string or null

When the credential was archived. Null if not archived.

formatdate-time



auth: [BetaManagedAgentsMCPOAuthAuthResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsStaticBearerAuthResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsEnvironmentVariableAuthResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

Authentication configuration for this credential.

One of the following:



BetaManagedAgentsMCPOAuthAuthResponse object{ type: "mcp\_oauth", mcp\_server\_url, expires\_at, refresh }

OAuth credential details for an MCP server.

type: "mcp\_oauth"

mcp\_server\_url: string

URL of the MCP server this credential authenticates against.



expires\_at: optional string or null

When the credential's access token expires, in RFC 3339. Absent if the expiry isn't known.

formatdate-time



refresh: optional [BetaManagedAgentsMCPOAuthRefreshResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { client\_id, token\_endpoint, token\_endpoint\_auth, 2 more } or null

Refresh token configuration, if the credential supports token refresh.



BetaManagedAgentsStaticBearerAuthResponse object{ type: "static\_bearer", mcp\_server\_url }

Static bearer token credential details for an MCP server.

type: "static\_bearer"

mcp\_server\_url: string

URL of the MCP server this credential authenticates against.



BetaManagedAgentsEnvironmentVariableAuthResponse object{ type: "environment\_variable", injection\_location, networking, secret\_name }

Environment variable credential details. The secret value is never returned.



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

metadata: map[string]

Arbitrary key-value metadata attached to the credential.



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time

vault\_id: string

Identifier of the vault this credential belongs to.

display\_name: optional string or null

Human-readable name for the credential.

Update a Credential

cURL

```
curl https://api.anthropic.com/v1/vaults/$VAULT_ID/credentials/$CREDENTIAL_ID \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "display_name": "Example credential",
          "metadata": {
            "environment": "production"
          }
        }'
```

Response 200



```
{
  "id": "vcrd_011CZkZEMt8gZan2iYPQfSkw",
  "archived_at": null,
  "auth": {
    "mcp_server_url": "https://example-server.modelcontextprotocol.io/sse",
    "type": "static_bearer"
  },
  "created_at": "2026-03-15T10:00:00Z",
  "metadata": {
    "environment": "production"
  },
  "type": "vault_credential",
  "updated_at": "2026-03-15T10:00:00Z",
  "vault_id": "vlt_011CZkZDLs7fYzm1hXNPeRjv",
  "display_name": "Example credential"
}
```

##### Response examples

Response 200



```
{
  "id": "vcrd_011CZkZEMt8gZan2iYPQfSkw",
  "archived_at": null,
  "auth": {
    "mcp_server_url": "https://example-server.modelcontextprotocol.io/sse",
    "type": "static_bearer"
  },
  "created_at": "2026-03-15T10:00:00Z",
  "metadata": {
    "environment": "production"
  },
  "type": "vault_credential",
  "updated_at": "2026-03-15T10:00:00Z",
  "vault_id": "vlt_011CZkZDLs7fYzm1hXNPeRjv",
  "display_name": "Example credential"
}
```

Update a Credential/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fvaults%2Fcredentials%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
