# Certificates

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates).

##### Endpoints

##### [Create Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/create?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/retrieve?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnel Certificates](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/list?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel Certificate](https://platform.claude.com/docs/en/api/http/beta/tunnels/certificates/archive?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### Models



BetaTunnelCertificate object{ type: "tunnel\_certificate", id, archived\_at, 4 more }

A CA certificate attached to a tunnel.

type: "tunnel\_certificate"

id: string

Unique identifier for the certificate, prefixed with `tcrt_`.



archived\_at: string or null

RFC 3339 datetime string indicating when the certificate was archived. Null if it is still in the trusted set.

formatdate-time



created\_at: string

RFC 3339 datetime string indicating when the certificate was registered.

formatdate-time



expires\_at: string or null

RFC 3339 datetime string indicating when the certificate expires, or `null` if it does not expire.

formatdate-time

fingerprint: string

Lowercase hex SHA-256 fingerprint of the certificate's DER encoding.

tunnel\_id: string

ID of the tunnel the certificate is registered against.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Ftunnels%2Fcertificates+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
