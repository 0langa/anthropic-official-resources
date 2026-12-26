

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# List Code Artifacts

List Artifacts owned by organizations under the parent organization.

GET/v1/compliance/apps/code/artifacts

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/list).

List Artifacts owned by organizations under the parent organization.

Results are sorted by Artifact identifier. Pages may be short or empty
while `next_page` is still set — continue until `next_page` is absent.
Artifacts are sorted by identifier (not creation time): an Artifact
published during an export may land before the cursor and be omitted, so
for a point-in-time-complete export re-enumerate after publishing
quiesces.

Artifacts that have been permanently deleted or removed by data
retention are not returned, and neither are Artifacts owned by a
since-deleted child organization. Artifacts listed in a chat message's
`artifacts` field are a separate resource and are not returned here;
download those with
`GET /v1/compliance/apps/artifacts/{artifact_version_id}/content`.

##### Query parameters



limit: optional number

Maximum results (default: 20, max: 100)

default20

minimum1

maximum100



"organization\_ids[]": optional array of string

Filter by organization IDs (accepts `org_...` or organization UUID, up to 500). Enumerate IDs via `GET /v1/compliance/organizations`.

maxItems500

page: optional string

Opaque pagination token from a previous response's `next_page` field. Pass this to retrieve the next page of results. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.



updated\_at: optional object{ gt, gte, lt, lte }



gt: optional string

Return only Artifacts updated after this time (RFC 3339 format). See `updated_at.gte` for the completeness caveat.

formatdate-time



gte: optional string

Return only Artifacts updated at or after this time (RFC 3339 format). Time filters match an eventually-consistent index and Artifacts published before this field was recorded never match — omit the time filter for compliance-complete enumeration. For incremental export, apply a generous overlap margin between windows and dedupe by `id`: adjacent tiling silently misses items whose index update lagged their publish. Folder changes, such as sharing or unsharing a folder or moving an Artifact or folder, can change `read_mode` without changing `updated_at`, so time filters do not pick up those changes. To see an Artifact's current `read_mode`, omit the time filter.

formatdate-time



lt: optional string

Return only Artifacts updated before this time (RFC 3339 format). Multiple time operators are AND-ed to the tightest bound. See `updated_at.gte` for the completeness caveat.

formatdate-time



lte: optional string

Return only Artifacts updated at or before this time (RFC 3339 format). See `updated_at.gte` for the completeness caveat.

formatdate-time



"user\_ids[]": optional array of string

Filter by owner user IDs (up to 200). Enumerate IDs via `GET /v1/compliance/organizations/{org_uuid}/users`.

maxItems200

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



data: array of object{ id, artifact\_type, name, 7 more }

Page of Artifacts

id: string

Artifact identifier (tagged ID)



artifact\_type: "claude\_dashboards" or "claude\_design" or "claude\_design\_systems" or 6 more

Which kind of Artifact this is: `code` for a page or site that was not made from an Artifact type, whichever Claude product it came from (for example Claude Code, chat or Cowork), or the built-in Artifact type it was made from — `claude_docs` (Claude Docs), `claude_slides` (Slides), `claude_design` (Design), `claude_design_systems` (a design system), `claude_motion` (Motion), `claude_dashboards` (Dashboards) or `claude_sheets` (Claude Sheets). `other` is an Artifact made from a built-in type this list does not name yet.

One of the following:

"claude\_dashboards"

"claude\_design"

"claude\_design\_systems"

"claude\_docs"

"claude\_motion"

"claude\_sheets"

"claude\_slides"

"code"

"other"

name: string or null

The Artifact's current title, or null if none is recorded. Unlike `versions[].name`, it never falls back to a version identifier. It holds the title even when `versions` is empty, which is the case for a Claude Doc or a Claude Sheet. If nobody has named the Artifact, it can be a default title. It can differ from the title of the version that `published_version_id` names, and a Doc's title can differ from the first heading in its export.

organization\_uuid: string

Organization UUID this Artifact belongs to

owner\_user\_id: string or null

Artifact owner's user identifier (tagged ID), or null for Artifacts published by an agent session rather than a user account. When set, it survives after the owner's account is deleted or the owner leaves every organization under the parent.

published\_version\_id: string or null

Identifier of the version a non-owner viewer would render when `read_mode` permits them — the version the owner has pinned for non-owner readers if one is pinned, otherwise the owner's latest. When `read_mode` is `owner` no non-owner renders any version; the field still reports which version would be served were read\_mode widened. Null for a Claude Doc or a Claude Sheet; see `versions`.



read\_mode: "org" or "owner" or "public" or "users"

Who can view this Artifact: only its owner, a named set of users, every member of its organization, or anyone on the internet (`public`)

One of the following:

"org"

"owner"

"public"

"users"



updated\_at: string or null

Artifact last update timestamp, or null for Artifacts published before this field was recorded

formatdate-time



user: object{ id, email\_address } or null

Artifact owner with email, or null if the Artifact was published by an agent session, the owner's account has been deleted, or the owner is no longer a member of an organization the key may read

id: string

User identifier (tagged ID)

email\_address: string

User's email address



versions: array of object{ id, created\_at, name }

Up to roughly 20 most-recently-published versions of this Artifact (older versions are not retained). Metadata only — use `GET /v1/compliance/apps/code/artifacts/{artifact_id}/versions/{version_id}` to download a version's content. Empty for a Claude Doc or a Claude Sheet, because their versions hold only the web page that displays them, not the Doc's text or the Sheet's data. Download a Doc's text or a Sheet's data with `GET /v1/compliance/apps/code/artifacts/{artifact_id}/content?multi_file_format=zip`.

id: string

Opaque version identifier



created\_at: string or null

When this version was published

formatdate-time

name: string

Artifact title at this version. Falls back to the version identifier when the title for an older version is no longer retained.

has\_more: boolean

Whether `next_page` is set. May be true for a page whose next page is empty — continue until `next_page` is absent.

next\_page: string or null

Token to retrieve the next page. Use this as the 'page' parameter in your next request

List Code Artifacts

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/code/artifacts \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "cart_01Tu9VwXyZaBcDeFgHiJkLmN",
      "artifact_type": "code",
      "name": "Team dashboard",
      "organization_uuid": "a1b2c3d4-e5f6-4789-a012-3456789abcde",
      "owner_user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
      "published_version_id": "1741803761-9f3a",
      "read_mode": "org",
      "updated_at": "2025-03-14T09:05:17.456789Z",
      "user": {
        "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
        "email_address": "jane.doe@example.com"
      },
      "versions": [
        {
          "id": "1741803761-9f3a",
          "created_at": "2025-03-12T18:22:41.123456Z",
          "name": "Team dashboard"
        }
      ]
    }
  ],
  "has_more": true,
  "next_page": "cGFnZV90b2tlbl9leGFtcGxlXzE3MzQ1Njc4OTA="
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "cart_01Tu9VwXyZaBcDeFgHiJkLmN",
      "artifact_type": "code",
      "name": "Team dashboard",
      "organization_uuid": "a1b2c3d4-e5f6-4789-a012-3456789abcde",
      "owner_user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
      "published_version_id": "1741803761-9f3a",
      "read_mode": "org",
      "updated_at": "2025-03-14T09:05:17.456789Z",
      "user": {
        "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
        "email_address": "jane.doe@example.com"
      },
      "versions": [
        {
          "id": "1741803761-9f3a",
          "created_at": "2025-03-12T18:22:41.123456Z",
          "name": "Team dashboard"
        }
      ]
    }
  ],
  "has_more": true,
  "next_page": "cGFnZV90b2tlbl9leGFtcGxlXzE3MzQ1Njc4OTA="
}
```

List Code Artifacts/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fcode%2Fartifacts%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
