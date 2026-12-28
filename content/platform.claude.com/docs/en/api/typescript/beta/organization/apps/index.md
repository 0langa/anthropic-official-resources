---
title: Apps
url: https://platform.claude.com/docs/en/api/typescript/beta/organization/apps
---

# Apps

## Apps › Project Tag Keys

### List Project Tag Keys

- Signature: `client.beta.organization.apps.projectTagKeys.list(params?: ProjectTagKeyListParams, options?: RequestOptions): PageCursor<BetaProjectTagKey>`
- Endpoint: `GET /v1/organizations/apps/project_tag_keys`
- Beta header: `anthropic-beta: ce-project-tags-2026-10-09`

List the organization's tag keys, newest first.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#before-you-begin).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const betaProjectTagKey of client.beta.organization.apps.projectTagKeys.list()) {
  console.log(betaProjectTagKey.id);
}
```

#### Example response (200)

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

#### Parameters

```ts
// This page declares each type one time, in the first method that uses it.

interface ProjectTagKeyListParams {
  /** Whether to include archived tag keys. Defaults to `false`. */
  include_archived?: boolean; // query parameter
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** Cursor from the previous response's `next_page`. Send it with the same `include_archived` as that request. Otherwise, the request returns `400`. */
  page?: string | null; // query parameter, maxLength: 1024
  /** This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header. */
  betas?: Array<AnthropicBeta>; // header parameter
}
```

#### Returns

```ts
/** One tag key the organization defined in claude.ai. */
interface BetaProjectTagKey {
  /** Object type. Always `project_tag_key`. */
  type: "project_tag_key";
  /** ID of the tag key (prefixed `tkey_`). */
  id: string;
  /** Whether a project can be given a value that is not on the key's list. If `true`, it can be given any valid value except the key's archived listed values. If `false`, it can be given only the key's active listed values. */
  allow_any_value: boolean;
  /** Whether the tag key is also allowed on chats and sessions. Always `false` while the key is archived. */
  allow_on_chats_and_sessions: boolean;
  /** RFC 3339 datetime at which the tag key was archived, or `null` while it is active. */
  archived_at: string | null; // format: date-time
  /** RFC 3339 datetime at which the tag key was created. */
  created_at: string; // format: date-time
  /** The key's name, as it appears in a project's `tags`. */
  key: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Types

```ts
type AnthropicBeta = (string & {}) | "computer-use-2024-10-22" | "computer-use-2025-01-24" | "output-128k-2025-02-19" | "mcp-client-2025-04-04" | "mcp-client-2025-11-20" | "dev-full-thinking-2025-05-14" | "interleaved-thinking-2025-05-14" | "code-execution-2025-05-22" | "context-1m-2025-08-07" | "context-management-2025-06-27" | "model-context-window-exceeded-2025-08-26" | "fast-mode-2026-02-01" | "output-300k-2026-03-24" | "user-profiles-2026-03-24" | "user-profiles-2026-08-18" | "user-profiles-2026-09-04" | "advisor-tool-2026-03-01" | "managed-agents-2026-04-01" | "dreaming-2026-04-21" | "thinking-token-count-2026-05-13" | "server-side-fallback-2026-06-01" | "server-side-fallback-2026-07-01" | "fallback-credit-2026-06-01" | "fallback-credit-2026-07-01" | "agent-memory-2026-07-22" | "mid-conversation-tool-changes-2026-07-01" | "compact-2026-01-12" | "computer-use-2025-11-24" | "mcp-tunnels-2026-06-22" | "structured-outputs-2025-11-13" | "task-budgets-2026-03-13" | "thinking-display-updates-2026-08-18" | "mid-conversation-output-config-2026-07-01" | "thinking-binding-controls-2026-08-01" | "mid-conversation-system-clear-at-2026-08-21" | "compact-2026-09-04" | "inline-tools-2026-09-15" | "mcp-client-2026-09-15" | "ce-plugins-2026-09-01" | "spend-limit-reads-2026-09-26" | "telemetry-destinations-2026-08-11" | "webhooks-2026-10-07" | "admin-user-sign-out-2026-10-08" | "message-threads-2026-08-12" | "analytics-usage-cost-2026-08-24" | "experimental-claude-tag-2026-10-21" | "admin-ip-allowlist-2026-10-22" | "ce-claude-code-managed-settings-2026-10-06" | "ce-connectors-2026-09-16" | "ce-project-tags-2026-10-09" | "efs-2026-10-01" | "google-managed-data-controls-2026-09-01" | "mcp-client-2026-11-21" | "platform-efs-attestation-2026-11-05" | "resumption-2026-10-08" | "thinking-display-titles-2026-12-01" | "user-profiles-billing-2026-10-01";
```

### Get Project Tag Key

- Signature: `client.beta.organization.apps.projectTagKeys.retrieve(projectTagKeyID: string, params?: ProjectTagKeyRetrieveParams, options?: RequestOptions): BetaProjectTagKey`
- Endpoint: `GET /v1/organizations/apps/project_tag_keys/{project_tag_key_id}`
- Beta header: `anthropic-beta: ce-project-tags-2026-10-09`

Retrieve a tag key, archived or not.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#before-you-begin).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const betaProjectTagKey = await client.beta.organization.apps.projectTagKeys.retrieve(
  "project_tag_key_id"
);

console.log(betaProjectTagKey.id);
```

#### Example response (200)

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

#### Parameters

```ts
/** ID of the tag key (prefixed `tkey_`). */
projectTagKeyID: string; // path parameter

interface ProjectTagKeyRetrieveParams {
  /** This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header. */
  betas?: Array<AnthropicBeta>; // header parameter
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Apps › Project Tag Keys › Values

### List Project Tag Values

- Signature: `client.beta.organization.apps.projectTagKeys.values.list(projectTagKeyID: string, params?: ValueListParams, options?: RequestOptions): PageCursor<BetaProjectTagValue>`
- Endpoint: `GET /v1/organizations/apps/project_tag_keys/{project_tag_key_id}/values`
- Beta header: `anthropic-beta: ce-project-tags-2026-10-09`

List the values on a tag key's list, ordered by their lower-case form.

If the key's `allow_any_value` is `true`, the request returns a `400` with error code `tag_key_not_list`, even if the key still has a list from before it was switched to allow any value.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#before-you-begin).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const betaProjectTagValue of client.beta.organization.apps.projectTagKeys.values.list(
  "project_tag_key_id"
)) {
  console.log(betaProjectTagValue.project_tag_key_id);
}
```

#### Example response (200)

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

#### Parameters

```ts
/** ID of the tag key (prefixed `tkey_`). */
projectTagKeyID: string; // path parameter

interface ValueListParams {
  /** Whether to include archived values. Defaults to `false`. */
  include_archived?: boolean; // query parameter
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Cursor from the previous response's `next_page`. Send it with the same `include_archived` and `prefix` as that request. Otherwise, the request returns `400`. */
  page?: string | null; // query parameter, maxLength: 48000
  /** Only return values that begin with this text, ignoring letter case. Must be 1 to 256 characters. */
  prefix?: string | null; // query parameter, minLength: 1, maxLength: 256
  /** This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header. */
  betas?: Array<AnthropicBeta>; // header parameter
}
```

#### Returns

```ts
/** One of a tag key's listed values. */
interface BetaProjectTagValue {
  /** Object type. Always `project_tag_value`. */
  type: "project_tag_value";
  /** RFC 3339 datetime at which the value was archived, or `null` while it is active. */
  archived_at: string | null; // format: date-time
  /** RFC 3339 datetime at which the tag key first had this value, whether it was added to the list or set on a project. */
  created_at: string; // format: date-time
  /** ID of the tag key the value belongs to (prefixed `tkey_`). */
  project_tag_key_id: string;
  /** The value's text. Unique within its tag key and matched exactly, including letter case. */
  value: string;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `BetaTagKeyNotListError` (HTTP status 400, error code `tag_key_not_list`)

  The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Add Project Tag Value

- Signature: `client.beta.organization.apps.projectTagKeys.values.create(projectTagKeyID: string, params: ValueCreateParams, options?: RequestOptions): BetaProjectTagValue`
- Endpoint: `POST /v1/organizations/apps/project_tag_keys/{project_tag_key_id}/values`
- Beta header: `anthropic-beta: ce-project-tags-2026-10-09`

Add a value to a tag key's list. A value that's already on the list is returned unchanged. If it's archived, it stays archived, so check `archived_at` in the response.

If the key's `allow_any_value` is `true`, the request returns a `400` with error code `tag_key_not_list`. If the key is archived, it returns a `400` with error code `tag_key_archived`.

**Accepted credentials:** an organization-level Admin API key with the `write:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#before-you-begin).

A write that returns `503` may have applied. Retrying it is safe.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const betaProjectTagValue = await client.beta.organization.apps.projectTagKeys.values.create(
  "project_tag_key_id",
  { value: "x" }
);

console.log(betaProjectTagValue.project_tag_key_id);
```

#### Example response (200)

```json
{
  "archived_at": "2019-12-27T18:11:19.117Z",
  "created_at": "2019-12-27T18:11:19.117Z",
  "project_tag_key_id": "project_tag_key_id",
  "type": "project_tag_value",
  "value": "value"
}
```

#### Parameters

```ts
/** ID of the tag key (prefixed `tkey_`). */
projectTagKeyID: string; // path parameter

interface ValueCreateParams {
  /** The value to add, 1 to 256 characters. A value that's already on the list, compared exactly and case-sensitively, is returned unchanged. If it's archived, it stays archived, so check `archived_at` in the response. */
  value: string; // minLength: 1, maxLength: 256
  /** This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header. */
  betas?: Array<AnthropicBeta>; // header parameter
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `BetaInvalidTagValueError` (HTTP status 400, error code `invalid_tag_value`)

  A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value.

- `BetaTagKeyArchivedError` (HTTP status 400, error code `tag_key_archived`)

  The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged.

- `BetaTagKeyNotListError` (HTTP status 400, error code `tag_key_not_list`)

  The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

- `BetaTooManyListedTagValuesError` (HTTP status 400, error code `too_many_listed_tag_values`)

  The tag key already has the maximum number of active values on its list. Archive values in claude.ai's settings first.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Apps › Projects › Tags

### Get Project Tags

- Signature: `client.beta.organization.apps.projects.tags.retrieve(claudeProjectID: string, params?: TagRetrieveParams, options?: RequestOptions): BetaProjectTags`
- Endpoint: `GET /v1/organizations/apps/projects/{claude_project_id}/tags`
- Beta header: `anthropic-beta: ce-project-tags-2026-10-09`

Retrieve a project's tags.

Not every project can have tags. See [Which projects can have tags](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#which-projects-can-have-tags).

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#before-you-begin).

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const betaProjectTags = await client.beta.organization.apps.projects.tags.retrieve(
  "claude_project_id"
);

console.log(betaProjectTags.claude_project_id);
```

#### Example response (200)

```json
{
  "claude_project_id": "claude_project_id",
  "tags": {
    "foo": "string"
  },
  "type": "project_tags"
}
```

#### Parameters

```ts
/** ID of the project. Treat it as an opaque string. These endpoints don't list projects. To get the ID, see [Find a project's ID](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#find-a-projects-id). */
claudeProjectID: string; // path parameter

interface TagRetrieveParams {
  /** This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header. */
  betas?: Array<AnthropicBeta>; // header parameter
}
```

#### Returns

```ts
/** A project's tags. */
interface BetaProjectTags {
  /** Object type. Always `project_tags`. */
  type: "project_tags";
  /** The project's ID. Treat it as an opaque string. */
  claude_project_id: string;
  /** The project's tags. Each name is a tag key's `key`, and each value is the project's value for that key. Archived keys are included. A key with no value is absent, and the object is empty when the project has no tags. */
  tags: Record<string, string>;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Update Project Tags

- Signature: `client.beta.organization.apps.projects.tags.update(claudeProjectID: string, params: TagUpdateParams, options?: RequestOptions): BetaProjectTags`
- Endpoint: `POST /v1/organizations/apps/projects/{claude_project_id}/tags`
- Beta header: `anthropic-beta: ce-project-tags-2026-10-09`

Set or remove a project's tags, merging the changes into the tags it has. Values for keys you don't name are kept.

Not every project can have tags. See [Which projects can have tags](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#which-projects-can-have-tags).

A tag set with an upgraded project's classic ID stays on the classic project and doesn't reach the upgraded project.

On the project that the request names, all of the changes apply, or none do. A project can have values for at most 16 tag keys, archived keys included. The limit applies to the result, so one request can remove a tag and add another.

**Accepted credentials:** an organization-level Admin API key with the `write:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#before-you-begin).

A write that returns `503` may have applied. Retrying it is safe.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const betaProjectTags = await client.beta.organization.apps.projects.tags.update(
  "claude_project_id",
  { tags: { foo: "x" } }
);

console.log(betaProjectTags.claude_project_id);
```

#### Example response (200)

```json
{
  "claude_project_id": "claude_project_id",
  "tags": {
    "foo": "string"
  },
  "type": "project_tags"
}
```

#### Parameters

```ts
/** ID of the project. Treat it as an opaque string. These endpoints don't list projects. To get the ID, see [Find a project's ID](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=typescript#find-a-projects-id). */
claudeProjectID: string; // path parameter

interface TagUpdateParams {
  /** Changes to merge into the project's tags, at most 64 tag keys. Each name must match a tag key's `key` exactly, including letter case. A string of 1 to 256 characters sets or replaces the tag key's value, and `null` removes it. Tag keys that you don't name keep their values, and `{}` changes nothing. */
  tags: Record<string, string | null>;
  /** This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header. */
  betas?: Array<AnthropicBeta>; // header parameter
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `BetaInvalidTagValueError` (HTTP status 400, error code `invalid_tag_value`)

  A tag value is not a string of 1 to 256 characters with no leading or trailing whitespace, no `anthropic:` prefix in any letter case, and no control, line-break, invisible or blank-looking characters. A project's tags also take `null`, which removes a key's value.

- `BetaTagKeyArchivedError` (HTTP status 400, error code `tag_key_archived`)

  The tag key is archived. Values cannot be added to it, and a project's value for it can only be removed or sent back unchanged.

- `BetaTagValueArchivedError` (HTTP status 400, error code `tag_value_archived`)

  The tag key accepts any value except the archived values on its list, and this is one of them, so only a project that already has it can keep it. Use another value.

- `BetaTagValueNotOnListError` (HTTP status 400, error code `tag_value_not_on_list`)

  The tag key accepts only its active listed values, or the value the project already has. Add the value to the list first; an archived value must be made active again in claude.ai's settings.

- `BetaTooManyUnlistedTagValuesError` (HTTP status 400, error code `too_many_unlisted_tag_values`)

  The tag key accepts any value and has reached its limit of different values that are not on its list. Use a value it has had before, use another tag key, or have an owner switch it to a list in claude.ai's settings and add the value to the list.

- `BetaUnknownTagKeyError` (HTTP status 400, error code `unknown_tag_key`)

  A key in `tags` does not exactly match the name of one of the organization's tag keys (case-sensitive).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.
