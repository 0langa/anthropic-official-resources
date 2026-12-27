# Parse Unverified

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

$client->beta->webhooks->parseUnverified(string body): [BetaWebhookEvent](https://platform.claude.com/docs/en/api/php/beta/webhooks?version=2023-06-01)

Function

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/webhooks/parse_unverified).

Parses a webhook payload into an event without verifying its signature. Prefer `unwrap()` unless
you have already verified the signature yourself.

##### Parameters

body: string

The raw JSON body of the incoming webhook request.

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

Parse Unverified

PHP

```
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

// Replace this with the raw body of the incoming webhook request.
$body = '{"type":"event","id":"whe_0f1e2d3c4b5a69788796a5b4c3d2e1f0","created_at":"2026-03-15T10:00:00Z","data":{"type":"session.status_idled"}}';
$event = $client->beta->webhooks->parseUnverified($body);

var_dump($event);
```

Parse Unverified/

Returns

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Fwebhooks%2Fparse_unverified+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
