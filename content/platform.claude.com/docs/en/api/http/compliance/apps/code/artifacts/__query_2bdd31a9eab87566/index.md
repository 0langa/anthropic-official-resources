

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Artifacts

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts).

##### Endpoints

##### [List Code Artifacts](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/list?version=2023-06-01)

GET/v1/compliance/apps/code/artifacts

List Artifacts owned by organizations under the parent organization.

##### [Download Code Artifact Version Content](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/retrieve_version?version=2023-06-01)

GET/v1/compliance/apps/code/artifacts/{artifact\_id}/versions/{version\_id}

Streams the content of one version of an Artifact as the response body, in chunks with no `Content-Length`. With `multi_file_format=zip`, a version with more than one file, other than a Claude Doc's or a Claude Sheet's (an Artifact whose `artifact_type` is `claude_docs` or `claude_sheets`), comes back as a ZIP archive of its files.

##### [Download Code Artifact Content](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/download?version=2023-06-01)

GET/v1/compliance/apps/code/artifacts/{artifact\_id}/content

Streams an Artifact's current content as the response body, in chunks with no `Content-Length`.

##### [Delete Code Artifact](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/delete?version=2023-06-01)

DELETE/v1/compliance/apps/code/artifacts/{artifact\_id}

Permanently deletes a Code Artifact and all its versions. This is a
destructive operation that cannot be undone. A 200 response means the
deletion is initiated and the Artifact is claimed; content removal
completes asynchronously.

##### Models



ArtifactListResponse object{ id, artifact\_type, name, 7 more }

An Artifact: a page or site from a Claude product such as Claude Code,
chat or Cowork, or a document made from one of Anthropic's built-in
Artifact types (Claude Docs, Slides, Design, …). `artifact_type` says
which.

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



ArtifactDeleteResponse object{ type: "code\_artifact\_deleted", id, code\_artifact\_id }

Response for deleting a Code Artifact.



type: "code\_artifact\_deleted"

Constant string confirming deletion

defaultcode\_artifact\_deleted

code\_artifact\_id: string

The ID of the Artifact that was deleted



id: string⁠Deprecated

Use `code_artifact_id` instead; it has the same value.

Use `code_artifact_id` instead; `id` always has the same value.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fcode%2Fartifacts+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
