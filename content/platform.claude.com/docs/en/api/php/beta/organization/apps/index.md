---
title: Apps
url: https://platform.claude.com/docs/en/api/php/beta/organization/apps
---

# Apps

## Apps › Project Tag Keys

### List Project Tag Keys

`$client->beta->organization->apps->projectTagKeys->list(?bool includeArchived, ?int limit, ?string page, ?list<AnthropicBeta> betas): PageCursor<BetaProjectTagKey>`

**GET** `/v1/organizations/apps/project_tag_keys`

List the organization's tag keys, newest first.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#before-you-begin).

#### Parameters

- `includeArchived?: optional bool` (query parameter)

  Whether to include archived tag keys. Defaults to `false`.

  default: false

- `limit?: optional int` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  default: 20

- `page?: optional string` (query parameter)

  Cursor from the previous response's `next_page`. Send it with the same `include_archived` as that request. Otherwise, the request returns `400`.

- `betas?: optional list<AnthropicBeta>` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

#### Returns

- `class BetaProjectTagKey`

  - `"project_tag_key" type`

    Object type. Always `project_tag_key`.

  - `string id`

    ID of the tag key (prefixed `tkey_`).

  - `bool allowAnyValue`

    Whether a project can be given a value that is not on the key's list. If `true`, it can be given any valid value except the key's archived listed values. If `false`, it can be given only the key's active listed values.

  - `bool allowOnChatsAndSessions`

    Whether the tag key is also allowed on chats and sessions. Always `false` while the key is archived.

  - `?\Datetime archivedAt`

    RFC 3339 datetime at which the tag key was archived, or `null` while it is active.

  - `\Datetime createdAt`

    RFC 3339 datetime at which the tag key was created.

  - `string key`

    The key's name, as it appears in a project's `tags`.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=php).

- `SandboxEgressRestrictedException` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Beta\AnthropicBeta;
use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$page = $client->beta->organization->apps->projectTagKeys->list(
  includeArchived: true,
  limit: 1,
  page: 'page',
  betas: [AnthropicBeta::COMPUTER_USE_2024_10_22],
);

var_dump($page);
```

##### Response (200)

```json
{
  "data": [
    {
      "id": "id",
      "allow_any_value": true,
      "allow_on_chats_and_sessions": true,
      "archived_at": "2019-12-27T18:11:19.117Z",
      "created_at": "2019-12-27T18:11:19.117Z",
      "key": "key",
      "type": "project_tag_key"
    }
  ],
  "next_page": "next_page"
}
```

### Get Project Tag Key

`$client->beta->organization->apps->projectTagKeys->retrieve(string projectTagKeyID, ?list<AnthropicBeta> betas): BetaProjectTagKey`

**GET** `/v1/organizations/apps/project_tag_keys/{project_tag_key_id}`

Retrieve a tag key, archived or not.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#before-you-begin).

#### Parameters

- `projectTagKeyID: string` (path parameter)

  ID of the tag key (prefixed `tkey_`).

- `betas?: optional list<AnthropicBeta>` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

#### Returns

- `class BetaProjectTagKey`

  - `"project_tag_key" type`

    Object type. Always `project_tag_key`.

  - `string id`

    ID of the tag key (prefixed `tkey_`).

  - `bool allowAnyValue`

    Whether a project can be given a value that is not on the key's list. If `true`, it can be given any valid value except the key's archived listed values. If `false`, it can be given only the key's active listed values.

  - `bool allowOnChatsAndSessions`

    Whether the tag key is also allowed on chats and sessions. Always `false` while the key is archived.

  - `?\Datetime archivedAt`

    RFC 3339 datetime at which the tag key was archived, or `null` while it is active.

  - `\Datetime createdAt`

    RFC 3339 datetime at which the tag key was created.

  - `string key`

    The key's name, as it appears in a project's `tags`.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=php).

- `SandboxEgressRestrictedException` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Beta\AnthropicBeta;
use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$betaProjectTagKey = $client
  ->beta
  ->organization
  ->apps
  ->projectTagKeys
  ->retrieve(
    'project_tag_key_id',
    betas: [AnthropicBeta::COMPUTER_USE_2024_10_22],
  )
;

var_dump($betaProjectTagKey);
```

##### Response (200)

```json
{
  "id": "id",
  "allow_any_value": true,
  "allow_on_chats_and_sessions": true,
  "archived_at": "2019-12-27T18:11:19.117Z",
  "created_at": "2019-12-27T18:11:19.117Z",
  "key": "key",
  "type": "project_tag_key"
}
```

## Apps › Project Tag Keys › Values

### List Project Tag Values

`$client->beta->organization->apps->projectTagKeys->values->list(string projectTagKeyID, ?bool includeArchived, ?int limit, ?string page, ?string prefix, ?list<AnthropicBeta> betas): PageCursor<BetaProjectTagValue>`

**GET** `/v1/organizations/apps/project_tag_keys/{project_tag_key_id}/values`

List the values on a tag key's list, ordered by their lower-case form.

If the key's `allow_any_value` is `true`, the request returns a `400` with error code `tag_key_not_list`, even if the key still has a list from before it was switched to allow any value.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#before-you-begin).

#### Parameters

- `projectTagKeyID: string` (path parameter)

  ID of the tag key (prefixed `tkey_`).

- `includeArchived?: optional bool` (query parameter)

  Whether to include archived values. Defaults to `false`.

  default: false

- `limit?: optional int` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `100`.

  default: 20

- `page?: optional string` (query parameter)

  Cursor from the previous response's `next_page`. Send it with the same `include_archived` and `prefix` as that request. Otherwise, the request returns `400`.

- `prefix?: optional string` (query parameter)

  Only return values that begin with this text, ignoring letter case. Must be 1 to 256 characters.

- `betas?: optional list<AnthropicBeta>` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

#### Returns

- `class BetaProjectTagValue`

  - `"project_tag_value" type`

    Object type. Always `project_tag_value`.

  - `?\Datetime archivedAt`

    RFC 3339 datetime at which the value was archived, or `null` while it is active.

  - `\Datetime createdAt`

    RFC 3339 datetime at which the tag key first had this value, whether it was added to the list or set on a project.

  - `string projectTagKeyID`

    ID of the tag key the value belongs to (prefixed `tkey_`).

  - `string value`

    The value's text. Unique within its tag key and matched exactly, including letter case.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=php).

- `BetaTagKeyNotListException` (HTTP status 400, error code `tag_key_not_list`)

  The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

- `SandboxEgressRestrictedException` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Beta\AnthropicBeta;
use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$page = $client->beta->organization->apps->projectTagKeys->values->list(
  'project_tag_key_id',
  includeArchived: true,
  limit: 1,
  page: 'page',
  prefix: 'x',
  betas: [AnthropicBeta::COMPUTER_USE_2024_10_22],
);

var_dump($page);
```

##### Response (200)

```json
{
  "data": [
    {
      "archived_at": "2019-12-27T18:11:19.117Z",
      "created_at": "2019-12-27T18:11:19.117Z",
      "project_tag_key_id": "project_tag_key_id",
      "type": "project_tag_value",
      "value": "value"
    }
  ],
  "next_page": "next_page"
}
```

### Add Project Tag Value

`$client->beta->organization->apps->projectTagKeys->values->create(string projectTagKeyID, string value, ?list<AnthropicBeta> betas): BetaProjectTagValue`

**POST** `/v1/organizations/apps/project_tag_keys/{project_tag_key_id}/values`

Add a value to a tag key's list. A value that's already on the list is returned unchanged. If it's archived, it stays archived, so check `archived_at` in the response.

If the key's `allow_any_value` is `true`, the request returns a `400` with error code `tag_key_not_list`. If the key is archived, it returns a `400` with error code `tag_key_archived`.

**Accepted credentials:** an organization-level Admin API key with the `write:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#before-you-begin).

A write that returns `503` may have applied. Retrying it is safe.

#### Parameters

- `projectTagKeyID: string` (path parameter)

  ID of the tag key (prefixed `tkey_`).

- `value: string`

  The value to add, 1 to 256 characters. A value that's already on the list, compared exactly and case-sensitively, is returned unchanged. If it's archived, it stays archived, so check `archived_at` in the response.

- `betas?: optional list<AnthropicBeta>` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

#### Returns

- `class BetaProjectTagValue`

  - `"project_tag_value" type`

    Object type. Always `project_tag_value`.

  - `?\Datetime archivedAt`

    RFC 3339 datetime at which the value was archived, or `null` while it is active.

  - `\Datetime createdAt`

    RFC 3339 datetime at which the tag key first had this value, whether it was added to the list or set on a project.

  - `string projectTagKeyID`

    ID of the tag key the value belongs to (prefixed `tkey_`).

  - `string value`

    The value's text. Unique within its tag key and matched exactly, including letter case.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=php).

- `BetaInvalidTagValueException` (HTTP status 400, error code `invalid_tag_value`)

  A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value.

- `BetaTagKeyArchivedException` (HTTP status 400, error code `tag_key_archived`)

  The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged.

- `BetaTagKeyNotListException` (HTTP status 400, error code `tag_key_not_list`)

  The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

- `BetaTooManyListedTagValuesException` (HTTP status 400, error code `too_many_listed_tag_values`)

  The tag key already has the maximum number of active values on its list. Archive values in claude.ai's settings first.

- `SandboxEgressRestrictedException` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Beta\AnthropicBeta;
use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$betaProjectTagValue = $client
  ->beta
  ->organization
  ->apps
  ->projectTagKeys
  ->values
  ->create(
    'project_tag_key_id',
    value: 'x',
    betas: [AnthropicBeta::COMPUTER_USE_2024_10_22],
  )
;

var_dump($betaProjectTagValue);
```

##### Response (200)

```json
{
  "archived_at": "2019-12-27T18:11:19.117Z",
  "created_at": "2019-12-27T18:11:19.117Z",
  "project_tag_key_id": "project_tag_key_id",
  "type": "project_tag_value",
  "value": "value"
}
```

## Apps › Projects › Tags

### Get Project Tags

`$client->beta->organization->apps->projects->tags->retrieve(string claudeProjectID, ?list<AnthropicBeta> betas): BetaProjectTags`

**GET** `/v1/organizations/apps/projects/{claude_project_id}/tags`

Retrieve a project's tags.

Not every project can have tags. See [Which projects can have tags](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#which-projects-can-have-tags).

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#before-you-begin).

#### Parameters

- `claudeProjectID: string` (path parameter)

  ID of the project. Treat it as an opaque string. These endpoints don't list projects. To get the ID, see [Find a project's ID](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#find-a-projects-id).

- `betas?: optional list<AnthropicBeta>` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

#### Returns

- `class BetaProjectTags`

  - `"project_tags" type`

    Object type. Always `project_tags`.

  - `string claudeProjectID`

    The project's ID. Treat it as an opaque string.

  - `array<string,string> tags`

    The project's tags. Each name is a tag key's `key`, and each value is the project's value for that key. Archived keys are included. A key with no value is absent, and the object is empty when the project has no tags.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=php).

- `SandboxEgressRestrictedException` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Beta\AnthropicBeta;
use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$betaProjectTags = $client->beta->organization->apps->projects->tags->retrieve(
  'claude_project_id',
  betas: [AnthropicBeta::COMPUTER_USE_2024_10_22],
);

var_dump($betaProjectTags);
```

##### Response (200)

```json
{
  "claude_project_id": "claude_project_id",
  "tags": {
    "foo": "string"
  },
  "type": "project_tags"
}
```

### Update Project Tags

`$client->beta->organization->apps->projects->tags->update(string claudeProjectID, array<string,string> tags, ?list<AnthropicBeta> betas): BetaProjectTags`

**POST** `/v1/organizations/apps/projects/{claude_project_id}/tags`

Set or remove a project's tags, merging the changes into the tags it has. Values for keys you don't name are kept.

Not every project can have tags. See [Which projects can have tags](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#which-projects-can-have-tags).

A tag set with an upgraded project's classic ID stays on the classic project and doesn't reach the upgraded project.

On the project that the request names, all of the changes apply, or none do. A project can have values for at most 16 tag keys, archived keys included. The limit applies to the result, so one request can remove a tag and add another.

**Accepted credentials:** an organization-level Admin API key with the `write:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#before-you-begin).

A write that returns `503` may have applied. Retrying it is safe.

#### Parameters

- `claudeProjectID: string` (path parameter)

  ID of the project. Treat it as an opaque string. These endpoints don't list projects. To get the ID, see [Find a project's ID](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=php#find-a-projects-id).

- `tags: array<string,string>`

  Changes to merge into the project's tags, at most 64 tag keys. Each name must match a tag key's `key` exactly, including letter case. A string of 1 to 256 characters sets or replaces the tag key's value, and `null` removes it. Tag keys that you don't name keep their values, and `{}` changes nothing.

- `betas?: optional list<AnthropicBeta>` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

#### Returns

- `class BetaProjectTags`

  - `"project_tags" type`

    Object type. Always `project_tags`.

  - `string claudeProjectID`

    The project's ID. Treat it as an opaque string.

  - `array<string,string> tags`

    The project's tags. Each name is a tag key's `key`, and each value is the project's value for that key. Archived keys are included. A key with no value is absent, and the object is empty when the project has no tags.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=php).

- `BetaInvalidTagValueException` (HTTP status 400, error code `invalid_tag_value`)

  A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value.

- `BetaTagKeyArchivedException` (HTTP status 400, error code `tag_key_archived`)

  The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged.

- `BetaTagValueArchivedException` (HTTP status 400, error code `tag_value_archived`)

  The tag key accepts any value except the archived values on its list, and this is one of them, so only a project that already has it can keep it. Use another value.

- `BetaTagValueNotOnListException` (HTTP status 400, error code `tag_value_not_on_list`)

  The tag key accepts only its active listed values, or the value the project already has. Add the value to the list first; an archived value must be made active again in claude.ai's settings.

- `BetaTooManyUnlistedTagValuesException` (HTTP status 400, error code `too_many_unlisted_tag_values`)

  The tag key accepts any value and has reached its limit of different values that are not on its list. Use a value it has had before, use another tag key, or have an owner switch it to a list in claude.ai's settings and add the value to the list.

- `BetaUnknownTagKeyException` (HTTP status 400, error code `unknown_tag_key`)

  A key in `tags` does not exactly match the name of one of the organization's tag keys (case-sensitive).

- `SandboxEgressRestrictedException` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```php
<?php

require_once dirname(__DIR__).'/vendor/autoload.php';

use Anthropic\Beta\AnthropicBeta;
use Anthropic\Client;

$client = new Client(apiKey: 'my-anthropic-api-key');

$betaProjectTags = $client->beta->organization->apps->projects->tags->update(
  'claude_project_id',
  tags: ['foo' => 'x'],
  betas: [AnthropicBeta::COMPUTER_USE_2024_10_22],
);

var_dump($betaProjectTags);
```

##### Response (200)

```json
{
  "claude_project_id": "claude_project_id",
  "tags": {
    "foo": "string"
  },
  "type": "project_tags"
}
```
