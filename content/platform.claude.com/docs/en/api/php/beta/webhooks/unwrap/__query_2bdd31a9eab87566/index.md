# Unwrap

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

$client->beta->webhooks->unwrap(string body, array<string,string | list<string>> headers, ?string secret): [BetaWebhookEvent](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01)

Function

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/webhooks/unwrap).

Verifies the webhook signature from the `webhook-id`, `webhook-timestamp` and `webhook-signature`
headers using your webhook signing key, then parses the payload into an event. Fails if the
signature is missing or invalid.

##### Parameters

body: string

The body of the incoming webhook request, exactly as received: the signature is computed over these bytes.

headers: array<string,string | list<string>>

The HTTP headers of the incoming webhook request. Verification reads `webhook-id`, `webhook-timestamp` and `webhook-signature`.

secret: optional string

The webhook signing key. Defaults to the client's `webhookKey` option.

##### Returns



class [BetaWebhookEvent](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) { $type = 'event'; $id; $createdAt; $data; }

"event" type

Object type. Always `event` for webhook payloads.

string id

Unique event identifier for idempotency.

\Datetime createdAt

RFC 3339 timestamp when the event occurred.

[BetaWebhookEventData](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01) data

Unwrap

PHP

```
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

// Replace these with the raw body and the HTTP headers of the incoming webhook request.
$body = '{"type":"event","id":"whe_0f1e2d3c4b5a69788796a5b4c3d2e1f0","created_at":"2026-03-15T10:00:00Z","data":{"type":"session.status_idled"}}';
$headers = [
  'webhook-id' => 'msg_0123456789',
  'webhook-timestamp' => '1773568800',
  'webhook-signature' => 'v1,ZmFrZS1zaWduYXR1cmU=',
];
$event = $client->beta->webhooks->unwrap($body, $headers);

var_dump($event);
```

Unwrap/

Returns

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Fwebhooks%2Funwrap+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
