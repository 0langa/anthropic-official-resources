# Tunnels

API versionAPI version: 2023-06-01

LanguageLanguage: Python



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/beta/tunnels).

##### Endpoints

##### [Create Tunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels/create?version=2023-06-01)

beta.tunnels.create(\*\*kwargs) -> [BetaTunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels?version=2023-06-01)

POST/v1/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels/retrieve?version=2023-06-01)

beta.tunnels.retrieve(tunnel\_id, \*\*kwargs) -> [BetaTunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnels](https://platform.claude.com/docs/en/api/python/beta/tunnels/list?version=2023-06-01)

beta.tunnels.list(\*\*kwargs) -> SyncPageCursor[[BetaTunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels?version=2023-06-01)]

GET/v1/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels/archive?version=2023-06-01)

beta.tunnels.archive(tunnel\_id, \*\*kwargs) -> [BetaTunnel](https://platform.claude.com/docs/en/api/python/beta/tunnels?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Reveal Tunnel Token](https://platform.claude.com/docs/en/api/python/beta/tunnels/reveal_token?version=2023-06-01)

beta.tunnels.reveal\_token(tunnel\_id, \*\*kwargs) -> [BetaTunnelToken](https://platform.claude.com/docs/en/api/python/beta/tunnels?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/reveal\_token

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Rotate Tunnel Token](https://platform.claude.com/docs/en/api/python/beta/tunnels/rotate_token?version=2023-06-01)

beta.tunnels.rotate\_token(tunnel\_id, \*\*kwargs) -> [BetaTunnelToken](https://platform.claude.com/docs/en/api/python/beta/tunnels?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/rotate\_token

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### Models



class BetaTunnel: type: "tunnel"; id; archived\_at; ... # 3 more

An MCP tunnel.

type: Literal["tunnel"]

id: str

Unique identifier for the tunnel, prefixed with `tnl_`.



archived\_at: Optional[datetime]

RFC 3339 datetime string indicating when the tunnel was archived. Null if it is not archived.

formatdate-time



created\_at: datetime

RFC 3339 datetime string indicating when the tunnel was created.

formatdate-time

display\_name: Optional[str]

Human-readable name for the tunnel (1-255 characters). Null if unset.

domain: str

Anthropic-assigned hostname for the tunnel. MCP server URLs whose host is a subdomain of this value are routed through the tunnel. Globally unique and never reused, even after the tunnel is archived.



class BetaTunnelToken: type: "tunnel\_token"; id; tunnel\_token

A tunnel's connector token.

type: Literal["tunnel\_token"]

id: str

Stable identifier for the current token value. Changes when the token is rotated.

tunnel\_token: str

The connector token used to run the tunnel. Treat as a credential.

#### Tunnels[Certificates](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates?version=2023-06-01)

##### [Create Tunnel Certificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates/create?version=2023-06-01)

beta.tunnels.certificates.create(tunnel\_id, \*\*kwargs) -> [BetaTunnelCertificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel Certificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates/retrieve?version=2023-06-01)

beta.tunnels.certificates.retrieve(certificate\_id, \*\*kwargs) -> [BetaTunnelCertificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnel Certificates](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates/list?version=2023-06-01)

beta.tunnels.certificates.list(tunnel\_id, \*\*kwargs) -> SyncPageCursor[[BetaTunnelCertificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates?version=2023-06-01)]

GET/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel Certificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates/archive?version=2023-06-01)

beta.tunnels.certificates.archive(certificate\_id, \*\*kwargs) -> [BetaTunnelCertificate](https://platform.claude.com/docs/en/api/python/beta/tunnels/certificates?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Fbeta%2Ftunnels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
