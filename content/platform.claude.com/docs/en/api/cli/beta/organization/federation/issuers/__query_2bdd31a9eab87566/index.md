# Issuers

API versionAPI version: 2023-06-01

LanguageLanguage: CLI

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers).

##### Endpoints

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers/create?version=2023-06-01)

$ ant beta:organization:federation:issuers create

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers/list?version=2023-06-01)

$ ant beta:organization:federation:issuers list

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers/retrieve?version=2023-06-01)

$ ant beta:organization:federation:issuers retrieve

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers/update?version=2023-06-01)

$ ant beta:organization:federation:issuers update

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers/archive?version=2023-06-01)

$ ant beta:organization:federation:issuers archive

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### Models



beta\_federation\_issuer: object{ type: "federation\_issuer", id, archived\_at, 12 more }

Registered external OIDC identity provider.

Records an external IdP the organization trusts for the RFC 7523
jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly.

type: "federation\_issuer"

id: string

Tagged ID of the federation issuer.



archived\_at: string

If set, all rules referencing this issuer reject token exchange.

formatdate-time

archived\_by\_actor\_id: string

Tagged ID (`user_`/`svac_`) of the actor that archived this issuer.

check\_jti: boolean

Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.



created\_at: string

When this issuer was created.

formatdate-time

created\_by\_actor\_id: string

Tagged ID (`user_`/`svac_`) of the actor that created this issuer.

issuer\_url: string

The `iss` claim value. Incoming JWTs must match exactly.



jwks: [BetaJWKSDiscovery](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers?version=2023-06-01) or [BetaJWKSExplicitURL](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers?version=2023-06-01) or [BetaJWKSInline](https://platform.claude.com/docs/en/api/cli/beta/organization/federation/issuers?version=2023-06-01)

How signing keys are obtained for signature verification.

One of the following:



beta\_jwks\_discovery: object{ type: "discovery", ca\_cert\_pem, discovery\_base }

JWKS via the issuer's OIDC discovery document.

type: "discovery"



ca\_cert\_pem: optional string

Optional custom CA (PEM) for TLS verification of the JWKS fetch.

maxLength8192

discovery\_base: optional string

Set when the discovery URL differs from `issuer_url`.



beta\_jwks\_explicit\_url: object{ type: "explicit\_url", url, ca\_cert\_pem }

JWKS fetched from a fixed endpoint.

type: "explicit\_url"



url: string

JWKS endpoint.

minLength1



ca\_cert\_pem: optional string

Optional custom CA (PEM) for TLS verification of the JWKS fetch.

maxLength8192



beta\_jwks\_inline: object{ type: "inline", keys }

JWKS supplied directly; no network fetch.

type: "inline"



keys: array of map[unknown]

Inline JWK objects.

minItems1



jwks\_polling\_disabled\_at: string

If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. An OAuth caller cannot send this when the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`; use a Console session.

formatdate-time

max\_jwt\_lifetime\_seconds: number

Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

name: string

Admin-chosen slug identifier.



poll\_status: object{ consecutive\_failures, last\_fetched\_at, next\_poll\_at }

Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet.

consecutive\_failures: number

Consecutive fetch failures since the last success.



last\_fetched\_at: string

When the last successful fetch completed.

formatdate-time



next\_poll\_at: string

When the next fetch is scheduled. Null if paused.

formatdate-time



updated\_at: string

When this issuer was last updated.

formatdate-time

updated\_by\_actor\_id: string

Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer.



beta\_federation\_issuer\_poll\_status: object{ consecutive\_failures, last\_fetched\_at, next\_poll\_at }

Status of automatic JWKS polling for a federation issuer.

Anthropic periodically fetches the issuer's signing keys in the
background. These fields summarize the most recent fetches so the
health of the JWKS endpoint can be monitored.

consecutive\_failures: number

Consecutive fetch failures since the last success.



last\_fetched\_at: string

When the last successful fetch completed.

formatdate-time



next\_poll\_at: string

When the next fetch is scheduled. Null if paused.

formatdate-time



beta\_jwks\_discovery: object{ type: "discovery", ca\_cert\_pem, discovery\_base }

JWKS via the issuer's OIDC discovery document.

type: "discovery"



ca\_cert\_pem: optional string

Optional custom CA (PEM) for TLS verification of the JWKS fetch.

maxLength8192

discovery\_base: optional string

Set when the discovery URL differs from `issuer_url`.



beta\_jwks\_explicit\_url: object{ type: "explicit\_url", url, ca\_cert\_pem }

JWKS fetched from a fixed endpoint.

type: "explicit\_url"



url: string

JWKS endpoint.

minLength1



ca\_cert\_pem: optional string

Optional custom CA (PEM) for TLS verification of the JWKS fetch.

maxLength8192



beta\_jwks\_inline: object{ type: "inline", keys }

JWKS supplied directly; no network fetch.

type: "inline"



keys: array of map[unknown]

Inline JWK objects.

minItems1

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Ffederation%2Fissuers+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
