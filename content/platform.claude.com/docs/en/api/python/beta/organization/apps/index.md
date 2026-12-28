---
title: Apps
url: https://platform.claude.com/docs/en/api/python/beta/organization/apps
---

# Apps

## Apps › Project Tag Keys

### List Project Tag Keys

`beta.organization.apps.project_tag_keys.list(**kwargs) -> SyncPageCursor[BetaProjectTagKey]`

**GET** `/v1/organizations/apps/project_tag_keys`

List the organization's tag keys, newest first.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#before-you-begin).

#### Parameters

- `include_archived: Optional[bool]` (query parameter)

  Whether to include archived tag keys. Defaults to `false`.

  default: false

- `limit: Optional[int]` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `1000`.

  default: 20, minimum: 1, maximum: 1000

- `page: Optional[str]` (query parameter)

  Cursor from the previous response's `next_page`. Send it with the same `include_archived` as that request. Otherwise, the request returns `400`.

  maxLength: 1024

- `betas: Optional[List[AnthropicBetaParam]]` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

  - `str`

  - `"computer-use-2024-10-22"`

  - `"computer-use-2025-01-24"`

  - `"output-128k-2025-02-19"`

  - `"mcp-client-2025-04-04"`

  - `"mcp-client-2025-11-20"`

  - `"dev-full-thinking-2025-05-14"`

  - `"interleaved-thinking-2025-05-14"`

  - `"code-execution-2025-05-22"`

  - `"context-1m-2025-08-07"`

  - `"context-management-2025-06-27"`

  - `"model-context-window-exceeded-2025-08-26"`

  - `"fast-mode-2026-02-01"`

  - `"output-300k-2026-03-24"`

  - `"user-profiles-2026-03-24"`

  - `"user-profiles-2026-08-18"`

  - `"user-profiles-2026-09-04"`

  - `"advisor-tool-2026-03-01"`

  - `"managed-agents-2026-04-01"`

  - `"dreaming-2026-04-21"`

  - `"thinking-token-count-2026-05-13"`

  - `"server-side-fallback-2026-06-01"`

  - `"server-side-fallback-2026-07-01"`

  - `"fallback-credit-2026-06-01"`

  - `"fallback-credit-2026-07-01"`

  - `"agent-memory-2026-07-22"`

  - `"mid-conversation-tool-changes-2026-07-01"`

  - `"compact-2026-01-12"`

  - `"computer-use-2025-11-24"`

  - `"mcp-tunnels-2026-06-22"`

  - `"structured-outputs-2025-11-13"`

  - `"task-budgets-2026-03-13"`

  - `"thinking-display-updates-2026-08-18"`

  - `"mid-conversation-output-config-2026-07-01"`

  - `"thinking-binding-controls-2026-08-01"`

  - `"mid-conversation-system-clear-at-2026-08-21"`

  - `"compact-2026-09-04"`

  - `"inline-tools-2026-09-15"`

  - `"mcp-client-2026-09-15"`

  - `"ce-plugins-2026-09-01"`

  - `"spend-limit-reads-2026-09-26"`

  - `"telemetry-destinations-2026-08-11"`

  - `"webhooks-2026-10-07"`

  - `"admin-user-sign-out-2026-10-08"`

  - `"message-threads-2026-08-12"`

  - `"analytics-usage-cost-2026-08-24"`

  - `"experimental-claude-tag-2026-10-21"`

  - `"admin-ip-allowlist-2026-10-22"`

  - `"ce-claude-code-managed-settings-2026-10-06"`

  - `"ce-connectors-2026-09-16"`

  - `"ce-project-tags-2026-10-09"`

  - `"efs-2026-10-01"`

  - `"google-managed-data-controls-2026-09-01"`

  - `"mcp-client-2026-11-21"`

  - `"platform-efs-attestation-2026-11-05"`

  - `"resumption-2026-10-08"`

  - `"thinking-display-titles-2026-12-01"`

  - `"user-profiles-billing-2026-10-01"`

#### Returns

- `class BetaProjectTagKey`

  One tag key the organization defined in claude.ai.

  - `type: Literal["project_tag_key"]`

    Object type. Always `project_tag_key`.

    default: project_tag_key

  - `id: str`

    ID of the tag key (prefixed `tkey_`).

  - `allow_any_value: bool`

    Whether a project can be given a value that is not on the key's list. If `true`, it can be given any valid value except the key's archived listed values. If `false`, it can be given only the key's active listed values.

  - `allow_on_chats_and_sessions: bool`

    Whether the tag key is also allowed on chats and sessions. Always `false` while the key is archived.

  - `archived_at: Optional[datetime]`

    RFC 3339 datetime at which the tag key was archived, or `null` while it is active.

    format: date-time

  - `created_at: datetime`

    RFC 3339 datetime at which the tag key was created.

    format: date-time

  - `key: str`

    The key's name, as it appears in a project's `tags`.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
page = client.beta.organization.apps.project_tag_keys.list()
page = page.data[0]
print(page.id)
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

`beta.organization.apps.project_tag_keys.retrieve(project_tag_key_id, **kwargs) -> BetaProjectTagKey`

**GET** `/v1/organizations/apps/project_tag_keys/{project_tag_key_id}`

Retrieve a tag key, archived or not.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#before-you-begin).

#### Parameters

- `project_tag_key_id: str` (path parameter)

  ID of the tag key (prefixed `tkey_`).

- `betas: Optional[List[AnthropicBetaParam]]` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

  - `str`

  - `"computer-use-2024-10-22"`

  - `"computer-use-2025-01-24"`

  - `"output-128k-2025-02-19"`

  - `"mcp-client-2025-04-04"`

  - `"mcp-client-2025-11-20"`

  - `"dev-full-thinking-2025-05-14"`

  - `"interleaved-thinking-2025-05-14"`

  - `"code-execution-2025-05-22"`

  - `"context-1m-2025-08-07"`

  - `"context-management-2025-06-27"`

  - `"model-context-window-exceeded-2025-08-26"`

  - `"fast-mode-2026-02-01"`

  - `"output-300k-2026-03-24"`

  - `"user-profiles-2026-03-24"`

  - `"user-profiles-2026-08-18"`

  - `"user-profiles-2026-09-04"`

  - `"advisor-tool-2026-03-01"`

  - `"managed-agents-2026-04-01"`

  - `"dreaming-2026-04-21"`

  - `"thinking-token-count-2026-05-13"`

  - `"server-side-fallback-2026-06-01"`

  - `"server-side-fallback-2026-07-01"`

  - `"fallback-credit-2026-06-01"`

  - `"fallback-credit-2026-07-01"`

  - `"agent-memory-2026-07-22"`

  - `"mid-conversation-tool-changes-2026-07-01"`

  - `"compact-2026-01-12"`

  - `"computer-use-2025-11-24"`

  - `"mcp-tunnels-2026-06-22"`

  - `"structured-outputs-2025-11-13"`

  - `"task-budgets-2026-03-13"`

  - `"thinking-display-updates-2026-08-18"`

  - `"mid-conversation-output-config-2026-07-01"`

  - `"thinking-binding-controls-2026-08-01"`

  - `"mid-conversation-system-clear-at-2026-08-21"`

  - `"compact-2026-09-04"`

  - `"inline-tools-2026-09-15"`

  - `"mcp-client-2026-09-15"`

  - `"ce-plugins-2026-09-01"`

  - `"spend-limit-reads-2026-09-26"`

  - `"telemetry-destinations-2026-08-11"`

  - `"webhooks-2026-10-07"`

  - `"admin-user-sign-out-2026-10-08"`

  - `"message-threads-2026-08-12"`

  - `"analytics-usage-cost-2026-08-24"`

  - `"experimental-claude-tag-2026-10-21"`

  - `"admin-ip-allowlist-2026-10-22"`

  - `"ce-claude-code-managed-settings-2026-10-06"`

  - `"ce-connectors-2026-09-16"`

  - `"ce-project-tags-2026-10-09"`

  - `"efs-2026-10-01"`

  - `"google-managed-data-controls-2026-09-01"`

  - `"mcp-client-2026-11-21"`

  - `"platform-efs-attestation-2026-11-05"`

  - `"resumption-2026-10-08"`

  - `"thinking-display-titles-2026-12-01"`

  - `"user-profiles-billing-2026-10-01"`

#### Returns

- `class BetaProjectTagKey`

  One tag key the organization defined in claude.ai.

  - `type: Literal["project_tag_key"]`

    Object type. Always `project_tag_key`.

    default: project_tag_key

  - `id: str`

    ID of the tag key (prefixed `tkey_`).

  - `allow_any_value: bool`

    Whether a project can be given a value that is not on the key's list. If `true`, it can be given any valid value except the key's archived listed values. If `false`, it can be given only the key's active listed values.

  - `allow_on_chats_and_sessions: bool`

    Whether the tag key is also allowed on chats and sessions. Always `false` while the key is archived.

  - `archived_at: Optional[datetime]`

    RFC 3339 datetime at which the tag key was archived, or `null` while it is active.

    format: date-time

  - `created_at: datetime`

    RFC 3339 datetime at which the tag key was created.

    format: date-time

  - `key: str`

    The key's name, as it appears in a project's `tags`.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
beta_project_tag_key = client.beta.organization.apps.project_tag_keys.retrieve(
    project_tag_key_id="project_tag_key_id",
)
print(beta_project_tag_key.id)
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

`beta.organization.apps.project_tag_keys.values.list(project_tag_key_id, **kwargs) -> SyncPageCursor[BetaProjectTagValue]`

**GET** `/v1/organizations/apps/project_tag_keys/{project_tag_key_id}/values`

List the values on a tag key's list, ordered by their lower-case form.

If the key's `allow_any_value` is `true`, the request returns a `400` with error code `tag_key_not_list`, even if the key still has a list from before it was switched to allow any value.

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#before-you-begin).

#### Parameters

- `project_tag_key_id: str` (path parameter)

  ID of the tag key (prefixed `tkey_`).

- `include_archived: Optional[bool]` (query parameter)

  Whether to include archived values. Defaults to `false`.

  default: false

- `limit: Optional[int]` (query parameter)

  Number of items to return per page.

  Defaults to `20`. Ranges from `1` to `100`.

  default: 20, minimum: 1, maximum: 100

- `page: Optional[str]` (query parameter)

  Cursor from the previous response's `next_page`. Send it with the same `include_archived` and `prefix` as that request. Otherwise, the request returns `400`.

  maxLength: 48000

- `prefix: Optional[str]` (query parameter)

  Only return values that begin with this text, ignoring letter case. Must be 1 to 256 characters.

  minLength: 1, maxLength: 256

- `betas: Optional[List[AnthropicBetaParam]]` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

  - `str`

  - `"computer-use-2024-10-22"`

  - `"computer-use-2025-01-24"`

  - `"output-128k-2025-02-19"`

  - `"mcp-client-2025-04-04"`

  - `"mcp-client-2025-11-20"`

  - `"dev-full-thinking-2025-05-14"`

  - `"interleaved-thinking-2025-05-14"`

  - `"code-execution-2025-05-22"`

  - `"context-1m-2025-08-07"`

  - `"context-management-2025-06-27"`

  - `"model-context-window-exceeded-2025-08-26"`

  - `"fast-mode-2026-02-01"`

  - `"output-300k-2026-03-24"`

  - `"user-profiles-2026-03-24"`

  - `"user-profiles-2026-08-18"`

  - `"user-profiles-2026-09-04"`

  - `"advisor-tool-2026-03-01"`

  - `"managed-agents-2026-04-01"`

  - `"dreaming-2026-04-21"`

  - `"thinking-token-count-2026-05-13"`

  - `"server-side-fallback-2026-06-01"`

  - `"server-side-fallback-2026-07-01"`

  - `"fallback-credit-2026-06-01"`

  - `"fallback-credit-2026-07-01"`

  - `"agent-memory-2026-07-22"`

  - `"mid-conversation-tool-changes-2026-07-01"`

  - `"compact-2026-01-12"`

  - `"computer-use-2025-11-24"`

  - `"mcp-tunnels-2026-06-22"`

  - `"structured-outputs-2025-11-13"`

  - `"task-budgets-2026-03-13"`

  - `"thinking-display-updates-2026-08-18"`

  - `"mid-conversation-output-config-2026-07-01"`

  - `"thinking-binding-controls-2026-08-01"`

  - `"mid-conversation-system-clear-at-2026-08-21"`

  - `"compact-2026-09-04"`

  - `"inline-tools-2026-09-15"`

  - `"mcp-client-2026-09-15"`

  - `"ce-plugins-2026-09-01"`

  - `"spend-limit-reads-2026-09-26"`

  - `"telemetry-destinations-2026-08-11"`

  - `"webhooks-2026-10-07"`

  - `"admin-user-sign-out-2026-10-08"`

  - `"message-threads-2026-08-12"`

  - `"analytics-usage-cost-2026-08-24"`

  - `"experimental-claude-tag-2026-10-21"`

  - `"admin-ip-allowlist-2026-10-22"`

  - `"ce-claude-code-managed-settings-2026-10-06"`

  - `"ce-connectors-2026-09-16"`

  - `"ce-project-tags-2026-10-09"`

  - `"efs-2026-10-01"`

  - `"google-managed-data-controls-2026-09-01"`

  - `"mcp-client-2026-11-21"`

  - `"platform-efs-attestation-2026-11-05"`

  - `"resumption-2026-10-08"`

  - `"thinking-display-titles-2026-12-01"`

  - `"user-profiles-billing-2026-10-01"`

#### Returns

- `class BetaProjectTagValue`

  One of a tag key's listed values.

  - `type: Literal["project_tag_value"]`

    Object type. Always `project_tag_value`.

    default: project_tag_value

  - `archived_at: Optional[datetime]`

    RFC 3339 datetime at which the value was archived, or `null` while it is active.

    format: date-time

  - `created_at: datetime`

    RFC 3339 datetime at which the tag key first had this value, whether it was added to the list or set on a project.

    format: date-time

  - `project_tag_key_id: str`

    ID of the tag key the value belongs to (prefixed `tkey_`).

  - `value: str`

    The value's text. Unique within its tag key and matched exactly, including letter case.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `BetaTagKeyNotListError` (HTTP status 400, error code `tag_key_not_list`)

  The tag key accepts any value, so this API does not list its values or add values to it. An owner can switch it to a list in claude.ai's settings.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
page = client.beta.organization.apps.project_tag_keys.values.list(
    project_tag_key_id="project_tag_key_id",
)
page = page.data[0]
print(page.project_tag_key_id)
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

`beta.organization.apps.project_tag_keys.values.create(project_tag_key_id, **kwargs) -> BetaProjectTagValue`

**POST** `/v1/organizations/apps/project_tag_keys/{project_tag_key_id}/values`

Add a value to a tag key's list. A value that's already on the list is returned unchanged. If it's archived, it stays archived, so check `archived_at` in the response.

If the key's `allow_any_value` is `true`, the request returns a `400` with error code `tag_key_not_list`. If the key is archived, it returns a `400` with error code `tag_key_archived`.

**Accepted credentials:** an organization-level Admin API key with the `write:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#before-you-begin).

A write that returns `503` may have applied. Retrying it is safe.

#### Parameters

- `project_tag_key_id: str` (path parameter)

  ID of the tag key (prefixed `tkey_`).

- `value: str`

  The value to add, 1 to 256 characters. A value that's already on the list, compared exactly and case-sensitively, is returned unchanged. If it's archived, it stays archived, so check `archived_at` in the response.

  minLength: 1, maxLength: 256

- `betas: Optional[List[AnthropicBetaParam]]` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

  - `str`

  - `"computer-use-2024-10-22"`

  - `"computer-use-2025-01-24"`

  - `"output-128k-2025-02-19"`

  - `"mcp-client-2025-04-04"`

  - `"mcp-client-2025-11-20"`

  - `"dev-full-thinking-2025-05-14"`

  - `"interleaved-thinking-2025-05-14"`

  - `"code-execution-2025-05-22"`

  - `"context-1m-2025-08-07"`

  - `"context-management-2025-06-27"`

  - `"model-context-window-exceeded-2025-08-26"`

  - `"fast-mode-2026-02-01"`

  - `"output-300k-2026-03-24"`

  - `"user-profiles-2026-03-24"`

  - `"user-profiles-2026-08-18"`

  - `"user-profiles-2026-09-04"`

  - `"advisor-tool-2026-03-01"`

  - `"managed-agents-2026-04-01"`

  - `"dreaming-2026-04-21"`

  - `"thinking-token-count-2026-05-13"`

  - `"server-side-fallback-2026-06-01"`

  - `"server-side-fallback-2026-07-01"`

  - `"fallback-credit-2026-06-01"`

  - `"fallback-credit-2026-07-01"`

  - `"agent-memory-2026-07-22"`

  - `"mid-conversation-tool-changes-2026-07-01"`

  - `"compact-2026-01-12"`

  - `"computer-use-2025-11-24"`

  - `"mcp-tunnels-2026-06-22"`

  - `"structured-outputs-2025-11-13"`

  - `"task-budgets-2026-03-13"`

  - `"thinking-display-updates-2026-08-18"`

  - `"mid-conversation-output-config-2026-07-01"`

  - `"thinking-binding-controls-2026-08-01"`

  - `"mid-conversation-system-clear-at-2026-08-21"`

  - `"compact-2026-09-04"`

  - `"inline-tools-2026-09-15"`

  - `"mcp-client-2026-09-15"`

  - `"ce-plugins-2026-09-01"`

  - `"spend-limit-reads-2026-09-26"`

  - `"telemetry-destinations-2026-08-11"`

  - `"webhooks-2026-10-07"`

  - `"admin-user-sign-out-2026-10-08"`

  - `"message-threads-2026-08-12"`

  - `"analytics-usage-cost-2026-08-24"`

  - `"experimental-claude-tag-2026-10-21"`

  - `"admin-ip-allowlist-2026-10-22"`

  - `"ce-claude-code-managed-settings-2026-10-06"`

  - `"ce-connectors-2026-09-16"`

  - `"ce-project-tags-2026-10-09"`

  - `"efs-2026-10-01"`

  - `"google-managed-data-controls-2026-09-01"`

  - `"mcp-client-2026-11-21"`

  - `"platform-efs-attestation-2026-11-05"`

  - `"resumption-2026-10-08"`

  - `"thinking-display-titles-2026-12-01"`

  - `"user-profiles-billing-2026-10-01"`

#### Returns

- `class BetaProjectTagValue`

  One of a tag key's listed values.

  - `type: Literal["project_tag_value"]`

    Object type. Always `project_tag_value`.

    default: project_tag_value

  - `archived_at: Optional[datetime]`

    RFC 3339 datetime at which the value was archived, or `null` while it is active.

    format: date-time

  - `created_at: datetime`

    RFC 3339 datetime at which the tag key first had this value, whether it was added to the list or set on a project.

    format: date-time

  - `project_tag_key_id: str`

    ID of the tag key the value belongs to (prefixed `tkey_`).

  - `value: str`

    The value's text. Unique within its tag key and matched exactly, including letter case.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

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

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
beta_project_tag_value = client.beta.organization.apps.project_tag_keys.values.create(
    project_tag_key_id="project_tag_key_id",
    value="x",
)
print(beta_project_tag_value.project_tag_key_id)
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

`beta.organization.apps.projects.tags.retrieve(claude_project_id, **kwargs) -> BetaProjectTags`

**GET** `/v1/organizations/apps/projects/{claude_project_id}/tags`

Retrieve a project's tags.

Not every project can have tags. See [Which projects can have tags](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#which-projects-can-have-tags).

**Accepted credentials:** an organization-level Admin API key with the `read:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#before-you-begin).

#### Parameters

- `claude_project_id: str` (path parameter)

  ID of the project. Treat it as an opaque string. These endpoints don't list projects. To get the ID, see [Find a project's ID](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#find-a-projects-id).

- `betas: Optional[List[AnthropicBetaParam]]` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

  - `str`

  - `"computer-use-2024-10-22"`

  - `"computer-use-2025-01-24"`

  - `"output-128k-2025-02-19"`

  - `"mcp-client-2025-04-04"`

  - `"mcp-client-2025-11-20"`

  - `"dev-full-thinking-2025-05-14"`

  - `"interleaved-thinking-2025-05-14"`

  - `"code-execution-2025-05-22"`

  - `"context-1m-2025-08-07"`

  - `"context-management-2025-06-27"`

  - `"model-context-window-exceeded-2025-08-26"`

  - `"fast-mode-2026-02-01"`

  - `"output-300k-2026-03-24"`

  - `"user-profiles-2026-03-24"`

  - `"user-profiles-2026-08-18"`

  - `"user-profiles-2026-09-04"`

  - `"advisor-tool-2026-03-01"`

  - `"managed-agents-2026-04-01"`

  - `"dreaming-2026-04-21"`

  - `"thinking-token-count-2026-05-13"`

  - `"server-side-fallback-2026-06-01"`

  - `"server-side-fallback-2026-07-01"`

  - `"fallback-credit-2026-06-01"`

  - `"fallback-credit-2026-07-01"`

  - `"agent-memory-2026-07-22"`

  - `"mid-conversation-tool-changes-2026-07-01"`

  - `"compact-2026-01-12"`

  - `"computer-use-2025-11-24"`

  - `"mcp-tunnels-2026-06-22"`

  - `"structured-outputs-2025-11-13"`

  - `"task-budgets-2026-03-13"`

  - `"thinking-display-updates-2026-08-18"`

  - `"mid-conversation-output-config-2026-07-01"`

  - `"thinking-binding-controls-2026-08-01"`

  - `"mid-conversation-system-clear-at-2026-08-21"`

  - `"compact-2026-09-04"`

  - `"inline-tools-2026-09-15"`

  - `"mcp-client-2026-09-15"`

  - `"ce-plugins-2026-09-01"`

  - `"spend-limit-reads-2026-09-26"`

  - `"telemetry-destinations-2026-08-11"`

  - `"webhooks-2026-10-07"`

  - `"admin-user-sign-out-2026-10-08"`

  - `"message-threads-2026-08-12"`

  - `"analytics-usage-cost-2026-08-24"`

  - `"experimental-claude-tag-2026-10-21"`

  - `"admin-ip-allowlist-2026-10-22"`

  - `"ce-claude-code-managed-settings-2026-10-06"`

  - `"ce-connectors-2026-09-16"`

  - `"ce-project-tags-2026-10-09"`

  - `"efs-2026-10-01"`

  - `"google-managed-data-controls-2026-09-01"`

  - `"mcp-client-2026-11-21"`

  - `"platform-efs-attestation-2026-11-05"`

  - `"resumption-2026-10-08"`

  - `"thinking-display-titles-2026-12-01"`

  - `"user-profiles-billing-2026-10-01"`

#### Returns

- `class BetaProjectTags`

  A project's tags.

  - `type: Literal["project_tags"]`

    Object type. Always `project_tags`.

    default: project_tags

  - `claude_project_id: str`

    The project's ID. Treat it as an opaque string.

  - `tags: Dict[str, str]`

    The project's tags. Each name is a tag key's `key`, and each value is the project's value for that key. Archived keys are included. A key with no value is absent, and the object is empty when the project has no tags.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
beta_project_tags = client.beta.organization.apps.projects.tags.retrieve(
    claude_project_id="claude_project_id",
)
print(beta_project_tags.claude_project_id)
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

`beta.organization.apps.projects.tags.update(claude_project_id, **kwargs) -> BetaProjectTags`

**POST** `/v1/organizations/apps/projects/{claude_project_id}/tags`

Set or remove a project's tags, merging the changes into the tags it has. Values for keys you don't name are kept.

Not every project can have tags. See [Which projects can have tags](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#which-projects-can-have-tags).

A tag set with an upgraded project's classic ID stays on the classic project and doesn't reach the upgraded project.

On the project that the request names, all of the changes apply, or none do. A project can have values for at most 16 tag keys, archived keys included. The limit applies to the result, so one request can remove a tag and add another.

**Accepted credentials:** an organization-level Admin API key with the `write:project_tags` scope.

Every request must include the beta header `anthropic-beta: ce-project-tags-2026-10-09`. The SDKs and the `ant` CLI send it for you. A request without it, or from an organization that doesn't have access to project tags, returns `404`. The Admin API for project tags is in beta for eligible Claude Enterprise organizations. See [Before you begin](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#before-you-begin).

A write that returns `503` may have applied. Retrying it is safe.

#### Parameters

- `claude_project_id: str` (path parameter)

  ID of the project. Treat it as an opaque string. These endpoints don't list projects. To get the ID, see [Find a project's ID](https://platform.claude.com/docs/en/manage-claude/project-tags?sdk_languages=python#find-a-projects-id).

- `tags: Dict[str, Optional[str]]`

  Changes to merge into the project's tags, at most 64 tag keys. Each name must match a tag key's `key` exactly, including letter case. A string of 1 to 256 characters sets or replaces the tag key's value, and `null` removes it. Tag keys that you don't name keep their values, and `{}` changes nothing.

- `betas: Optional[List[AnthropicBetaParam]]` (header parameter)

  This endpoint is in beta: requests must send `ce-project-tags-2026-10-09` in this header.

  - `str`

  - `"computer-use-2024-10-22"`

  - `"computer-use-2025-01-24"`

  - `"output-128k-2025-02-19"`

  - `"mcp-client-2025-04-04"`

  - `"mcp-client-2025-11-20"`

  - `"dev-full-thinking-2025-05-14"`

  - `"interleaved-thinking-2025-05-14"`

  - `"code-execution-2025-05-22"`

  - `"context-1m-2025-08-07"`

  - `"context-management-2025-06-27"`

  - `"model-context-window-exceeded-2025-08-26"`

  - `"fast-mode-2026-02-01"`

  - `"output-300k-2026-03-24"`

  - `"user-profiles-2026-03-24"`

  - `"user-profiles-2026-08-18"`

  - `"user-profiles-2026-09-04"`

  - `"advisor-tool-2026-03-01"`

  - `"managed-agents-2026-04-01"`

  - `"dreaming-2026-04-21"`

  - `"thinking-token-count-2026-05-13"`

  - `"server-side-fallback-2026-06-01"`

  - `"server-side-fallback-2026-07-01"`

  - `"fallback-credit-2026-06-01"`

  - `"fallback-credit-2026-07-01"`

  - `"agent-memory-2026-07-22"`

  - `"mid-conversation-tool-changes-2026-07-01"`

  - `"compact-2026-01-12"`

  - `"computer-use-2025-11-24"`

  - `"mcp-tunnels-2026-06-22"`

  - `"structured-outputs-2025-11-13"`

  - `"task-budgets-2026-03-13"`

  - `"thinking-display-updates-2026-08-18"`

  - `"mid-conversation-output-config-2026-07-01"`

  - `"thinking-binding-controls-2026-08-01"`

  - `"mid-conversation-system-clear-at-2026-08-21"`

  - `"compact-2026-09-04"`

  - `"inline-tools-2026-09-15"`

  - `"mcp-client-2026-09-15"`

  - `"ce-plugins-2026-09-01"`

  - `"spend-limit-reads-2026-09-26"`

  - `"telemetry-destinations-2026-08-11"`

  - `"webhooks-2026-10-07"`

  - `"admin-user-sign-out-2026-10-08"`

  - `"message-threads-2026-08-12"`

  - `"analytics-usage-cost-2026-08-24"`

  - `"experimental-claude-tag-2026-10-21"`

  - `"admin-ip-allowlist-2026-10-22"`

  - `"ce-claude-code-managed-settings-2026-10-06"`

  - `"ce-connectors-2026-09-16"`

  - `"ce-project-tags-2026-10-09"`

  - `"efs-2026-10-01"`

  - `"google-managed-data-controls-2026-09-01"`

  - `"mcp-client-2026-11-21"`

  - `"platform-efs-attestation-2026-11-05"`

  - `"resumption-2026-10-08"`

  - `"thinking-display-titles-2026-12-01"`

  - `"user-profiles-billing-2026-10-01"`

#### Returns

- `class BetaProjectTags`

  A project's tags.

  - `type: Literal["project_tags"]`

    Object type. Always `project_tags`.

    default: project_tags

  - `claude_project_id: str`

    The project's ID. Treat it as an opaque string.

  - `tags: Dict[str, str]`

    The project's tags. Each name is a tag key's `key`, and each value is the project's value for that key. Archived keys are included. A key with no value is absent, and the object is empty when the project has no tags.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=python).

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

#### Example

```python
import os
from anthropic import Anthropic

client = Anthropic(
    api_key=os.environ.get(
        "ANTHROPIC_API_KEY"
    ),  # This is the default and can be omitted
)
beta_project_tags = client.beta.organization.apps.projects.tags.update(
    claude_project_id="claude_project_id",
    tags={"foo": "x"},
)
print(beta_project_tags.claude_project_id)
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
