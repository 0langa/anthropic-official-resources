# List Credentials

GET/v1/vaults/{vault\_id}/credentials

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/list).

##### Path parameters

vault\_id: string

Identifier of the vault to list credentials for.

##### Query parameters

include\_archived: optional boolean

Whether to include archived credentials in the results. Defaults to `false`.



limit: optional number

Maximum number of credentials to return per page. Defaults to 20, maximum 100.

formatint32

page: optional string

The `next_page` value from a previous [List Credentials](https://platform.claude.com/docs/en/api/beta/vaults/credentials/list?version=2023-06-01) response, to get the next page. Leave it out to get the first page.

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

data: optional array of [BetaManagedAgentsCredential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { type: "vault\_credential", id, archived\_at, 6 more }

The credentials on this page, newest first.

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

client\_id: string

The OAuth client ID used when refreshing the access token.

token\_endpoint: string

Token endpoint URL used to refresh the access token.



token\_endpoint\_auth: [BetaManagedAgentsTokenEndpointAuthNoneResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthBasicResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthPostResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

One of the following:



BetaManagedAgentsTokenEndpointAuthNoneResponse object{ type: "none" }

Token endpoint requires no client authentication.

type: "none"



BetaManagedAgentsTokenEndpointAuthBasicResponse object{ type: "client\_secret\_basic" }

Token endpoint uses HTTP Basic authentication with client credentials.

type: "client\_secret\_basic"



BetaManagedAgentsTokenEndpointAuthPostResponse object{ type: "client\_secret\_post" }

Token endpoint uses POST body authentication with client credentials.

type: "client\_secret\_post"

resource: optional string or null

OAuth resource indicator.

scope: optional string or null

OAuth scope for the refresh request.



BetaManagedAgentsStaticBearerAuthResponse object{ type: "static\_bearer", mcp\_server\_url }

Static bearer token credential details for an MCP server.

type: "static\_bearer"

mcp\_server\_url: string

URL of the MCP server this credential authenticates against.



BetaManagedAgentsEnvironmentVariableAuthResponse object{ type: "environment\_variable", injection\_location, networking, secret\_name }

Environment variable credential details. The secret value is never returned.

type: "environment\_variable"



injection\_location: [BetaManagedAgentsInjectionLocationResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { body, header }

Where in the outbound request the secret value is substituted.

body: boolean

Whether the placeholder is substituted in the request body.

header: boolean

Whether the placeholder is substituted in request header values.



networking: [BetaManagedAgentsUnrestrictedCredentialNetworkingResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsLimitedCredentialNetworkingResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

Outbound hosts the secret value is substituted on.

One of the following:



BetaManagedAgentsUnrestrictedCredentialNetworkingResponse object{ type: "unrestricted" }

The secret is substituted on any host the session's Environment network policy permits egress to.

type: "unrestricted"



BetaManagedAgentsLimitedCredentialNetworkingResponse object{ type: "limited", allowed\_hosts }

The secret is substituted only on requests to the listed hosts.

type: "limited"



allowed\_hosts: array of string

The destination hosts of the outbound requests that the credential's secret is substituted into.

An entry matches the request host exactly. An entry such as `*.example.com` matches any subdomain of `example.com` but not `example.com` itself.

secret\_name: string

Name of the environment variable.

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

next\_page: optional string or null

Pagination token for the next page, or null if no more results.

List Credentials

cURL

```
curl https://api.anthropic.com/v1/vaults/$VAULT_ID/credentials \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: managed-agents-2026-04-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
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
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

##### Response examples

Response 200



```
{
  "data": [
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
  ],
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

List Credentials/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fvaults%2Fcredentials%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
