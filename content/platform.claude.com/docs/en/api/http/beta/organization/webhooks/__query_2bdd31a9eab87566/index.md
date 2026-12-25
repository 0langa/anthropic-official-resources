# Webhooks

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks).

##### Endpoints

##### [Create Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/create?version=2023-06-01)

POST/v1/organizations/webhooks

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization webhook endpoint.

##### [List Organization Webhook Endpoints](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/list?version=2023-06-01)

GET/v1/organizations/webhooks

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's webhook endpoints.

##### [Get Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/retrieve?version=2023-06-01)

GET/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve an organization webhook endpoint by ID.

##### [Update Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/update?version=2023-06-01)

POST/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Update an organization webhook endpoint. Only the fields you send are changed.

##### [Delete Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/delete?version=2023-06-01)

DELETE/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Delete an organization webhook endpoint.

##### [Regenerate Organization Webhook Endpoint Signing Secret](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks/regenerate_signing_secret?version=2023-06-01)

POST/v1/organizations/webhooks/{webhook\_endpoint\_id}/regenerate\_signing\_secret

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Replace an organization webhook endpoint's signing secret. The old secret stops
working immediately. The new secret is returned only in this response.

##### Models



BetaDeletedOrganizationWebhookEndpoint object{ type: "webhook\_endpoint\_deleted", id }

A deleted organization webhook endpoint.



type: "webhook\_endpoint\_deleted"

Always `webhook_endpoint_deleted`.

defaultwebhook\_endpoint\_deleted

id: string

ID of the deleted webhook endpoint.



BetaNewOrganizationWebhookEndpoint object{ id, created\_at, description, 7 more }

A new organization webhook endpoint, with its signing secret.

id: string

ID of the webhook endpoint.



created\_at: string

When the endpoint was created, in RFC 3339 format.

formatdate-time

description: string

Notes about the endpoint. An empty string when none were given.

disabled\_reason: string

Why Anthropic disabled the endpoint automatically. An empty string when the endpoint is enabled, or when you disabled it.



enabled\_events: array of "user\_profile.enforcement\_action\_opened" or "user\_profile.enforcement\_action\_resolved"

The event types delivered to the endpoint.

One of the following:

"user\_profile.enforcement\_action\_opened"

"user\_profile.enforcement\_action\_resolved"

name: string

A short label for the endpoint. An empty string when none was given.

signing\_secret: string

The secret Anthropic signs deliveries to the endpoint with (prefix `whsec_`). No other response returns it, so store it now. To replace it, regenerate the signing secret.



state: [BetaOrganizationWebhookEndpointState](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks?version=2023-06-01)

Whether deliveries are sent to the endpoint.

One of the following:

"disabled"

"enabled"



updated\_at: string

When the endpoint was last changed, in RFC 3339 format.

formatdate-time

url: string

The HTTPS URL that deliveries are sent to.



BetaOrganizationWebhookEndpoint object{ id, created\_at, description, 6 more }

A webhook endpoint that belongs to the organization rather than to one of
its workspaces.

id: string

ID of the webhook endpoint.



created\_at: string

When the endpoint was created, in RFC 3339 format.

formatdate-time

description: string

Notes about the endpoint. An empty string when none were given.

disabled\_reason: string

Why Anthropic disabled the endpoint automatically. An empty string when the endpoint is enabled, or when you disabled it.



enabled\_events: array of "user\_profile.enforcement\_action\_opened" or "user\_profile.enforcement\_action\_resolved"

The event types delivered to the endpoint.

One of the following:

"user\_profile.enforcement\_action\_opened"

"user\_profile.enforcement\_action\_resolved"

name: string

A short label for the endpoint. An empty string when none was given.



state: [BetaOrganizationWebhookEndpointState](https://platform.claude.com/docs/en/api/http/beta/organization/webhooks?version=2023-06-01)

Whether deliveries are sent to the endpoint.

One of the following:

"disabled"

"enabled"



updated\_at: string

When the endpoint was last changed, in RFC 3339 format.

formatdate-time

url: string

The HTTPS URL that deliveries are sent to.



BetaOrganizationWebhookEndpointSigningSecret object{ signing\_secret }

An organization webhook endpoint's new signing secret.

signing\_secret: string

The new signing secret. Deliveries are signed with it from now on, and no other response returns it.



BetaOrganizationWebhookEndpointState = "disabled" or "enabled"

Whether deliveries are sent to an organization webhook endpoint.

One of the following:

"disabled"

"enabled"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fwebhooks+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
