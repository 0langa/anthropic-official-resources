# Credentials

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials).

##### Endpoints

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

##### Models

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



BetaManagedAgentsCredentialNetworkingParams = [BetaManagedAgentsUnrestrictedCredentialNetworkingParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsLimitedCredentialNetworkingParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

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



BetaManagedAgentsCredentialValidationStatus = "valid" or "invalid" or "unknown"

Overall verdict of a credential validation probe.

One of the following:

"valid"

The credential successfully authenticated against its MCP server.

"invalid"

The probe reached the MCP server and the server rejected the credential, or no access token is stored. A refresh, if one was tried, didn't recover it. Usually the end user needs to authorize again.

"unknown"

The probe couldn't tell whether the credential works, for example because of a network error or because a refresh succeeded but the new access token wasn't tested. Validate the credential again to find out.



BetaManagedAgentsDeletedCredential object{ type: "vault\_credential\_deleted", id }

Confirmation of a deleted credential.

type: "vault\_credential\_deleted"

id: string

The unique ID of the deleted credential (`vcrd_...`).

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

BetaManagedAgentsEnvironmentVariableCreateParams object{ type: "environment\_variable", networking, secret\_name, 2 more }

Parameters for creating an environment variable credential.

type: "environment\_variable"



networking: [BetaManagedAgentsCredentialNetworkingParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

Outbound hosts the secret value is substituted on.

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

secret\_name: string

Name of the environment variable. Immutable after create.

minLength1

maxLength255



secret\_value: string

The secret to substitute into the agent's outbound requests. It's write-only and never returned in responses.

minLength1

maxLength4096



injection\_location: optional [BetaManagedAgentsInjectionLocationParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { body, header }

Where in the outbound request the secret value may be substituted.

body: optional boolean

Substitute when the placeholder appears in the request body.

header: optional boolean

Substitute when the placeholder appears in a request header value.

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

BetaManagedAgentsInjectionLocationParams object{ body, header }

Where in the outbound request the secret value may be substituted.

body: optional boolean

Substitute when the placeholder appears in the request body.

header: optional boolean

Substitute when the placeholder appears in a request header value.



BetaManagedAgentsInjectionLocationResponse object{ body, header }

Where in the outbound request the secret value is substituted.

body: boolean

Whether the placeholder is substituted in the request body.

header: boolean

Whether the placeholder is substituted in request header values.



BetaManagedAgentsInjectionLocationUpdateParams object{ body, header }

Changes which parts of an outbound request the secret is substituted into. A location you leave out keeps its current setting.

After the change, at least one location must be enabled.

See [Authenticate with vaults](https://platform.claude.com/docs/en/managed-agents/vaults) to learn more about injection locations.

body: optional boolean

Substitute when the placeholder appears in the request body.

header: optional boolean

Substitute when the placeholder appears in a request header value.



BetaManagedAgentsLimitedCredentialNetworkingParams object{ type: "limited", allowed\_hosts }

Substitute the secret only on requests to the listed hosts.

type: "limited"



allowed\_hosts: array of string

The destination hosts of the outbound requests that the credential's secret is substituted into.

Each entry is a bare hostname (`api.example.com`), an IPv4 address (`192.0.2.1`), or a `*.` wildcard (`*.example.com`). URLs, ports, paths, and IPv6 addresses aren't accepted. The list can have up to 16 entries.



BetaManagedAgentsLimitedCredentialNetworkingResponse object{ type: "limited", allowed\_hosts }

The secret is substituted only on requests to the listed hosts.

type: "limited"



allowed\_hosts: array of string

The destination hosts of the outbound requests that the credential's secret is substituted into.

An entry matches the request host exactly. An entry such as `*.example.com` matches any subdomain of `example.com` but not `example.com` itself.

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

BetaManagedAgentsMCPOAuthCreateParams object{ type: "mcp\_oauth", access\_token, mcp\_server\_url, 2 more }

Parameters for creating an MCP OAuth credential.

type: "mcp\_oauth"



access\_token: string

The OAuth access token to send to the MCP server.

minLength1

maxLength8192



mcp\_server\_url: string

URL of the MCP server this credential authenticates against.

minLength1

maxLength2047



expires\_at: optional string or null

When `access_token` expires, in RFC 3339.

Must be in the future.

formatdate-time



refresh: optional [BetaManagedAgentsMCPOAuthRefreshParams](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { client\_id, refresh\_token, token\_endpoint, 3 more } or null

Refresh token configuration, if the credential supports token refresh.



client\_id: string

The OAuth client ID to use when refreshing the access token. It can't be changed after the credential is created.

minLength1

maxLength1024



refresh\_token: string

The OAuth refresh token that the API uses to get a new access token when the current one expires.

minLength1

maxLength8192



token\_endpoint: string

Token endpoint URL used to refresh the access token.

minLength1

maxLength2047



token\_endpoint\_auth: [BetaManagedAgentsTokenEndpointAuthNoneParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthBasicParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthPostParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

One of the following:



BetaManagedAgentsTokenEndpointAuthNoneParam object{ type: "none" }

Token endpoint requires no client authentication.

type: "none"



BetaManagedAgentsTokenEndpointAuthBasicParam object{ type: "client\_secret\_basic", client\_secret }

Token endpoint uses HTTP Basic authentication with client credentials.

type: "client\_secret\_basic"



client\_secret: string

The OAuth client secret, sent to `token_endpoint` with HTTP Basic authentication.

minLength1

maxLength512



BetaManagedAgentsTokenEndpointAuthPostParam object{ type: "client\_secret\_post", client\_secret }

Token endpoint uses POST body authentication with client credentials.

type: "client\_secret\_post"



client\_secret: string

The OAuth client secret, sent to `token_endpoint` in the POST body.

minLength1

maxLength512



resource: optional string or null

OAuth resource indicator.

minLength1

maxLength2047



scope: optional string or null

OAuth scope for the refresh request.

minLength1

maxLength8192



BetaManagedAgentsMCPOAuthRefreshParams object{ client\_id, refresh\_token, token\_endpoint, 3 more }

OAuth refresh token parameters for creating a credential with refresh support.



client\_id: string

The OAuth client ID to use when refreshing the access token. It can't be changed after the credential is created.

minLength1

maxLength1024



refresh\_token: string

The OAuth refresh token that the API uses to get a new access token when the current one expires.

minLength1

maxLength8192



token\_endpoint: string

Token endpoint URL used to refresh the access token.

minLength1

maxLength2047



token\_endpoint\_auth: [BetaManagedAgentsTokenEndpointAuthNoneParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthBasicParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) or [BetaManagedAgentsTokenEndpointAuthPostParam](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01)

One of the following:



BetaManagedAgentsTokenEndpointAuthNoneParam object{ type: "none" }

Token endpoint requires no client authentication.

type: "none"



BetaManagedAgentsTokenEndpointAuthBasicParam object{ type: "client\_secret\_basic", client\_secret }

Token endpoint uses HTTP Basic authentication with client credentials.

type: "client\_secret\_basic"



client\_secret: string

The OAuth client secret, sent to `token_endpoint` with HTTP Basic authentication.

minLength1

maxLength512



BetaManagedAgentsTokenEndpointAuthPostParam object{ type: "client\_secret\_post", client\_secret }

Token endpoint uses POST body authentication with client credentials.

type: "client\_secret\_post"



client\_secret: string

The OAuth client secret, sent to `token_endpoint` in the POST body.

minLength1

maxLength512



resource: optional string or null

OAuth resource indicator.

minLength1

maxLength2047



scope: optional string or null

OAuth scope for the refresh request.

minLength1

maxLength8192



BetaManagedAgentsMCPOAuthRefreshResponse object{ client\_id, token\_endpoint, token\_endpoint\_auth, 2 more }

OAuth refresh token configuration returned in credential responses.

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

BetaManagedAgentsMCPOAuthRefreshUpdateParams object{ refresh\_token, scope, token\_endpoint\_auth }

Parameters for updating OAuth refresh token configuration.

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

BetaManagedAgentsMCPProbe object{ http\_response, method }

The failing step of an MCP validation probe.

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

BetaManagedAgentsRefreshHTTPResponse object{ body, body\_truncated, content\_type, status\_code }

An HTTP response captured during a credential validation probe.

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



BetaManagedAgentsRefreshObject object{ http\_response, status }

Outcome of a refresh-token exchange attempted during credential validation.



http\_response: [BetaManagedAgentsRefreshHTTPResponse](https://platform.claude.com/docs/en/api/http/beta/vaults/credentials?version=2023-06-01) { body, body\_truncated, content\_type, status\_code } or null

The captured HTTP error response from the token endpoint. Populated only when `status` is `failed`.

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



status: "succeeded" or "failed" or "connect\_error" or "no\_refresh\_token"

Outcome of the refresh attempt.

One of the following:

"succeeded"

The token endpoint returned a new access token.

"failed"

The token endpoint returned an error response. See `http_response` for detail.

"connect\_error"

The token endpoint could not be reached (DNS, TLS, or connection error).

"no\_refresh\_token"

No refresh token is stored for the credential, so no exchange was attempted.



BetaManagedAgentsStaticBearerAuthResponse object{ type: "static\_bearer", mcp\_server\_url }

Static bearer token credential details for an MCP server.

type: "static\_bearer"

mcp\_server\_url: string

URL of the MCP server this credential authenticates against.



BetaManagedAgentsStaticBearerCreateParams object{ type: "static\_bearer", token, mcp\_server\_url }

Parameters for creating a static bearer token credential.

type: "static\_bearer"



token: string

The static bearer token to send to the MCP server, such as an API key or personal access token.

minLength1

maxLength8192



mcp\_server\_url: string

URL of the MCP server this credential authenticates against.

minLength1

maxLength2047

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

BetaManagedAgentsTokenEndpointAuthBasicParam object{ type: "client\_secret\_basic", client\_secret }

Token endpoint uses HTTP Basic authentication with client credentials.

type: "client\_secret\_basic"



client\_secret: string

The OAuth client secret, sent to `token_endpoint` with HTTP Basic authentication.

minLength1

maxLength512



BetaManagedAgentsTokenEndpointAuthBasicResponse object{ type: "client\_secret\_basic" }

Token endpoint uses HTTP Basic authentication with client credentials.

type: "client\_secret\_basic"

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

BetaManagedAgentsTokenEndpointAuthNoneParam object{ type: "none" }

Token endpoint requires no client authentication.

type: "none"



BetaManagedAgentsTokenEndpointAuthNoneResponse object{ type: "none" }

Token endpoint requires no client authentication.

type: "none"



BetaManagedAgentsTokenEndpointAuthPostParam object{ type: "client\_secret\_post", client\_secret }

Token endpoint uses POST body authentication with client credentials.

type: "client\_secret\_post"



client\_secret: string

The OAuth client secret, sent to `token_endpoint` in the POST body.

minLength1

maxLength512



BetaManagedAgentsTokenEndpointAuthPostResponse object{ type: "client\_secret\_post" }

Token endpoint uses POST body authentication with client credentials.

type: "client\_secret\_post"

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

BetaManagedAgentsUnrestrictedCredentialNetworkingParams object{ type: "unrestricted" }

Substitute the secret on any host the session's Environment network policy permits egress to. The Environment's network policy is the only boundary on where the secret can reach.

type: "unrestricted"



BetaManagedAgentsUnrestrictedCredentialNetworkingResponse object{ type: "unrestricted" }

The secret is substituted on any host the session's Environment network policy permits egress to.

type: "unrestricted"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fvaults%2Fcredentials+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
