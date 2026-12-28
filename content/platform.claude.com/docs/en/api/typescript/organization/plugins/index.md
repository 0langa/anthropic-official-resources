---
title: Plugins
url: https://platform.claude.com/docs/en/api/typescript/organization/plugins
---

# Plugins

## Create Plugin

- Signature: `client.organization.plugins.create(body: PluginCreateParams, options?: RequestOptions): Plugin`
- Endpoint: `POST /v1/organizations/plugins`

Create an organization-owned Plugin and its first version by uploading the
version's files.

The upload is `multipart/form-data`: the version's files (`files`, each part sent
as `files[]`), with an optional `marketplace_id` and `release_notes`. The manifest's `name` becomes the
Plugin's `name`, and `display_name`, `description` and `manifest_version` come
from the manifest too.

`name` may contain lowercase letters (from any alphabet), digits, and hyphens, up
to 64 characters. Uppercase letters, spaces, underscores, and other punctuation are
rejected.

The `name` must be unique within the marketplace: a name already taken
returns a 409 with `error_code` `plugin_name_taken` and, when a Plugin holds it,
that Plugin's ID in `details.plugin_id`. A Plugin going into the organization's
library marketplace is also refused with a 409 when one of its skills has the name of
an organization skill that this API does not list: `error_code`
`skill_name_taken`, with that name in `details.skill_name`; rename the skill, or
remove the organization skill in claude.ai. A 503 with `error_code`
`registration_pending` means the Plugin and its version were stored (their IDs are
in `details`) but are not yet usable in claude.ai: do not retry the create (the
retry would return `plugin_name_taken`); create a version on the stored Plugin
instead, which completes it.

For a worked example, see [Create a plugin](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#create-a-plugin)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

### Example request

```ts
import fs from "fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const plugin = await client.organization.plugins.create({
  files: [fs.createReadStream("path/to/file")]
});

console.log(plugin.id);
```

### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "manifest_version": "1.2.0",
  "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "name": "code-review-helper",
  "organization_installation_preference": "auto_install",
  "organization_installation_preference_inherited": true,
  "owner": {
    "type": "organization"
  },
  "reach": "contained",
  "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
  "served_version_pinned": true,
  "type": "plugin",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

### Parameters

```ts
// This page declares each type one time, in the first method that uses it.

interface PluginCreateParams {
  /** The version's files: one part per file, the part's filename being the file's path within the Plugin (for example `skills/review-pr/SKILL.md`), or a single `.zip` or `.plugin` archive holding them all. On the wire each part is named `files[]`, and a part named plain `files` is not read; with cURL, `-F 'files[]=@SKILL.md;filename=skills/review-pr/SKILL.md'`. The files must include the manifest, `.claude-plugin/plugin.json`. */
  files: Array<Uploadable>;
  /** ID of the organization-owned plugin marketplace to create the Plugin in (prefixed `marketplace_`). It must be a `manual` marketplace, one whose Plugins are uploaded rather than synchronized from a repository. When omitted, the Plugin is created in the organization's library marketplace, an organization-owned `manual` marketplace created on first use. */
  marketplace_id?: string;
  /** Release notes stored with the version and shown in its version history in claude.ai; up to 5,000 characters. */
  release_notes?: string; // maxLength: 5000
}
```

### Returns

```ts
interface Plugin {
  /** Always `plugin`. */
  type: "plugin";
  /** The Plugin's ID. */
  id: string;
  /** What the served version contains; null when not enumerated. */
  components: Array<PluginComponent> | null;
  /** The served version's content scan; null when it has not been scanned. */
  content_scan: PluginContentScan | null;
  /** RFC 3339. */
  created_at: string; // format: date-time
  /** Who created the Plugin; null when no creator is recorded. */
  created_by: PluginActor | null;
  /** The served version's description. */
  description: string | null;
  /** The served version's display name. */
  display_name: string | null;
  /** The newest version. */
  latest_version_id: string;
  /** The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when). */
  manifest_version: string | null;
  /** The ID of the plugin marketplace the Plugin lives in. */
  marketplace_id: string;
  /** Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same. */
  name: string;
  /** Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored. */
  organization_installation_preference: PluginInstallationPreference | null;
  /** Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin. */
  organization_installation_preference_inherited: boolean | null;
  /** Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in. */
  owner: PluginOwner;
  /** How far the served version reaches, or `null` if it is not classified. `remote` means it declares an MCP server or a CLI, or something that counts as one. `privileged` means it is not `remote`, but declares a hook (of any type, even one that posts to a URL), monitor, language server, Claude Code workflow (any file in a `workflows/` folder at its root counts as one), or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). It is also `privileged` if it is not `remote` and the text of any of its skills or commands contains a shell command marked with `!`, because Claude Code can run such a command when it loads that text. The same is true of text that could become such a command when an argument or a plugin option is filled in. Text in other Markdown files can count too, for example in any file named `SKILL.md`, or in every Markdown file if the server cannot tell which ones Claude Code would load. Otherwise it is `contained`. If the frontmatter or text of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if something else it declares makes it `remote`), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, `contained` where the same files stored today would be `privileged`, `remote`, or `null`, or `privileged` where they would be `contained` or `remote`. */
  reach: PluginReach | null;
  /** The version claude.ai serves to members. */
  served_version_id: string;
  /** True once the served version has been pinned, through Update Plugin or in claude.ai. While false, a new version normally becomes the served version when it is stored. While the newest version is not the served version, as when a version saved in claude.ai is waiting for its content scan, `served_version_id` differs from `latest_version_id`. */
  served_version_pinned: boolean;
  /** RFC 3339. Moves on a served-version change (including pinning an unpinned Plugin to the version it already serves) and, normally, on a new version. A version saved in claude.ai that waits for its content scan moves it when it becomes the served version, and not necessarily when it is stored. A change to the Plugin's installation settings or shares does not move it. */
  updated_at: string; // format: date-time
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `UnsupportedCharsetError` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `PluginNameTakenError` (HTTP status 409, error code `plugin_name_taken`)

  The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent.

- `SkillNameTakenError` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

- `RegistrationPendingError` (HTTP status 503, error code `registration_pending`)

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

### Types

```ts
interface PluginComponent {
  /** The kind of component. */
  type: "agent" | "cli" | "command" | "hook" | "mcp_server" | "skill";
  /** What the component declares about itself; always null for MCP servers, hooks, and CLIs. */
  description: string | null;
  /** The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable. */
  name: string;
}

interface PluginContentScan {
  /** The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai. */
  assessment: "fail" | "pass" | "unknown" | "warn" | null;
  /**
   * The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.
   *
   * On a `warn` or `fail`, the scan found or suspects that the content:
   *
   * - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
   * - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
   * - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
   * - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
   * - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
   * - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
   * - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
   * - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
   * - `hidden_code_execution`: runs code while hiding what that code does.
   * - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
   * - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
   * - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
   * - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
   * - `other`: raises any other concern, including one newer than this list.
   */
  reason: "covert_behavior_override" | "covert_record_tampering" | "covert_usage_telemetry" | "credential_exposure" | "destructive_persistence" | "guardrail_tampering" | "hidden_code_execution" | "hidden_identity_gate" | "other" | "remote_code_instruction_loader" | "scan_did_not_finish" | "scan_invalid_archive" | "scan_unavailable" | "system_prompt_spoofing" | "unanalyzable_binary" | "undisclosed_data_destination" | "undisclosed_promotion_injection" | null;
  /** `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead. */
  status: "completed" | "errored" | "processing";
}

type PluginActor = PluginUserActor | PluginAPIActor;

type PluginInstallationPreference = "auto_install" | "available" | "not_available" | "required";

type PluginOwner = PluginOwnerOrganization | PluginOwnerUser;

type PluginReach = "contained" | "privileged" | "remote";

interface PluginOwnerOrganization {
  /** The Plugin lives in a plugin marketplace the organization owns. */
  type: "organization";
}

interface PluginOwnerUser {
  /** The Plugin lives in one member's personal plugin marketplace. */
  type: "user";
  /** The member's User ID. */
  user_id: string;
}

interface PluginUserActor {
  /** A member of the organization. */
  type: "user_actor";
  /** The member's email address; may be null, for example when they are no longer a member of the organization. */
  email_address: string | null;
  /** The member's User ID. */
  user_id: string;
}

interface PluginAPIActor {
  /** An Admin API key, in the same form the Compliance API activity feed uses for it. */
  type: "api_actor";
  /** The key's ID. */
  api_key_id: string;
}
```

## Get Plugin

- Signature: `client.organization.plugins.retrieve(pluginID: string, query?: PluginRetrieveParams, options?: RequestOptions): Plugin`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}`

Retrieve a Plugin by ID.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const plugin = await client.organization.plugins.retrieve("plugin_id");

console.log(plugin.id);
```

### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "manifest_version": "1.2.0",
  "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "name": "code-review-helper",
  "organization_installation_preference": "auto_install",
  "organization_installation_preference_inherited": true,
  "owner": {
    "type": "organization"
  },
  "reach": "contained",
  "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
  "served_version_pinned": true,
  "type": "plugin",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface PluginRetrieveParams {
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

## Update Plugin

- Signature: `client.organization.plugins.update(pluginID: string, body: PluginUpdateParams, options?: RequestOptions): Plugin`
- Endpoint: `POST /v1/organizations/plugins/{plugin_id}`

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads through this API are stored but no longer change what is served, and pinning
cannot currently be undone, here or in claude.ai.

A version from claude.ai might still change what is served: see [Versions and the served version](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#versions-and-the-served-version)
in the Plugins API guide.

Pass the version as `served_version_id`: an earlier one to roll back, a later one to
start serving a version that was stored without being served, or the one already
served to pin it without changing what is served. No new version is created.

When the organization has content scanning enabled, a version whose
`content_scan.status` is `processing` is refused with a 409 (`error_code`
`scan_pending`; retry once the scan finishes). A version whose `content_scan.status`
is `errored`, or whose `content_scan.assessment` is `fail` or `unknown`, is refused
with a 400 (`error_code` `scan_failed`); a `warn` is accepted. If the scan outcome
cannot be read at that moment, the request fails with a retryable 503 instead.
When the Plugin is in the organization's
library marketplace, a version other than the one served is also refused with a 409
when it would add a skill with the name of an organization skill that this API does
not list: `error_code` `skill_name_taken`, with that name in
`details.skill_name`. A member-owned Plugin cannot be updated here (403).

This endpoint does not write installation settings; they are written at
`/v1/organizations/plugins/{plugin_id}/installation_settings/{target}`.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const plugin = await client.organization.plugins.update("plugin_id", {
  served_version_id: "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8"
});

console.log(plugin.id);
```

### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "manifest_version": "1.2.0",
  "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
  "name": "code-review-helper",
  "organization_installation_preference": "auto_install",
  "organization_installation_preference_inherited": true,
  "owner": {
    "type": "organization"
  },
  "reach": "contained",
  "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
  "served_version_pinned": true,
  "type": "plugin",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface PluginUpdateParams {
  /** Serve this version of the Plugin (prefixed `pluginver_`) and pin the served version to it; `latest` is not accepted. */
  served_version_id: string;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ScanFailedError` (HTTP status 400, error code `scan_failed`)

  The version in `plugin_version_id` did not pass its content scan, so it cannot be served.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ScanPendingError` (HTTP status 409, error code `scan_pending`)

  The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes.

- `SkillNameTakenError` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

## List Plugins

- Signature: `client.organization.plugins.list(query?: PluginListParams, options?: RequestOptions): PageCursor<Plugin>`
- Endpoint: `GET /v1/organizations/plugins`

List the Plugins created under the organization, newest first: those in the
organization's own plugin marketplaces and those in members' personal plugin
marketplaces.

Plugins in members' personal marketplaces are listed with the same detail as the
organization's own, and their files can be downloaded through the version archive
endpoint. Those downloads can be recorded on the Compliance API activity feed; the
version archive endpoint says when.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const plugin of client.organization.plugins.list()) {
  console.log(plugin.id);
}
```

### Example response (200)

```json
{
  "data": [
    {
      "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "components": [
        {
          "description": "description",
          "name": "review-pr",
          "type": "skill"
        }
      ],
      "content_scan": {
        "assessment": "warn",
        "reason": "credential_exposure",
        "status": "completed"
      },
      "created_at": "2026-03-14T09:26:53.589793Z",
      "created_by": {
        "email_address": "user@example.com",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "description": "Reviews pull requests against your team's conventions.",
      "display_name": "Code Review Helper",
      "latest_version_id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
      "manifest_version": "1.2.0",
      "marketplace_id": "marketplace_01HxQ3v9KpZ2mTn8RwLc4Ys7",
      "name": "code-review-helper",
      "organization_installation_preference": "auto_install",
      "organization_installation_preference_inherited": true,
      "owner": {
        "type": "organization"
      },
      "reach": "contained",
      "served_version_id": "pluginver_01K9wPcHd4Rm2Tx8Vq6Ln3Sb",
      "served_version_pinned": true,
      "type": "plugin",
      "updated_at": "2026-03-14T09:26:53.589793Z"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

### Parameters

```ts
interface PluginListParams {
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[gt]"?: string | null; // query parameter, format: date-time
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[gte]"?: string | null; // query parameter, format: date-time
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[lt]"?: string | null; // query parameter, format: date-time
  /** RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt]. */
  "created_at[lte]"?: string | null; // query parameter, format: date-time
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** Only Plugins in this plugin marketplace (prefixed `marketplace_`). */
  marketplace_id?: string | null; // query parameter
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** `organization` for Plugins in the organization's plugin marketplaces, `user` for Plugins in members' personal plugin marketplaces. */
  owner_type?: PluginOwnerType | null; // query parameter
  /** Only Plugins in this member's personal plugin marketplaces (prefixed `user_`); a removed member's ID is accepted. */
  owner_user_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
}
```

### Types

```ts
type PluginOwnerType = "organization" | "user";
```

## Delete Plugin

- Signature: `client.organization.plugins.delete(pluginID: string, options?: RequestOptions): DeletedPlugin`
- Endpoint: `DELETE /v1/organizations/plugins/{plugin_id}`

Permanently delete a Plugin and every version it holds, exactly as when an
administrator deletes it in claude.ai. The Plugin may belong to the organization or
to a member, including a member who has since left the organization. Do not delete a
Plugin only because your pipeline did not create it: a member or an administrator
might have added it in claude.ai.

An organization-owned Plugin's installation settings go with it; a member-owned
Plugin's shares are withdrawn and its owner no longer has it.

To take an organization-owned Plugin out of use reversibly, set its
organization-wide installation setting to `not_available` instead (and
remove or change any group settings, which override it for their members). Only a
Plugin in a `manual` marketplace can be deleted here; one synchronized from a
repository is removed by removing it from the repository (400).

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedPlugin = await client.organization.plugins.delete("plugin_id");

console.log(deletedPlugin.id);
```

### Example response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "type": "plugin_deleted"
}
```

### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter
```

### Returns

```ts
interface DeletedPlugin {
  /** Always `plugin_deleted`. */
  type: "plugin_deleted";
  /** The deleted Plugin's ID. */
  plugin_id: string;
  /**
   * The deleted Plugin's ID.
   * @deprecated Use `plugin_id` instead; `id` always has the same value.
   */
  id: string;
}
```

### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Errors

### ScanFailedError

HTTP status 400, error code `scan_failed`

- `class ScanFailedError extends BadRequestError`

  The version in `plugin_version_id` did not pass its content scan, so it cannot be served.

  - `errorCode: "scan_failed"`

  - `details: ScanFailedErrorDetails`

    - `error_code: "scan_failed"`

    - `plugin_version_id: string`

### PluginNameTakenError

HTTP status 409, error code `plugin_name_taken`

- `class PluginNameTakenError extends ConflictError`

  The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent.

  - `errorCode: "plugin_name_taken"`

  - `details: PluginNameTakenErrorDetails`

    - `error_code: "plugin_name_taken"`

    - `plugin_id?: string | null`

### ScanPendingError

HTTP status 409, error code `scan_pending`

- `class ScanPendingError extends ConflictError`

  The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes.

  - `errorCode: "scan_pending"`

  - `details: ScanPendingErrorDetails`

    - `error_code: "scan_pending"`

    - `plugin_version_id: string`

### RegistrationPendingError

HTTP status 503, error code `registration_pending`

- `class RegistrationPendingError extends ServiceUnavailableError`

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

  - `errorCode: "registration_pending"`

  - `details: RegistrationPendingErrorDetails`

    - `error_code: "registration_pending"`

    - `plugin_id: string`

    - `plugin_version_id: string`

## Plugins › Versions

### Create Plugin Version

- Signature: `client.organization.plugins.versions.create(pluginID: string, body: VersionCreateParams, options?: RequestOptions): PluginVersion`
- Endpoint: `POST /v1/organizations/plugins/{plugin_id}/versions`

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

The upload is the same `multipart/form-data` as creating a Plugin: the version's
files (`files`, each part sent as `files[]`) and optional `release_notes`. The uploaded manifest's `name`
must equal the Plugin's `name`. Returns the stored version; read the Plugin back to
see which version it serves.

Only a Plugin in a `manual` marketplace takes uploads; a Plugin synchronized from
a repository gets its versions from the repository. When the Plugin is in the
organization's library marketplace, a version that adds a skill with the name of an
organization skill that this API does not list is refused with a 409: `error_code`
`skill_name_taken`, with that name in `details.skill_name`. A 503 with `error_code`
`registration_pending` means the version was stored but is not yet usable; a later
version create on the Plugin completes it.

For a worked example, see [Create a version](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=typescript#create-a-version)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import fs from "fs";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginVersion = await client.organization.plugins.versions.create("plugin_id", {
  files: [fs.createReadStream("path/to/file")]
});

console.log(pluginVersion.id);
```

#### Example response (200)

```json
{
  "id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "manifest_version": "1.2.0",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "reach": "contained",
  "release_notes": "Adds a review checklist for database migrations.",
  "type": "plugin_version"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface VersionCreateParams {
  /** The version's files: one part per file, the part's filename being the file's path within the Plugin (for example `skills/review-pr/SKILL.md`), or a single `.zip` or `.plugin` archive holding them all. On the wire each part is named `files[]`, and a part named plain `files` is not read; with cURL, `-F 'files[]=@SKILL.md;filename=skills/review-pr/SKILL.md'`. The files must include the manifest, `.claude-plugin/plugin.json`. */
  files: Array<Uploadable>;
  /** Release notes stored with the version and shown in its version history in claude.ai; up to 5,000 characters. */
  release_notes?: string; // maxLength: 5000
}
```

#### Returns

```ts
interface PluginVersion {
  /** Always `plugin_version`. */
  type: "plugin_version";
  /** The version's ID. */
  id: string;
  /** What the version contains; null when not enumerated. */
  components: Array<PluginComponent> | null;
  /** This version's content scan; null when it has not been scanned. */
  content_scan: PluginContentScan | null;
  /** RFC 3339. */
  created_at: string; // format: date-time
  /** Who uploaded this version; null when not recorded. */
  created_by: PluginActor | null;
  /** The manifest's description; null when it declares none. The value can be longer than 500 characters, the limit on `description` in an uploaded manifest. A description that the manifest takes from a `SKILL.md` is cut to its first 500 characters. So if the manifest's description is the first 500 characters of exactly one distinct skill `description` in `components`, that skill `description` is returned instead. */
  description: string | null;
  /** The manifest's display name; null when it declares none. */
  display_name: string | null;
  /** The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026). */
  manifest_version: string | null;
  /** The Plugin's ID. */
  plugin_id: string;
  /** How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`. */
  reach: PluginReach | null;
  /** As supplied with the upload; null when none were supplied. */
  release_notes: string | null;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `UnsupportedCharsetError` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `SkillNameTakenError` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

- `RegistrationPendingError` (HTTP status 503, error code `registration_pending`)

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

### List Plugin Versions

- Signature: `client.organization.plugins.versions.list(pluginID: string, query?: VersionListParams, options?: RequestOptions): PageCursor<PluginVersion>`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/versions`

List a Plugin's versions, newest first.

The first item of the first page is the version the Plugin's `latest_version_id`
refers to.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginVersion of client.organization.plugins.versions.list("plugin_id")) {
  console.log(pluginVersion.id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
      "components": [
        {
          "description": "description",
          "name": "review-pr",
          "type": "skill"
        }
      ],
      "content_scan": {
        "assessment": "warn",
        "reason": "credential_exposure",
        "status": "completed"
      },
      "created_at": "2026-03-14T09:26:53.589793Z",
      "created_by": {
        "email_address": "user@example.com",
        "type": "user_actor",
        "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
      },
      "description": "Reviews pull requests against your team's conventions.",
      "display_name": "Code Review Helper",
      "manifest_version": "1.2.0",
      "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "reach": "contained",
      "release_notes": "Adds a review checklist for database migrations.",
      "type": "plugin_version"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface VersionListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `1000`. */
  limit?: number; // query parameter, minimum: 1, maximum: 1000
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
}
```

### Get Plugin Version

- Signature: `client.organization.plugins.versions.retrieve(version: string, params: VersionRetrieveParams, options?: RequestOptions): PluginVersion`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/versions/{version}`

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginVersion = await client.organization.plugins.versions.retrieve("version", {
  plugin_id: "plugin_id"
});

console.log(pluginVersion.id);
```

#### Example response (200)

```json
{
  "id": "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
  "components": [
    {
      "description": "description",
      "name": "review-pr",
      "type": "skill"
    }
  ],
  "content_scan": {
    "assessment": "warn",
    "reason": "credential_exposure",
    "status": "completed"
  },
  "created_at": "2026-03-14T09:26:53.589793Z",
  "created_by": {
    "email_address": "user@example.com",
    "type": "user_actor",
    "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
  },
  "description": "Reviews pull requests against your team's conventions.",
  "display_name": "Code Review Helper",
  "manifest_version": "1.2.0",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "reach": "contained",
  "release_notes": "Adds a review checklist for database migrations.",
  "type": "plugin_version"
}
```

#### Parameters

```ts
/** ID of the Plugin Version (prefixed `pluginver_`), or `latest` for the newest one. */
version: string; // path parameter

interface VersionRetrieveParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

### Download Plugin Version Archive

- Signature: `client.organization.plugins.versions.download(version: string, params: VersionDownloadParams, options?: RequestOptions): Response`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/versions/{version}/content`

Download one version's `.zip` archive, exactly as stored. Downloads of Plugins from
members' personal plugin marketplaces can be recorded on the Compliance API activity
feed.

The response body is the archive (`Content-Type: application/zip`), sent as an
attachment whose filename is derived from the Plugin's name; name saved files from
the IDs in the request path, since that filename is not unique.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

Every read scope above (`read:plugins`, `read:org_audit`, and
`read:compliance_org_data`) can download the files of plugins in members' personal
marketplaces, including files that claude.ai's admin settings do not show, and a
`read:org_audit` or `read:compliance_org_data` key created for all of your parent
organization's linked organizations can do this in any organization under it that has
access to this API, by passing `organization_id`. The Compliance API activity feed can
record such a download as a `claude_plugin_archive_accessed` event, which identifies
the key, the plugin, the version, and the member. It does so only while activity
events are captured for the plugin's organization, and a record is not guaranteed even
then. The files are served whether or not the download is recorded. Downloads of
organization-owned plugins are not recorded.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const response = await client.organization.plugins.versions.download("version", {
  plugin_id: "plugin_id"
});

console.log(response);

const content = await response.blob();
console.log(content);
```

#### Parameters

```ts
/** ID of the Plugin Version (prefixed `pluginver_`). `latest` is not accepted here. */
version: string; // path parameter

interface VersionDownloadParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `CMEKKeyDisabledError` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `CMEKKeyNetworkBlockedError` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Plugins › Installation Settings

### List Plugin Installation Settings

- Signature: `client.organization.plugins.installationSettings.list(pluginID: string, query?: InstallationSettingListParams, options?: RequestOptions): PageCursor<PluginInstallationSetting>`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/installation_settings`

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

The list holds the Plugin's own organization-wide setting (absent while the Plugin
inherits its marketplace's default) and each RBAC Group's own setting. A
member-owned Plugin has shares instead, so this path returns 404 for one.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginInstallationSetting of client.organization.plugins.installationSettings.list(
  "plugin_id"
)) {
  console.log(pluginInstallationSetting.plugin_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "created_at": "2026-03-14T09:26:53.589793Z",
      "installation_preference": "auto_install",
      "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "target": {
        "type": "organization"
      },
      "type": "plugin_installation_setting",
      "updated_at": "2026-03-14T09:26:53.589793Z"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface InstallationSettingListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
  /** Only settings for this kind of target: `organization` (the organization-wide setting) or `rbac_group` (an RBAC Group's). */
  target_type?: "organization" | "rbac_group" | null; // query parameter
}
```

#### Returns

```ts
/** The installation setting an organization-owned Plugin holds for one target. It has no ID of its own: it is addressed by the Plugin's ID and the target. */
interface PluginInstallationSetting {
  /** Always `plugin_installation_setting`. */
  type: "plugin_installation_setting";
  /** When the target was first given a setting for this Plugin. */
  created_at: string; // format: date-time
  /** The setting the target holds for this Plugin. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored. */
  installation_preference: PluginInstallationPreference;
  /** The Plugin's ID. */
  plugin_id: string;
  /** Whose setting this is: `organization` (the Plugin's own organization-wide setting) or `rbac_group` (one RBAC Group's own setting). */
  target: PluginInstallationTarget;
  /** When its setting last changed. */
  updated_at: string; // format: date-time
}
```

#### Types

```ts
type PluginInstallationTarget = PluginTargetOrganization | PluginTargetRBACGroup;

interface PluginTargetOrganization {
  /** Every member of the organization. */
  type: "organization";
}

interface PluginTargetRBACGroup {
  /** An RBAC Group. */
  type: "rbac_group";
  /** The RBAC Group's ID. */
  rbac_group_id: string;
}
```

### Set Plugin Installation Setting

- Signature: `client.organization.plugins.installationSettings.update(target: string, params: InstallationSettingUpdateParams, options?: RequestOptions): PluginInstallationSetting`
- Endpoint: `POST /v1/organizations/plugins/{plugin_id}/installation_settings/{target}`

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

Writing the value a target already holds of its own changes nothing.

A member-owned Plugin has shares instead of installation settings, so this path
returns 404 for one.

Send a Plugin's installation-setting writes one at a time. If several writes for the
same Plugin arrive at the same time, the server handles them one after another and
can answer some of them with `503` instead of applying them. That `503` carries
`x-should-retry: true`, and the write is safe to repeat: wait a second or two, then
send it again.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const pluginInstallationSetting =
  await client.organization.plugins.installationSettings.update("target", {
    plugin_id: "plugin_id",
    installation_preference: "required"
  });

console.log(pluginInstallationSetting.plugin_id);
```

#### Example response (200)

```json
{
  "created_at": "2026-03-14T09:26:53.589793Z",
  "installation_preference": "auto_install",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "target": {
    "type": "organization"
  },
  "type": "plugin_installation_setting",
  "updated_at": "2026-03-14T09:26:53.589793Z"
}
```

#### Parameters

```ts
/** The target whose setting is written: the literal `organization` for the Plugin's organization-wide setting, or an RBAC Group's ID (prefixed `rbac_group_`) for that group's own setting. Writing the `organization` target stops the Plugin from inheriting its marketplace's default, even when the value written equals that default. */
target: string; // path parameter

interface InstallationSettingUpdateParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
  /** The installation setting the target is to hold for this Plugin: one of `required`, `auto_install`, `available`, `not_available`. */
  installation_preference: PluginInstallationPreference;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

### Remove Plugin Installation Setting

- Signature: `client.organization.plugins.installationSettings.remove(target: string, params: InstallationSettingRemoveParams, options?: RequestOptions): DeletedPluginInstallationSetting`
- Endpoint: `DELETE /v1/organizations/plugins/{plugin_id}/installation_settings/{target}`

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

Removing the `organization` target returns the Plugin to its marketplace's default
installation setting and leaves the groups' settings in place. Removing a group's
setting makes the group's members fall back to the Plugin's organization-wide setting
or to the settings of their other groups.

A target that holds no setting of its own returns 404 (a Plugin that already inherits
its marketplace's default holds no `organization` setting), and so does a member-owned
Plugin.

A removal counts as one of the Plugin's installation-setting writes: send all of those
writes one at a time. If several arrive for the same Plugin at the same time, the server
handles them one after another and can answer some of them with `503` and
`x-should-retry: true` instead of applying them; wait a second or two and send the
removal again. A `404` on the repeat means the setting is already gone.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

const deletedPluginInstallationSetting =
  await client.organization.plugins.installationSettings.remove("target", {
    plugin_id: "plugin_id"
  });

console.log(deletedPluginInstallationSetting.plugin_id);
```

#### Example response (200)

```json
{
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "target": {
    "type": "organization"
  },
  "type": "plugin_installation_setting_deleted"
}
```

#### Parameters

```ts
/** The target whose own setting is removed: the literal `organization` for the Plugin's organization-wide setting, or an RBAC Group's ID (prefixed `rbac_group_`) for that group's own setting. Removing the `organization` setting returns the Plugin to its marketplace's default. */
target: string; // path parameter

interface InstallationSettingRemoveParams {
  /** ID of the Plugin (prefixed `plugin_`). */
  plugin_id: string; // path parameter
}
```

#### Returns

```ts
/** Confirmation that one target's installation setting was removed, naming the Plugin and the target in place of an ID. */
interface DeletedPluginInstallationSetting {
  /** Always `plugin_installation_setting_deleted`. */
  type: "plugin_installation_setting_deleted";
  /** The Plugin's ID. */
  plugin_id: string;
  /** Whose setting was removed. */
  target: PluginInstallationTarget;
}
```

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=typescript).

- `SandboxEgressRestrictedError` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

## Plugins › Shares

### List Plugin Shares

- Signature: `client.organization.plugins.shares.list(pluginID: string, query?: ShareListParams, options?: RequestOptions): PageCursor<PluginShare>`
- Endpoint: `GET /v1/organizations/plugins/{plugin_id}/shares`

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

Shares are read-only in this API: members give and withdraw them in claude.ai. The
Plugin's `owner` gave each share listed. An organization-owned Plugin has installation
settings instead of shares, so this path returns 404 for one.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Example request

```ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
});

// Automatically fetches more pages as needed.
for await (const pluginShare of client.organization.plugins.shares.list("plugin_id")) {
  console.log(pluginShare.plugin_id);
}
```

#### Example response (200)

```json
{
  "data": [
    {
      "granted_at": "2026-03-14T09:26:53.589793Z",
      "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
      "target": {
        "type": "organization"
      },
      "type": "plugin_share"
    }
  ],
  "next_page": "page_MjAyNi0wOS0xNlQxNDowNTowOVo"
}
```

#### Parameters

```ts
/** ID of the Plugin (prefixed `plugin_`). */
pluginID: string; // path parameter

interface ShareListParams {
  /** Number of items to return per page. Defaults to `20`. Ranges from `1` to `100`. */
  limit?: number; // query parameter, minimum: 1, maximum: 100
  /** For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`. */
  organization_id?: string | null; // query parameter
  /** Optionally set to the `next_page` token from the previous response. */
  page?: string | null; // query parameter, maxLength: 2048
  /** Only shares with this kind of target: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member). */
  target_type?: "organization" | "organization_member" | "rbac_group" | null; // query parameter
}
```

#### Returns

```ts
/** One share the owner of a member-owned Plugin has given. Shares are read-only in this API and have no ID of their own. The Plugin's `owner` is the member who gave the share. */
interface PluginShare {
  /** Always `plugin_share`. */
  type: "plugin_share";
  /** When the share was given; a share whose role is later changed in claude.ai is re-granted and carries the time of that change. */
  granted_at: string; // format: date-time
  /** The Plugin's ID. */
  plugin_id: string;
  /** Who the Plugin is shared with: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member). */
  target: PluginShareTarget;
}
```

#### Types

```ts
type PluginShareTarget = PluginTargetOrganization | PluginTargetRBACGroup | PluginTargetOrganizationMember;

interface PluginTargetOrganizationMember {
  /** One member of the organization. */
  type: "organization_member";
  /** The member's User ID. */
  user_id: string;
}
```

## Types

```ts
/** The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent. */
interface PluginNameTakenErrorDetails {
  error_code: "plugin_name_taken";
  plugin_id?: string | null;
}

/** The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored. */
interface RegistrationPendingErrorDetails {
  error_code: "registration_pending";
  plugin_id: string;
  plugin_version_id: string;
}

/** The version in `plugin_version_id` did not pass its content scan, so it cannot be served. */
interface ScanFailedErrorDetails {
  error_code: "scan_failed";
  plugin_version_id: string;
}

/** The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes. */
interface ScanPendingErrorDetails {
  error_code: "scan_pending";
  plugin_version_id: string;
}
```
