# Vaults

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/vaults).

##### Endpoints

##### [Create a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/create?version=2023-06-01)

POST/v1/vaults

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Vaults](https://platform.claude.com/docs/en/api/http/beta/vaults/list?version=2023-06-01)

GET/v1/vaults

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/retrieve?version=2023-06-01)

GET/v1/vaults/{vault\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/update?version=2023-06-01)

POST/v1/vaults/{vault\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/delete?version=2023-06-01)

DELETE/v1/vaults/{vault\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive a Vault](https://platform.claude.com/docs/en/api/http/beta/vaults/archive?version=2023-06-01)

POST/v1/vaults/{vault\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### Models



BetaManagedAgentsDeletedVault object{ type: "vault\_deleted", id }

Confirmation of a deleted vault.

type: "vault\_deleted"

id: string

The unique ID of the deleted vault (`vlt_...`).



BetaManagedAgentsVault object{ type: "vault", id, archived\_at, 4 more }

A vault that stores credentials for use by agents during sessions.

type: "vault"

id: string

The unique ID of the vault (`vlt_...`).



archived\_at: string or null

When the vault was archived. Null if not archived.

formatdate-time



created\_at: string

A timestamp in RFC 3339 format

formatdate-time

display\_name: string

Human-readable name for the vault.

metadata: map[string]

Arbitrary key-value metadata attached to the vault.



updated\_at: string

A timestamp in RFC 3339 format

formatdate-time

#### Vaults[Credentials](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

##### [Create a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/create?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [List Credentials](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/list?version=2023-06-01)

GET/v1/vaults/{vault\_id}/credentials

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Retrieve a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/retrieve?version=2023-06-01)

GET/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Update a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/update?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Delete a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/delete?version=2023-06-01)

DELETE/v1/vaults/{vault\_id}/credentials/{credential\_id}

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Archive a Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/archive?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}/archive

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

##### [Validate an MCP OAuth Credential](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials/mcp_oauth_validate?version=2023-06-01)

POST/v1/vaults/{vault\_id}/credentials/{credential\_id}/mcp\_oauth\_validate

Requires `anthropic-beta: managed-agents-2026-04-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fvaults+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
