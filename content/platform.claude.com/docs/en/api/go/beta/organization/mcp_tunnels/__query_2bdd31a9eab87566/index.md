# MCP Tunnels

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/mcp_tunnels).



This resource is not implemented in the Go SDK, but it is available in the following languages: [HTTP](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels?version=2023-06-01). The HTTP reference is shown below.

##### Endpoints

##### [List Tunnels](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/list?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Get Tunnel](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/retrieve?version=2023-06-01)

Deprecated

GET/v1/organizations/tunnels/{tunnel\_id}

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Archive Tunnel](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/archive?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Reveal Tunnel Token](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/reveal_token?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/reveal\_token

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### [Rotate Tunnel Token](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/rotate_token?version=2023-06-01)

Deprecated

POST/v1/organizations/tunnels/{tunnel\_id}/rotate\_token

Requires `anthropic-beta: mcp-tunnels-2026-05-19`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

**Deprecated.** This Admin API endpoint is superseded by `/v1/tunnels` on the Claude API and will be removed after a migration window. New integrations should use [`/v1/tunnels`](https://platform.claude.com/docs/en/api/beta/tunnels?version=2023-06-01) with the `anthropic-beta: mcp-tunnels-2026-06-22` header and a WIF token carrying the `workspace:manage_tunnels` scope. Existing integrations continue to work with the `mcp-tunnels-2026-05-19` header and `org:manage_tunnels` scope during the migration window.

##### Models



BetaOrganizationTunnel object{ type: "tunnel", id, archived\_at, 4 more }



type: "tunnel"

Object type. Always `tunnel` for Tunnels.

defaulttunnel

id: string

ID of the Tunnel.



archived\_at: string or null

RFC 3339 datetime string indicating when the Tunnel was archived, or
`null` if it is not archived.

formatdate-time



created\_at: string

RFC 3339 datetime string indicating when the Tunnel was created.

formatdate-time

display\_name: string or null

Human-readable name for the Tunnel (1–255 characters), or `null` if unset.

domain: string

Anthropic-assigned hostname for the Tunnel. MCP server URLs whose host is a
subdomain of this value are routed through the Tunnel. Globally unique and
never reused, even after the Tunnel is archived.

workspace\_id: string or null

ID of the Workspace this Tunnel belongs to. May be `null` for a Tunnel in
the default Workspace. A Tunnel never moves to another Workspace.



BetaOrganizationTunnelToken object{ type: "tunnel\_token", id, tunnel\_token }



type: "tunnel\_token"

Object type. Always `tunnel_token` for Tunnel Tokens.

defaulttunnel\_token

id: string

Stable identifier for the current token value. Changes when the token is
rotated.

tunnel\_token: string

The tunnel's connection token.

#### MCP Tunnels[Tunnel Certificates](https://platform.claude.com/docs/en/api/http/beta/organization/mcp_tunnels/tunnel_certificates?version=2023-06-01)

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fmcp_tunnels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
