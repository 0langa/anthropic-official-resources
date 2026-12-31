# Tunnel Certificates

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/mcp_tunnels/tunnel_certificates).



This resource is not implemented in the Go SDK, but it is available in the following languages: [HTTP](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates?version=2023-06-01). The HTTP reference is shown below.

##### Endpoints

##### [Create Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/create?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [List Tunnel Certificates](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/list?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Get Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/retrieve?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels/{tunnel\_id}/certificates/{certificate\_id}

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Archive Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates/archive?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/certificates/{certificate\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### Models



BetaOrganizationTunnelCertificate object{ type: "tunnel\_certificate", id, archived\_at, 4 more }



type: "tunnel\_certificate"

Object type. Always `tunnel_certificate` for Tunnel Certificates.

defaulttunnel\_certificate

id: string

ID of the Tunnel Certificate.



archived\_at: string or null

RFC 3339 datetime string indicating when the certificate was archived, or
`null` if it is not archived.

formatdate-time



created\_at: string

RFC 3339 datetime string indicating when the certificate was registered.

formatdate-time



expires\_at: string or null

RFC 3339 datetime string indicating when the certificate expires, or
`null` if it does not expire.

formatdate-time

fingerprint: string

The certificate's SHA-256 fingerprint, as a lowercase hex string.

tunnel\_id: string

ID of the Tunnel this certificate is registered against.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fmcp_tunnels%2Ftunnel_certificates+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
