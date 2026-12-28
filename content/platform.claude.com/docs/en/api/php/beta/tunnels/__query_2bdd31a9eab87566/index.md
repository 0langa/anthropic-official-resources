# Tunnels

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/tunnels).

##### Endpoints

##### [Create Tunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels/create?version=2023-06-01)

$client->beta->tunnels->create(?string displayName, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaTunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01)

POST/v1/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels/retrieve?version=2023-06-01)

$client->beta->tunnels->retrieve(string tunnelID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaTunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnels](https://platform.claude.com/docs/en/api/php/beta/tunnels/list?version=2023-06-01)

$client->beta->tunnels->list(?bool includeArchived, ?int limit, ?string page, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): PageCursor<[BetaTunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01)>

GET/v1/tunnels

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels/archive?version=2023-06-01)

$client->beta->tunnels->archive(string tunnelID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaTunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Reveal Tunnel Token](https://platform.claude.com/docs/en/api/php/beta/tunnels/reveal_token?version=2023-06-01)

$client->beta->tunnels->revealToken(string tunnelID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaTunnelToken](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/reveal\_token

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Rotate Tunnel Token](https://platform.claude.com/docs/en/api/php/beta/tunnels/rotate_token?version=2023-06-01)

$client->beta->tunnels->rotateToken(string tunnelID, ?string reason, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [BetaTunnelToken](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/rotate\_token

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### Models



class [BetaTunnel](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01) { $type = 'tunnel'; $id; $archivedAt; /\* 3 more \*/ }

"tunnel" type

string id

Unique identifier for the tunnel, prefixed with `tnl_`.

?\Datetime archivedAt

RFC 3339 datetime string indicating when the tunnel was archived. Null if it is not archived.

\Datetime createdAt

RFC 3339 datetime string indicating when the tunnel was created.

?string displayName

Human-readable name for the tunnel (1-255 characters). Null if unset.

string domain

Anthropic-assigned hostname for the tunnel. MCP server URLs whose host is a subdomain of this value are routed through the tunnel. Globally unique and never reused, even after the tunnel is archived.



class [BetaTunnelToken](https://platform.claude.com/docs/en/api/php/beta/tunnels?version=2023-06-01) { $type = 'tunnel\_token'; $id; $tunnelToken; }

"tunnel\_token" type

string id

Stable identifier for the current token value. Changes when the token is rotated.

string tunnelToken

The connector token used to run the tunnel. Treat as a credential.

#### Tunnels[Certificates](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates?version=2023-06-01)

##### [Create Tunnel Certificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates/create?version=2023-06-01)

$client->beta->tunnels->certificates->create(string tunnelID, string caCertificatePEM, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [TunnelCertificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Get Tunnel Certificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates/retrieve?version=2023-06-01)

$client->beta->tunnels->certificates->retrieve(string certificateID, string tunnelID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [TunnelCertificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates?version=2023-06-01)

GET/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [List Tunnel Certificates](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates/list?version=2023-06-01)

$client->beta->tunnels->certificates->list(string tunnelID, ?bool includeArchived, ?int limit, ?string page, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): PageCursor<[TunnelCertificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates?version=2023-06-01)>

GET/v1/tunnels/{tunnel\_id}/certificates

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

##### [Archive Tunnel Certificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates/archive?version=2023-06-01)

$client->beta->tunnels->certificates->archive(string certificateID, string tunnelID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [TunnelCertificate](https://platform.claude.com/docs/en/api/php/beta/tunnels/certificates?version=2023-06-01)

POST/v1/tunnels/{tunnel\_id}/certificates/{certificate\_id}/archive

Requires `anthropic-beta: mcp-tunnels-2026-06-22`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

The Tunnels API is in research preview. It requires the `anthropic-beta: mcp-tunnels-2026-06-22` header and may change without a deprecation period. It supersedes the Admin API endpoints at `/v1/organizations/tunnels`, which remain available during a migration window.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Ftunnels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
