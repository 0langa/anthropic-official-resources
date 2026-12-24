# Analytics

API versionAPI version: Latest

LanguageLanguage: cURL

StabilityStability: Beta

##### Models



BetaAnalyticsActor = [BetaAnalyticsReportUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or [BetaAnalyticsServiceAccountActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or [BetaAnalyticsFederatedActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or [BetaAnalyticsAPIActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics)

One of the following:



BetaAnalyticsReportUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

type: "user\_actor"

Actor type. Always `"user_actor"`.

deleted: boolean

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` and `name` follow the rules described on those fields. The `user_id` is still populated for reconciliation.

email\_address: string or null

The user's current email address, including for most users who are no longer members of the organization. Null when the account has been deleted and for system-minted service accounts. Can also be withheld (null) for a user who is no longer a member.

name: string or null

The user's current full name. `"Deleted User"` when the account has been deleted, or when the user is no longer a member and the organization hides removed users' names. Otherwise null when the user has not set one, or when `email_address` is withheld.

user\_id: string

Tagged user ID.



BetaAnalyticsServiceAccountActor object{ type: "service\_account\_actor", service\_account\_id }

type: "service\_account\_actor"

service\_account\_id: string

Tagged service account ID.



BetaAnalyticsFederatedActor object{ type: "federated\_actor", provider, subject }

type: "federated\_actor"



provider: [BetaAnalyticsFederatedActorProvider](https://platform.claude.com/docs/en/api/http/beta/organization/analytics)

The trusted provider that asserted the caller's identity.

One of the following:

subject: string or null

The provider's identifier for the caller: on `aws`, the IAM principal ARN (one role is one actor across its sessions); on `gcp`, the caller's IAM principal identifier as Google Cloud reports it, such as `serviceAccount:<email>`, `user:<email>`, or a `principal://...` URI.



BetaAnalyticsAPIActor object{ type: "api\_actor", api\_key\_id }

type: "api\_actor"

api\_key\_id: string

Tagged API key ID.



BetaAnalyticsActorType = "api\_actor" or "federated\_actor" or "service\_account\_actor" or "user\_actor"

Kind of identity a row's usage is attributed to.

One of the following:

"api\_actor"

"federated\_actor"

"service\_account\_actor"

"user\_actor"



BetaAnalyticsAPIActor object{ type: "api\_actor", api\_key\_id }

type: "api\_actor"

api\_key\_id: string

Tagged API key ID.



BetaAnalyticsArtifactActivity object{ artifact\_type, artifacts\_created\_count, distinct\_user\_count, 6 more }

Artifact-creation activity for one (`artifact_type`, `is_shared`) bucket
on a given day.

Artifacts form a small finite cube — the canonical MIME type (8 values incl.
`other`) crossed with shared-vs-private — so the response is the full set of
non-empty buckets, not a ranked/paginated list. Claude Code and Cowork
artifacts report under `text/html` and are counted from 2026-08-17
onward; earlier days contain claude.ai chat artifacts only. With
`group_by[]=product` / `user_id` / `rbac_group_id` each row is further
split by the flat group keys and counts are scoped to that cut.

artifact\_type: string

Canonical artifact MIME type (e.g. `text/markdown`, `application/vnd.ant.react`, `image/svg+xml`), or `other`. Claude Code and Cowork artifacts report as `text/html`.

artifacts\_created\_count: number

Number of artifacts created in this bucket on the requested day

distinct\_user\_count: number

Number of distinct users who created artifacts in this bucket on the requested day

is\_shared: boolean

Whether the artifacts in this bucket have ever been shared (a Claude Code / Cowork artifact is shared once anyone beyond its creator may open it: named members, the whole organization, or anyone with the link).

published\_artifacts\_created\_count: number

Number of those artifacts that have been published (for Claude Code / Cowork artifacts: open to anyone with the link); never exceeds `artifacts_created_count`

product: optional string or null

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

user\_id: optional string or null

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



BetaAnalyticsArtifactGroupBy = "product" or "rbac\_group\_id" or "user\_id"

A dimension to group artifact activity by.

One of the following:

"product"

"rbac\_group\_id"

"user\_id"



BetaAnalyticsChatCoworkUnifiedChatMetrics object{ connectors\_used\_count, distinct\_artifacts\_created\_count, distinct\_connectors\_used\_count, 9 more }

Chat activity recorded while members had Chat and Cowork unified turned
on.

connectors\_used\_count: number

Same measure as `chat_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

distinct\_artifacts\_created\_count: number

Same measure as `chat_metrics.distinct_artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_connectors\_used\_count: number or null

Same measure as `chat_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_conversation\_count: number or null

Number of distinct chat conversations the user participated in while they had Chat and Cowork unified turned on. A chat can be left out on a day when all its messages count in `sessions.message_count`. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_files\_uploaded\_count: number or null

Number of distinct files linked to the user while they had Chat and Cowork unified turned on, such as files they upload and images Claude's tools return while it works. Unlike `chat_metrics.distinct_files_uploaded_count`, it often includes files Claude delivers to them in Chat. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_projects\_created\_count: number

Same measure as `chat_metrics.distinct_projects_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_projects\_used\_count: number or null

Same measure as `chat_metrics.distinct_projects_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_shared\_artifacts\_viewed\_count: number or null

Always null: shared-artifact views are not currently measured.

distinct\_skills\_used\_count: number or null

Same measure as `chat_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of chat messages sent while members had Chat and Cowork unified
turned on. A chat can start counting as a Cowork session, for example when
Claude runs code or edits a file in it. Later messages in that chat can then
count in `sessions.message_count` instead of here. So don't compare this
count directly with `chat_metrics.message_count`.

shared\_conversations\_viewed\_count: number

Same measure as `chat_metrics.shared_conversations_viewed_count`, for activity recorded while members had Chat and Cowork unified turned on.

thinking\_message\_count: number

Number of chat messages that used extended thinking while members had
Chat and Cowork unified turned on. It leaves out messages that count in
`sessions.message_count`, and `sessions` has no thinking count.



BetaAnalyticsChatCoworkUnifiedMetrics object{ chat, sessions }

Activity in Chat and Cowork unified for one user on one day: `chat` holds
chat activity and `sessions` holds Cowork session activity.



chat: [BetaAnalyticsChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { connectors\_used\_count, distinct\_artifacts\_created\_count, distinct\_connectors\_used\_count, 9 more }

Chat activity recorded while members had Chat and Cowork unified turned
on.

connectors\_used\_count: number

Same measure as `chat_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

distinct\_artifacts\_created\_count: number

Same measure as `chat_metrics.distinct_artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_connectors\_used\_count: number or null

Same measure as `chat_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_conversation\_count: number or null

Number of distinct chat conversations the user participated in while they had Chat and Cowork unified turned on. A chat can be left out on a day when all its messages count in `sessions.message_count`. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_files\_uploaded\_count: number or null

Number of distinct files linked to the user while they had Chat and Cowork unified turned on, such as files they upload and images Claude's tools return while it works. Unlike `chat_metrics.distinct_files_uploaded_count`, it often includes files Claude delivers to them in Chat. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_projects\_created\_count: number

Same measure as `chat_metrics.distinct_projects_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_projects\_used\_count: number or null

Same measure as `chat_metrics.distinct_projects_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_shared\_artifacts\_viewed\_count: number or null

Always null: shared-artifact views are not currently measured.

distinct\_skills\_used\_count: number or null

Same measure as `chat_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of chat messages sent while members had Chat and Cowork unified
turned on. A chat can start counting as a Cowork session, for example when
Claude runs code or edits a file in it. Later messages in that chat can then
count in `sessions.message_count` instead of here. So don't compare this
count directly with `chat_metrics.message_count`.

shared\_conversations\_viewed\_count: number

Same measure as `chat_metrics.shared_conversations_viewed_count`, for activity recorded while members had Chat and Cowork unified turned on.

thinking\_message\_count: number

Number of chat messages that used extended thinking while members had
Chat and Cowork unified turned on. It leaves out messages that count in
`sessions.message_count`, and `sessions` has no thinking count.



sessions: [BetaAnalyticsChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { action\_count, artifacts\_created\_count, connectors\_used\_count, 14 more }

Cowork session activity recorded while members had Chat and Cowork
unified turned on.

action\_count: number

Same measure as `cowork_metrics.action_count`, for activity recorded while members had Chat and Cowork unified turned on.

artifacts\_created\_count: number

Same measure as `cowork_metrics.artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

connectors\_used\_count: number

Same measure as `cowork_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

dispatch\_turn\_count: number

Same measure as `cowork_metrics.dispatch_turn_count`, for activity recorded while members had Chat and Cowork unified turned on.

distinct\_connectors\_used\_count: number or null

Same measure as `cowork_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_plugins\_used\_count: number or null

Same measure as `cowork_metrics.distinct_plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Same measure as `cowork_metrics.distinct_session_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Same measure as `cowork_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

edit\_tool\_count: number or null

Same measure as `cowork_metrics.edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

file\_edit\_count: number or null

Same measure as `cowork_metrics.file_edit_count`, for activity recorded while members had Chat and Cowork unified turned on.

message\_count: number

Same measure as `cowork_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

multi\_edit\_tool\_count: number or null

Same measure as `cowork_metrics.multi_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. Claude no longer has a multi-edit tool, so expect 0 when not null; each edit is now a separate Edit tool call, counted in `edit_tool_count` and `file_edit_count`.

notebook\_edit\_tool\_count: number or null

Same measure as `cowork_metrics.notebook_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

plugins\_used\_count: number or null

Same measure as `cowork_metrics.plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

sessions\_with\_file\_edits\_count: number or null

Same measure as `cowork_metrics.sessions_with_file_edits_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

skills\_used\_count: number

Same measure as `cowork_metrics.skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

write\_tool\_count: number or null

Same measure as `cowork_metrics.write_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.



BetaAnalyticsChatCoworkUnifiedSessionsMetrics object{ action\_count, artifacts\_created\_count, connectors\_used\_count, 14 more }

Cowork session activity recorded while members had Chat and Cowork
unified turned on.

action\_count: number

Same measure as `cowork_metrics.action_count`, for activity recorded while members had Chat and Cowork unified turned on.

artifacts\_created\_count: number

Same measure as `cowork_metrics.artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

connectors\_used\_count: number

Same measure as `cowork_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

dispatch\_turn\_count: number

Same measure as `cowork_metrics.dispatch_turn_count`, for activity recorded while members had Chat and Cowork unified turned on.

distinct\_connectors\_used\_count: number or null

Same measure as `cowork_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_plugins\_used\_count: number or null

Same measure as `cowork_metrics.distinct_plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Same measure as `cowork_metrics.distinct_session_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Same measure as `cowork_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

edit\_tool\_count: number or null

Same measure as `cowork_metrics.edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

file\_edit\_count: number or null

Same measure as `cowork_metrics.file_edit_count`, for activity recorded while members had Chat and Cowork unified turned on.

message\_count: number

Same measure as `cowork_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

multi\_edit\_tool\_count: number or null

Same measure as `cowork_metrics.multi_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. Claude no longer has a multi-edit tool, so expect 0 when not null; each edit is now a separate Edit tool call, counted in `edit_tool_count` and `file_edit_count`.

notebook\_edit\_tool\_count: number or null

Same measure as `cowork_metrics.notebook_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

plugins\_used\_count: number or null

Same measure as `cowork_metrics.plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

sessions\_with\_file\_edits\_count: number or null

Same measure as `cowork_metrics.sessions_with_file_edits_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

skills\_used\_count: number

Same measure as `cowork_metrics.skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

write\_tool\_count: number or null

Same measure as `cowork_metrics.write_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.



BetaAnalyticsChatMetrics object{ connectors\_used\_count, distinct\_artifacts\_created\_count, distinct\_connectors\_used\_count, 9 more }

Claude.ai activity metrics for a single user on a given day.

connectors\_used\_count: number

Number of MCP connector invocations.

distinct\_artifacts\_created\_count: number

Number of distinct artifacts created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_connectors\_used\_count: number or null

Distinct claude.ai connectors this user used. Excludes calls whose connector could not be identified and all calls from organizations with zero data retention. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_conversation\_count: number or null

Number of distinct conversations the user participated in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_files\_uploaded\_count: number or null

Number of distinct files linked to the user. This includes files they upload and images Claude's tools return while it works, but usually not files Claude delivers to them in Chat. An image or PDF uploaded to a chat while code execution and file creation is on often counts as two files. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_projects\_created\_count: number

Number of distinct projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_projects\_used\_count: number or null

Number of distinct projects used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_shared\_artifacts\_viewed\_count: number or null

Number of distinct shared artifacts the user viewed. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent

shared\_conversations\_viewed\_count: number

Number of times the user opened a shared conversation in a project

thinking\_message\_count: number

Number of messages that used extended thinking



BetaAnalyticsClaudeCodeMetrics object{ core\_metrics, tool\_actions }

Claude Code activity metrics for a single user on a given day.



core\_metrics: [BetaAnalyticsCoreCodeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { artifacts\_created\_count, commit\_count, distinct\_session\_count, 2 more }

Core Claude Code activity metrics for a single user on a given day.

artifacts\_created\_count: number

Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

commit\_count: number

Number of commits made via Claude Code

distinct\_session\_count: number or null

Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count.



lines\_of\_code: [BetaAnalyticsLinesOfCode](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { added\_count, removed\_count }

Lines of code added and removed via Claude Code.

added\_count: number

Lines of code added

removed\_count: number

Lines of code removed

pull\_request\_count: number

Number of pull requests created via Claude Code



tool\_actions: [BetaAnalyticsToolActions](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { edit\_tool, multi\_edit\_tool, notebook\_edit\_tool, write\_tool }

Per-tool accepted/rejected counts for Claude Code file modification tools.



BetaAnalyticsClaudeTagCategory = "dm" or "engaged" or "monitoring" or 2 more

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"



BetaAnalyticsClaudeTagMetrics object{ active\_day\_count, active\_message\_count }

Claude Tag activity metrics for a single linked user on a given day.

active\_day\_count: number or null

1 on a day the user was active in Claude Tag in Slack, otherwise 0. Summed over the window in date-range mode, so it is the number of active days; on grouped rows, the total of each member's active days. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured.

active\_message\_count: number or null

Number of the user's Slack messages that made them active: @-mentions, direct messages, group direct message asks, and thread posts Claude answered. Other messages are not counted. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured.



BetaAnalyticsConnectorActivity object{ chat\_metrics, claude\_code\_metrics, connector\_display\_name, 14 more }

Per-connector activity data for a given day.



chat\_metrics: [BetaAnalyticsConnectorChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_conversation\_connector\_used\_count }

Claude.ai activity metrics for a single connector on a given day.

distinct\_conversation\_connector\_used\_count: number or null

Number of distinct conversations in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



claude\_code\_metrics: [BetaAnalyticsConnectorClaudeCodeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

Claude Code activity metrics for a single connector on a given day.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Claude Code sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

connector\_display\_name: string or null

Human-readable display name for rows whose `connector_name` is an opaque connector id rather than a readable name, resolved at request time from the organization's connectors (including connectors that have since been removed). `connector_name` remains the row's stable key for sorting and pagination, and `filter[]=connector_name:{value}` also matches these rows by display name. Display names are not unique, and the same connector's claude.ai usage can appear under a separate row with a readable `connector_name`. Null when `connector_name` is already a readable name, when the id cannot be resolved to one of the organization's connectors, or when display-name resolution is not enabled for this organization.

connector\_name: string

Name of the connector. Some rows carry an opaque connector id here instead of a readable name; `connector_display_name` holds the resolved name for those rows.



cowork\_metrics: [BetaAnalyticsConnectorCoworkMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

Cowork activity metrics for a single connector on a given day.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Cowork sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_user\_count: number

Number of distinct users who used the connector on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

individual\_auth\_distinct\_user\_count: number or null

Number of distinct users whose use of this connector on the requested day ran on their own individual credential, connected through their own consent flow. Companion bucket to `managed_auth_distinct_user_count`, which carries the measurement, attribution, and null rules. Users whose requests used no stored credential count in neither bucket.

managed\_auth\_distinct\_user\_count: number or null

Number of distinct users whose use of this connector on the requested day ran on Enterprise Managed Auth (an organization-managed credential provisioned through the organization's identity provider), read from the token record each request used. Null, never 0, when managed-auth reporting is not enabled for the organization, the value cannot be attributed to the row, no credentialed requests and no managed-token mint events (a managed credential being provisioned for a user's use of the connector) were observed that day, or the day predates 2026-07-01, the first day the backing data exists (forward-only data, no backfill). When credentialed requests or mint events were observed and attributed, both managed-auth fields populate, reporting 0 for a bucket with no users; the two counts are independent, not a partition — a user whose requests that day used both kinds of credential counts in both. Mint events carry user but not surface attribution, so they count as observed auth activity on `user_id` and `rbac_group_id` cuts — attributed to the user the credential was provisioned for — but never on a cut that references `product` (group or filter). Date-range rollup mode (`starting_date`/`ending_date`) computes both fields exactly over the window — distinct users with at least one qualifying day — when the whole window starts on or after 2026-07-01, with the null-versus-0 and mint-event rules applying with the window in place of the day; a range starting earlier reports every managed-auth field as null, never a partial-window value.



office\_metrics: [BetaAnalyticsConnectorOfficeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { excel, outlook, powerpoint, word }

Office Agent activity metrics for a single connector on a given day, broken out by Office product.

read\_call\_count: number or null

Number of connector tool calls on the requested day whose trusted read-only annotation marked them read-only. Call count, not distinct users. Every call recorded on a classified surface lands in exactly one of `read_call_count`, `write_call_count`, or `unclassified_call_count`, so the three sum to the day's classified calls. Classification is forward-only per surface: claude.ai from 2026-06-01, Claude Code from 2026-05-30, Claude in Office from 2026-05-29, Cowork from 2026-06-02 (Cowork clients predating annotation forwarding land in `unclassified_call_count`). Null, never 0, when the value cannot be stated: the read/write split is not enabled for this organization, or the day predates 2026-05-29. For a date-range total, sum the per-day values, but treat a window that extends before 2026-05-29 as null rather than summing only its covered days — date-range rollup mode (`starting_date`/`ending_date`) applies both rules server-side.

unclassified\_call\_count: number or null

Number of connector tool calls on the requested day with no trusted read-only annotation — the annotation is optional in the MCP spec and is discarded when connector access controls are active, so unclassified calls are common. This field shows how much of the day's classified activity the read/write split actually covers. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.

write\_call\_count: number or null

Number of connector tool calls on the requested day whose trusted read-only annotation marked them not read-only. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.



chat\_cowork\_unified\_metrics: optional [BetaAnalyticsConnectorChatCoworkUnifiedMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { chat, sessions } or null

Connector use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available.



chat: [BetaAnalyticsConnectorChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_conversation\_connector\_used\_count }

A connector's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

distinct\_conversation\_connector\_used\_count: number or null

Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



sessions: [BetaAnalyticsConnectorChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

A connector's use in Cowork sessions recorded while members had
Chat and Cowork unified turned on.

distinct\_session\_connector\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

product: optional string or null

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

user\_id: optional string or null

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



BetaAnalyticsConnectorChatCoworkUnifiedChatMetrics object{ distinct\_conversation\_connector\_used\_count }

A connector's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

distinct\_conversation\_connector\_used\_count: number or null

Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorChatCoworkUnifiedMetrics object{ chat, sessions }

A connector's use in Chat and Cowork unified on one day: `chat` holds its
use in chat conversations and `sessions` its use in Cowork sessions.



chat: [BetaAnalyticsConnectorChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_conversation\_connector\_used\_count }

A connector's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

distinct\_conversation\_connector\_used\_count: number or null

Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



sessions: [BetaAnalyticsConnectorChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

A connector's use in Cowork sessions recorded while members had
Chat and Cowork unified turned on.

distinct\_session\_connector\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorChatCoworkUnifiedSessionsMetrics object{ distinct\_session\_connector\_used\_count }

A connector's use in Cowork sessions recorded while members had
Chat and Cowork unified turned on.

distinct\_session\_connector\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorChatMetrics object{ distinct\_conversation\_connector\_used\_count }

Claude.ai activity metrics for a single connector on a given day.

distinct\_conversation\_connector\_used\_count: number or null

Number of distinct conversations in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorClaudeCodeMetrics object{ distinct\_session\_connector\_used\_count }

Claude Code activity metrics for a single connector on a given day.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Claude Code sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorCoworkMetrics object{ distinct\_session\_connector\_used\_count }

Cowork activity metrics for a single connector on a given day.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Cowork sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorGroupBy = "product" or "rbac\_group\_id" or "user\_id"

A dimension to group connector activity by.

One of the following:

"product"

"rbac\_group\_id"

"user\_id"



BetaAnalyticsConnectorOfficeMetrics object{ excel, outlook, powerpoint, word }

Office Agent activity metrics for a single connector on a given day, broken out by Office product.



excel: [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

Office Agent activity metrics for a single connector on a given day within one Office product.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



outlook: [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

Office Agent activity metrics for a single connector on a given day within one Office product.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



powerpoint: [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

Office Agent activity metrics for a single connector on a given day within one Office product.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



word: [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_connector\_used\_count }

Office Agent activity metrics for a single connector on a given day within one Office product.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsConnectorOfficeProductMetrics object{ distinct\_session\_connector\_used\_count }

Office Agent activity metrics for a single connector on a given day within one Office product.

distinct\_session\_connector\_used\_count: number or null

Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsContextWindow = "0-200k" or "200k-1M"

One of the following:

"0-200k"

"200k-1M"



BetaAnalyticsCoreCodeMetrics object{ artifacts\_created\_count, commit\_count, distinct\_session\_count, 2 more }

Core Claude Code activity metrics for a single user on a given day.

artifacts\_created\_count: number

Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

commit\_count: number

Number of commits made via Claude Code

distinct\_session\_count: number or null

Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count.



lines\_of\_code: [BetaAnalyticsLinesOfCode](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { added\_count, removed\_count }

Lines of code added and removed via Claude Code.

added\_count: number

Lines of code added

removed\_count: number

Lines of code removed

pull\_request\_count: number

Number of pull requests created via Claude Code



BetaAnalyticsCostBucketedResult object{ amount, claude\_tag\_category, claude\_tag\_user\_id, 12 more }

amount: string

Amount (post-discount, pre-credit) in fractional cents.



claude\_tag\_category: [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string or null

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



cost\_type: [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

One of the following:

"code\_execution"

"tokens"

"web\_search"



currency: string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



inference\_geo: "global" or "us" or null

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

list\_amount: string

List-price amount (pre-discount) in fractional cents.

model: string or null

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution or some flat fees.

product: string or null

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, `chat_cowork_unified`, `claude_meetings`, and `science`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead. `cc_security_autopatch` is work that Claude Security runs for the organization. Some unattributed usage is reported as "other".

rbac\_group\_id: string or null

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number or null

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

slack\_channel\_id: string or null

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack, for some Claude Tag usage that has no channel recorded, and for usage recorded before channel attribution was enabled.



speed: "fast" or "standard" or null

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"



token\_type: [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"



BetaAnalyticsCostReportTimeBucket object{ ending\_at, results, starting\_at }



ending\_at: string

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



results: array of [BetaAnalyticsCostBucketedResult](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { amount, claude\_tag\_category, claude\_tag\_user\_id, 12 more }

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).

amount: string

Amount (post-discount, pre-credit) in fractional cents.



claude\_tag\_category: [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string or null

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



cost\_type: [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

One of the following:

"code\_execution"

"tokens"

"web\_search"



currency: string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



inference\_geo: "global" or "us" or null

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

list\_amount: string

List-price amount (pre-discount) in fractional cents.

model: string or null

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution or some flat fees.

product: string or null

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, `chat_cowork_unified`, `claude_meetings`, and `science`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead. `cc_security_autopatch` is work that Claude Security runs for the organization. Some unattributed usage is reported as "other".

rbac\_group\_id: string or null

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number or null

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

slack\_channel\_id: string or null

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack, for some Claude Tag usage that has no channel recorded, and for usage recorded before channel attribution was enabled.



speed: "fast" or "standard" or null

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"



token\_type: [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"



starting\_at: string

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time



BetaAnalyticsCostType = "code\_execution" or "tokens" or "web\_search"

One of the following:

"code\_execution"

"tokens"

"web\_search"



BetaAnalyticsCostUsersItem object{ actor, amount, claude\_tag\_category, 15 more }



actor: [BetaAnalyticsUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics)

The user this row's usage or cost is attributed to. Always a `user_actor`.

One of the following:



BetaAnalyticsUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

type: "user\_actor"

Actor type. Always `"user_actor"`.

deleted: boolean

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` and `name` follow the rules described on those fields. The `user_id` is still populated for reconciliation.

email\_address: string or null

The user's email address, including for most users who are no longer members of the organization or its associated organizations. Null when the account has been deleted and for system-minted service accounts, which have no person's mailbox behind them (check `name`). Can also be withheld (null) for a user who is no longer a member.

name: string or null

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users, unless `email_address` is withheld. The name is then null too. Rows for system-minted service accounts render the service name (for example, `"Claude Security"`) or null.

user\_id: string

Tagged user ID.

amount: string

Amount (post-discount, pre-credit) in fractional cents (minor units).



claude\_tag\_category: [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string or null

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



cost\_type: [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Cost component breakdown; null when returning the combined total.

One of the following:

"code\_execution"

"tokens"

"web\_search"



currency: string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



ending\_at: string or null

End of the row's UTC time bucket (exclusive), as an RFC 3339 timestamp; equal to `starting_at` plus one `bucket_width`. Null unless `bucket_width` is set.

formatdate-time



inference\_geo: "global" or "us" or null

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

list\_amount: string

List-price amount (pre-discount) in fractional cents.

model: string or null

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution or some flat fees.

product: string or null

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, `chat_cowork_unified`, `claude_meetings`, and `science`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead. `cc_security_autopatch` is work that Claude Security runs for the organization. Some unattributed usage is reported as "other".

rbac\_group\_id: string or null

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number or null

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

slack\_channel\_id: string or null

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack, for some Claude Tag usage that has no channel recorded, and for usage recorded before channel attribution was enabled.



speed: "fast" or "standard" or null

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"



starting\_at: string or null

Start of the row's UTC time bucket (inclusive), as an RFC 3339 timestamp. Null unless `bucket_width` is set; without `bucket_width`, each row aggregates the requested range with `starting_at` and `ending_at` each rounded down to the hour.

formatdate-time



token\_type: [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Token type when `cost_type` is `tokens`; null otherwise.

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"



BetaAnalyticsCoworkMetrics object{ action\_count, artifacts\_created\_count, connectors\_used\_count, 14 more }

Cowork activity metrics for a single user on a given day.

action\_count: number

Number of tool actions completed in Cowork sessions

artifacts\_created\_count: number

Number of artifacts created in Cowork sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

connectors\_used\_count: number

Total number of connector invocations in Cowork sessions

dispatch\_turn\_count: number

Number of Dispatch (background agent) turns completed

distinct\_connectors\_used\_count: number or null

Number of distinct connectors used in Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_plugins\_used\_count: number or null

Number of distinct plugins used in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used in Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

edit\_tool\_count: number or null

Number of successful Edit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

file\_edit\_count: number or null

Number of successful file-edit tool calls (Edit, MultiEdit, Write, NotebookEdit) in Cowork sessions. Null, never 0, while the file-edit metrics are not enabled for this organization.

message\_count: number

Number of messages sent in Cowork sessions

multi\_edit\_tool\_count: number or null

Number of successful MultiEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

notebook\_edit\_tool\_count: number or null

Number of successful NotebookEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

plugins\_used\_count: number or null

Total number of plugin invocations in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization.

sessions\_with\_file\_edits\_count: number or null

Number of distinct Cowork sessions with at least one successful file-edit tool call. Null while the file-edit metrics are not enabled for this organization. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

skills\_used\_count: number

Total number of skill invocations in Cowork sessions

write\_tool\_count: number or null

Number of successful Write tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.



BetaAnalyticsDesignMetrics object{ distinct\_projects\_created\_count, distinct\_projects\_used\_count, distinct\_session\_count, message\_count }

Claude Design activity metrics for a single user on a given day.

distinct\_projects\_created\_count: number

Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_projects\_used\_count: number or null

Number of distinct Claude Design projects the user worked in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Claude Design sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent in Claude Design sessions



BetaAnalyticsFederatedActor object{ type: "federated\_actor", provider, subject }

type: "federated\_actor"



provider: [BetaAnalyticsFederatedActorProvider](https://platform.claude.com/docs/en/api/http/beta/organization/analytics)

The trusted provider that asserted the caller's identity.

One of the following:



BetaAnalyticsFederatedActorAWSProvider object{ type: "aws", account\_id, signed\_principal }

type: "aws"

account\_id: string

The AWS account the organization is bound to.

signed\_principal: string

The AWS-signed ARN of the IAM principal that made the requests.



BetaAnalyticsFederatedActorAzureProvider object{ type: "azure", subscription\_id }

type: "azure"

subscription\_id: string

The Azure subscription the organization is bound to.



BetaAnalyticsFederatedActorGCPProvider object{ type: "gcp", project\_number }

type: "gcp"

project\_number: string

The Google Cloud project the organization is bound to.



BetaAnalyticsFederatedActorOIDCProvider object{ type: "oidc", issuer }

type: "oidc"

issuer: string or null

The federation issuer's URL.

subject: string or null

The provider's identifier for the caller: on `aws`, the IAM principal ARN (one role is one actor across its sessions); on `gcp`, the caller's IAM principal identifier as Google Cloud reports it, such as `serviceAccount:<email>`, `user:<email>`, or a `principal://...` URI.



BetaAnalyticsFederatedActorAWSProvider object{ type: "aws", account\_id, signed\_principal }

type: "aws"

account\_id: string

The AWS account the organization is bound to.

signed\_principal: string

The AWS-signed ARN of the IAM principal that made the requests.



BetaAnalyticsFederatedActorAzureProvider object{ type: "azure", subscription\_id }

type: "azure"

subscription\_id: string

The Azure subscription the organization is bound to.



BetaAnalyticsFederatedActorGCPProvider object{ type: "gcp", project\_number }

type: "gcp"

project\_number: string

The Google Cloud project the organization is bound to.



BetaAnalyticsFederatedActorOIDCProvider object{ type: "oidc", issuer }

type: "oidc"

issuer: string or null

The federation issuer's URL.



BetaAnalyticsFederatedActorProvider = [BetaAnalyticsFederatedActorAWSProvider](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or [BetaAnalyticsFederatedActorAzureProvider](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or [BetaAnalyticsFederatedActorGCPProvider](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or [BetaAnalyticsFederatedActorOIDCProvider](https://platform.claude.com/docs/en/api/http/beta/organization/analytics)

One of the following:



BetaAnalyticsFederatedActorAWSProvider object{ type: "aws", account\_id, signed\_principal }

type: "aws"

account\_id: string

The AWS account the organization is bound to.

signed\_principal: string

The AWS-signed ARN of the IAM principal that made the requests.



BetaAnalyticsFederatedActorAzureProvider object{ type: "azure", subscription\_id }

type: "azure"

subscription\_id: string

The Azure subscription the organization is bound to.



BetaAnalyticsFederatedActorGCPProvider object{ type: "gcp", project\_number }

type: "gcp"

project\_number: string

The Google Cloud project the organization is bound to.



BetaAnalyticsFederatedActorOIDCProvider object{ type: "oidc", issuer }

type: "oidc"

issuer: string or null

The federation issuer's URL.



BetaAnalyticsGroupedCostType = "code\_execution" or "session\_usage" or "tokens" or "web\_search"

One of the following:

"code\_execution"

"session\_usage"

"tokens"

"web\_search"



BetaAnalyticsInferenceGeoFilter = "global" or "not\_available" or "us"

One of the following:

"global"

"not\_available"

"us"



BetaAnalyticsLinesOfCode object{ added\_count, removed\_count }

Lines of code added and removed via Claude Code.

added\_count: number

Lines of code added

removed\_count: number

Lines of code removed



BetaAnalyticsOfficeMetrics object{ excel, outlook, powerpoint, word }

Office Agent activity metrics for a single user on a given day, broken out by Office product.



excel: [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { connectors\_used\_count, distinct\_connectors\_used\_count, distinct\_session\_count, 3 more }

Office Agent activity metrics for a single user on a given day within one Office product.

connectors\_used\_count: number

Number of MCP connector invocations

distinct\_connectors\_used\_count: number or null

Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent

skills\_used\_count: number

Number of skill invocations



outlook: [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { connectors\_used\_count, distinct\_connectors\_used\_count, distinct\_session\_count, 3 more }

Office Agent activity metrics for a single user on a given day within one Office product.

connectors\_used\_count: number

Number of MCP connector invocations

distinct\_connectors\_used\_count: number or null

Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent

skills\_used\_count: number

Number of skill invocations



powerpoint: [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { connectors\_used\_count, distinct\_connectors\_used\_count, distinct\_session\_count, 3 more }

Office Agent activity metrics for a single user on a given day within one Office product.

connectors\_used\_count: number

Number of MCP connector invocations

distinct\_connectors\_used\_count: number or null

Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent

skills\_used\_count: number

Number of skill invocations



word: [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { connectors\_used\_count, distinct\_connectors\_used\_count, distinct\_session\_count, 3 more }

Office Agent activity metrics for a single user on a given day within one Office product.

connectors\_used\_count: number

Number of MCP connector invocations

distinct\_connectors\_used\_count: number or null

Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent

skills\_used\_count: number

Number of skill invocations



BetaAnalyticsOfficeProductMetrics object{ connectors\_used\_count, distinct\_connectors\_used\_count, distinct\_session\_count, 3 more }

Office Agent activity metrics for a single user on a given day within one Office product.

connectors\_used\_count: number

Number of MCP connector invocations

distinct\_connectors\_used\_count: number or null

Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_skills\_used\_count: number or null

Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent

skills\_used\_count: number

Number of skill invocations



BetaAnalyticsOrder = "asc" or "desc"

Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted.

One of the following:

"asc"

"desc"



BetaAnalyticsPluginActivity object{ claude\_code\_metrics, cowork\_metrics, distinct\_user\_count, 11 more }

Per-plugin install + invocation activity for a given day.

With `group_by[]=user_id` / `rbac_group_id` / `product` (`cowork`,
`claude_code` and `chat_cowork_unified` only on this endpoint) each row is
one (plugin, user), (plugin, group), or (plugin, product) cut: the flat
`user_id` / `rbac_group_id` / `product` keys carry the cut and the counts
are scoped to it.



claude\_code\_metrics: [BetaAnalyticsPluginClaudeCodeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_plugin\_used\_count }

Claude Code activity metrics for a single plugin on a given day.

distinct\_session\_plugin\_used\_count: number or null

Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



cowork\_metrics: [BetaAnalyticsPluginCoworkMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_plugin\_used\_count }

Cowork activity metrics for a single plugin on a given day.

distinct\_session\_plugin\_used\_count: number or null

Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.

distinct\_user\_count: number

Number of distinct users with recorded install or invocation activity for the plugin on the requested day (install-only users count), or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

install\_count: number or null

Number of distinct users who installed the plugin on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

invocation\_count: number

Number of plugin invocations on the requested day

organization\_plugin\_id: string or null

ID of the organization's own plugin, as the Plugins API returns it. Null for other plugins, and if the ID isn't known. A future API version will return it as `plugin_id` instead.

plugin\_id: string or null

Same as `qualified_plugin_name`. A future API version will return the plugin's ID here instead.

plugin\_name: string

Name of the plugin

qualified\_plugin\_name: string or null

Plugin and marketplace name (e.g. `serena@claude-plugins-official`). Null if it isn't known.



chat\_cowork\_unified\_metrics: optional [BetaAnalyticsPluginChatCoworkUnifiedMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_plugin\_used\_count } or null

Plugin use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available.

distinct\_session\_plugin\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_plugin_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Null on aggregated rows where a distinct count cannot be computed.

product: optional string or null

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

user\_id: optional string or null

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



BetaAnalyticsPluginChatCoworkUnifiedMetrics object{ distinct\_session\_plugin\_used\_count }

A plugin's use in Cowork sessions recorded while members had Chat
and Cowork unified turned on.

distinct\_session\_plugin\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_plugin_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsPluginClaudeCodeMetrics object{ distinct\_session\_plugin\_used\_count }

Claude Code activity metrics for a single plugin on a given day.

distinct\_session\_plugin\_used\_count: number or null

Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsPluginCoworkMetrics object{ distinct\_session\_plugin\_used\_count }

Cowork activity metrics for a single plugin on a given day.

distinct\_session\_plugin\_used\_count: number or null

Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsPluginGroupBy = "product" or "rbac\_group\_id" or "user\_id"

A dimension to group plugin activity by.

One of the following:

"product"

"rbac\_group\_id"

"user\_id"



BetaAnalyticsProductFilter = "chat" or "chat\_cowork\_unified" or "claude-tag" or 7 more

Publicly documented product surfaces. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead.

One of the following:

"chat"

"chat\_cowork\_unified"

"claude-tag"

"claude\_code"

"claude\_design"

"claude\_in\_chrome"

"claude\_meetings"

"cowork"

"office\_agent"

"science"



BetaAnalyticsProjectActivity object{ created\_at, created\_by, distinct\_conversation\_count, 7 more }

Per-project activity data for a given day.



created\_at: string or null

Project creation timestamp in RFC 3339 format. Null if the project was deleted before attribution was recorded.

formatdate-time



created\_by: [BetaAnalyticsUser](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { type: "user", id, email\_address } or null

User who created the project. Null if the project was deleted before attribution was recorded, or if the creator's account no longer exists.



type: "user"

Object type. Always `user`.

defaultuser

id: string

Tagged user identifier (e.g. `user_...`)

email\_address: string

Email address of the user

distinct\_conversation\_count: number or null

Number of distinct conversations in the project. Null on aggregated rows where a distinct count cannot be computed.

distinct\_user\_count: number

Number of distinct users who used the project on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

message\_count: number

Number of messages sent in the project on the requested day

project\_id: string

Tagged project identifier (e.g. `claude_proj_...`)

project\_name: string

Name of the project

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

user\_id: optional string or null

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



BetaAnalyticsProjectCreatorActor object{ type: "user\_actor", email\_address, user\_id }

The user who created the project, identified by user ID and email
address.



type: "user\_actor"

Actor type. Always `user_actor`.

defaultuser\_actor

email\_address: string

Email address of the user

user\_id: string

Tagged user identifier (e.g. `user_...`)



BetaAnalyticsProjectGroupBy = "rbac\_group\_id" or "user\_id"

A dimension to group chat project activity by.

One of the following:

"rbac\_group\_id"

"user\_id"



BetaAnalyticsReportUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

type: "user\_actor"

Actor type. Always `"user_actor"`.

deleted: boolean

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` and `name` follow the rules described on those fields. The `user_id` is still populated for reconciliation.

email\_address: string or null

The user's current email address, including for most users who are no longer members of the organization. Null when the account has been deleted and for system-minted service accounts. Can also be withheld (null) for a user who is no longer a member.

name: string or null

The user's current full name. `"Deleted User"` when the account has been deleted, or when the user is no longer a member and the organization hides removed users' names. Otherwise null when the user has not set one, or when `email_address` is withheld.

user\_id: string

Tagged user ID.



BetaAnalyticsScienceMetrics object{ delegation\_count, distinct\_session\_count, message\_count, 2 more }

Claude Science activity metrics for a single user on a given day.

delegation\_count: number

Number of delegations (handoffs to a specialized agent) in Claude Science sessions

distinct\_session\_count: number or null

Number of distinct Claude Science sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent in Claude Science sessions

remote\_compute\_job\_count: number

Number of remote compute jobs launched from Claude Science sessions

skills\_used\_count: number

Total number of skill invocations in Claude Science sessions



BetaAnalyticsServerToolUse object{ web\_search\_requests }

web\_search\_requests: number

The number of web search requests made.



BetaAnalyticsServiceAccountActor object{ type: "service\_account\_actor", service\_account\_id }

type: "service\_account\_actor"

service\_account\_id: string

Tagged service account ID.



BetaAnalyticsServiceTier = "batch" or "flex" or "flex\_discount" or 3 more

One of the following:

"batch"

"flex"

"flex\_discount"

"priority"

"priority\_on\_demand"

"standard"



BetaAnalyticsSessionProjectActivity object{ attributed\_list\_price, created\_at, created\_by, 12 more }

Per-project activity data for a given day, for projects in the new
projects experience.

attributed\_list\_price: string or null

List-price (rate-card) value of the requests sessions made in this project, as a decimal string in the minor unit of `currency`. Undiscounted, and it does not tie to billed spend. Null under the same conditions as `estimated_overage_spend`.



created\_at: string or null

Project creation timestamp in RFC 3339 format. Null if no creation was recorded.

formatdate-time



created\_by: [BetaAnalyticsProjectCreatorActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { type: "user\_actor", email\_address, user\_id } or null

User who created the project. Null if no creation was recorded, or if the creator's account no longer exists.



type: "user\_actor"

Actor type. Always `user_actor`.

defaultuser\_actor

email\_address: string

Email address of the user

user\_id: string

Tagged user identifier (e.g. `user_...`)

currency: string or null

Currency for this row's monetary fields (`estimated_overage_spend` and `attributed_list_price`), as an uppercase ISO-4217 code. Always "USD" when either amount is populated; null whenever both amounts are null.

distinct\_session\_count: number or null

Number of sessions (the project chat or a thread) that made at least one request to Claude. A failed or cancelled request counts only if its list price is above zero. Null on aggregated rows where a distinct count cannot be computed.

distinct\_user\_count: number

Number of distinct users with activity in the project on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. A user has activity if they sent a message, or if a session or routine they started made a request to Claude. A failed or cancelled request counts only if its list price is above zero.

estimated\_overage\_spend: string or null

Estimated overage spend attributed to this project, as a decimal string in the minor unit of `currency` (cents for USD): an allocation of each member's daily post-discount, pre-credit metered overage spend on each product these sessions billed under, across that member's projects, in proportion to the list price of the requests their sessions made in each. Usage outside a project is not represented. An estimate, not a billing number. Null when spend reporting is not enabled for this organization or spend data is temporarily unavailable. Date-range rollup mode returns the window's sum.

message\_count: number

Number of messages users sent in the project on the requested day

project\_id: string

Tagged project identifier (e.g. `chan_...`)

project\_name: string or null

Name a member gave the project. Null when there is no name to show: the project has no name, is private, is deleted, or cannot be resolved.



project\_status: [BetaAnalyticsSessionProjectStatus](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

State of the project now, not on the requested day. `active` or `archived`, or null when the project is deleted or cannot be resolved. More values may be added.

One of the following:

"active"

"archived"

product: optional string or null

Product the project's usage bills under for its whole life, set when the project is created: `claude_code` or `chat_cowork_unified` (Chat and Cowork unified). Omitted when the product is not known. More values may be added. Not a `group_by[]` or `filter[]` dimension here.

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

user\_id: optional string or null

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



BetaAnalyticsSessionProjectGroupBy = "rbac\_group\_id" or "user\_id"

A dimension to group project activity by.

One of the following:

"rbac\_group\_id"

"user\_id"



BetaAnalyticsSessionProjectStatus = "active" or "archived"

One of the following:

"active"

"archived"



BetaAnalyticsSingleDayActivitySummary object{ assigned\_seat\_count, cowork\_daily\_active\_user\_count, cowork\_monthly\_active\_user\_count, 32 more }

Per-day entry in the /summaries response.

assigned\_seat\_count: number or null

Number of seats currently assigned to members. Null when the response is scoped to an RBAC group — seat assignment is org-wide and has no per-group analogue.

cowork\_daily\_active\_user\_count: number

Number of users with Cowork activity on the requested day

cowork\_monthly\_active\_user\_count: number

Number of users with Cowork activity in the 30-day rolling window

cowork\_weekly\_active\_user\_count: number

Number of users with Cowork activity in the 7-day rolling window

daily\_active\_user\_count: number

Number of users with token consumption on the requested day

daily\_adoption\_rate: number or null

Percentage of assigned seats with activity on the requested day (`DAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.



ending\_at: string

End of the aggregation period (exclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-16T00:00:00Z`).

formatdate-time

monthly\_active\_user\_count: number

Number of users with token consumption in the 30-day rolling window

monthly\_adoption\_rate: number or null

Percentage of assigned seats with activity in the 30-day rolling window (`MAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

pending\_invite\_count: number or null

Number of pending invitations to join the organization. Null when the response is scoped to an RBAC group.



starting\_at: string

Start of the aggregation period (inclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-15T00:00:00Z`).

formatdate-time

weekly\_active\_user\_count: number

Number of users with token consumption in the 7-day rolling window

weekly\_adoption\_rate: number or null

Percentage of assigned seats with activity in the 7-day rolling window (`WAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

chat\_cowork\_unified\_daily\_active\_user\_count: optional number or null

Number of users with activity in Chat and Cowork unified on the requested day. Omitted from the response where Chat and Cowork unified is not available.

chat\_cowork\_unified\_monthly\_active\_user\_count: optional number or null

Number of users with activity in Chat and Cowork unified in the 28-day rolling window (30 days when the request filters by `rbac_group_id`). Omitted from the response where Chat and Cowork unified is not available.

chat\_cowork\_unified\_weekly\_active\_user\_count: optional number or null

Number of users with activity in Chat and Cowork unified in the 7-day rolling window. Omitted from the response where Chat and Cowork unified is not available.

chat\_daily\_active\_user\_count: optional number or null

Number of users with claude.ai (chat) activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

chat\_monthly\_active\_user\_count: optional number or null

Number of users with claude.ai (chat) activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

chat\_weekly\_active\_user\_count: optional number or null

Number of users with claude.ai (chat) activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_code\_daily\_active\_user\_count: optional number or null

Number of users with Claude Code activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_code\_monthly\_active\_user\_count: optional number or null

Number of users with Claude Code activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_code\_weekly\_active\_user\_count: optional number or null

Number of users with Claude Code activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_design\_daily\_active\_user\_count: optional number or null

Number of users with Claude Design activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_design\_monthly\_active\_user\_count: optional number or null

Number of users with Claude Design activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_design\_weekly\_active\_user\_count: optional number or null

Number of users with Claude Design activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

claude\_tag\_daily\_active\_user\_count: optional number or null

Number of Slack users active in Claude Tag on the requested day. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting.

claude\_tag\_monthly\_active\_user\_count: optional number or null

Number of Slack users active in Claude Tag in the 28-day rolling window. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting.

claude\_tag\_weekly\_active\_user\_count: optional number or null

Number of Slack users active in Claude Tag in the 7-day rolling window. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting.

office\_agent\_daily\_active\_user\_count: optional number or null

Number of users with Claude in Office activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

office\_agent\_monthly\_active\_user\_count: optional number or null

Number of users with Claude in Office activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

office\_agent\_weekly\_active\_user\_count: optional number or null

Number of users with Claude in Office activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

science\_daily\_active\_user\_count: optional number or null

Number of users with Claude Science activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

science\_entitled\_user\_count: optional number or null

Number of users with a Claude Science seat entitlement (per-seat RBAC) at the time of the daily snapshot. The funnel top; independent of the org-level Claude Science toggle. Null when the response is scoped to an RBAC group — entitlement is org-wide and has no per-group analogue. Omitted from the response while the per-product breakdown is not enabled for this organization.

science\_monthly\_active\_user\_count: optional number or null

Number of users with Claude Science activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

science\_weekly\_active\_user\_count: optional number or null

Number of users with Claude Science activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.



BetaAnalyticsSkillActivity object{ attributed\_list\_price, chat\_metrics, claude\_code\_metrics, 16 more }

Per-skill activity data for a given day.

attributed\_list\_price: string or null

List-price (rate-card) value of the member requests attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD), from Claude Code, Cowork, and Office Agent request-level attribution — the value of requests that involved the skill, not the skill's incremental cost. Unlike `estimated_overage_spend` this reflects usage value regardless of how it was funded — seat-covered usage counts — but it is undiscounted and does not tie to billed spend or the organization's spend reporting. claude.ai chat usage carries no request-level attribution and contributes nothing: the field is null on `chat` product rows and on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start), and on ungrouped rows it covers the Claude Code + Cowork + Office Agent share only (null when no attributable usage exists). Also null under the same conditions as `estimated_overage_spend` (spend reporting not enabled for this organization, `office_agent` product cuts before the 2026-06-18 data-start). "0" means attributable usage existed but none was attributed to this skill. Addable across days: date-range rollup mode returns the window's sum. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.



chat\_metrics: [BetaAnalyticsSkillChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_conversation\_skill\_used\_count }

Claude.ai activity metrics for a single skill on a given day.

distinct\_conversation\_skill\_used\_count: number or null

Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



claude\_code\_metrics: [BetaAnalyticsSkillClaudeCodeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

Claude Code activity metrics for a single skill on a given day.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



cowork\_metrics: [BetaAnalyticsSkillCoworkMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

Cowork activity metrics for a single skill on a given day.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

currency: string or null

Currency for this row's monetary fields (`estimated_overage_spend` and `attributed_list_price`), as an uppercase ISO-4217 code. Always "USD" when either amount is populated; null whenever both amounts are null.

distinct\_user\_count: number

Number of distinct users who used the skill on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted.

enable\_count: number or null

Distinct accounts that enabled this skill on the requested day (claude.ai only — the skill analog of plugin `install_count`). The count is org-wide: null when enable reporting is not enabled for this organization, or when the request scopes to `user_id` / `rbac_group_id` / `product` via `group_by[]` or `filter[]` (an org-wide count would be misleading on per-cut rows). A distinct count, not an event count: summing across days double-counts members who enable the skill on more than one day, so it is also null in date-range rollup mode (`starting_date`/`ending_date`).

estimated\_overage\_spend: string or null

Estimated overage spend attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD; "1250" is $12.50, fractional cents possible) — an allocation of each member's daily post-discount, pre-credit metered overage spend (the same cost basis as the organization's spend reporting and the Cost & Usage API, so per-skill figures are directly comparable; spend with no skill attribution — including any member-day without skill invocations — is not represented, so skill rows sum to at most those totals) across the skills the member used. Overage only: usage covered by included seat allowances bills nothing and allocates $0 here — see `attributed_list_price` for the funding-independent usage-value companion. Claude Code, Cowork, and Office Agent spend use request-level skill attribution; claude.ai chat spend is approximated proportionally to skill-invoking messages. An estimate, not a billing number — and the cost of the requests/messages that involved the skill, not the skill's incremental cost (the same request would still have cost something without the skill active). "0" means no overage spend was attributed; null when spend reporting is not enabled for this organization, on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start). Addable across days: date-range rollup mode (`starting_date`/`ending_date`) returns the window's sum. With `group_by[]=user_id` each row carries the user's own attributed spend. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.

invocation\_count: number or null

Total number of times this skill was invoked on the requested day (the skill analog of plugin `invocation_count`). Unlike `distinct_user_count` — which answers '# of users' — this is the true '# of uses'. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Null when invocation reporting is not enabled for this organization. Sum across a date range for total uses in the window — date-range rollup mode (`starting_date`/`ending_date`) returns this sum directly.



office\_metrics: [BetaAnalyticsSkillOfficeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { excel, outlook, powerpoint, word }

Office Agent activity metrics for a single skill on a given day, broken out by Office product.

plugin\_id: string or null

ID of the plugin that the skill came from, as the Plugins API returns it. Null if that isn't known, and for Anthropic's plugins.



share\_status: "organization" or "private" or "public" or null

Skill share status (claude.ai only): one of `private`, `organization`, or `public`. Null for skills used only in Claude Code or Office (no per-skill share-status concept) and when share-status reporting is not yet available for the organization. Filterable via `filter[]=share_status:{value}`.

One of the following:

"organization"

"private"

"public"

skill\_display\_name: string or null

Human-readable display name for rows whose `skill_name` is an opaque skill id (user/organization skill types and plugin-delivered skills, whose user-defined names usage reports generally withhold). Organization-shared skills and skills delivered by the organization's own plugins (its plugin marketplaces and its library) resolve; plugin skill names are shown without their 'plugin:' prefix. The literal 'unknown' bucket row gets a fixed 'Unknown skill' label. For a member's own skill (private or personal-plugin) it is null, except when the skill's owner used it from Claude Code or Cowork in the requested period: then it shows the name that client reported at the time. Apart from that, the names of members' own skills are not disclosed to analytics-key holders. Also null for Anthropic-provided plugin skills (not resolved), for an organization skill or plugin whose name can no longer be found (for example, one since deleted), when `skill_name` is already a display name, or when display-name resolution is not enabled for this organization.

skill\_name: string

Name of the skill



chat\_cowork\_unified\_metrics: optional [BetaAnalyticsSkillChatCoworkUnifiedMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { chat, sessions } or null

Skill use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available.



chat: [BetaAnalyticsSkillChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_conversation\_skill\_used\_count }

A skill's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

distinct\_conversation\_skill\_used\_count: number or null

Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



sessions: [BetaAnalyticsSkillChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

A skill's use in Cowork sessions recorded while members had Chat
and Cowork unified turned on.

distinct\_session\_skill\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

product: optional string or null

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

user\_id: optional string or null

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



BetaAnalyticsSkillChatCoworkUnifiedChatMetrics object{ distinct\_conversation\_skill\_used\_count }

A skill's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

distinct\_conversation\_skill\_used\_count: number or null

Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillChatCoworkUnifiedMetrics object{ chat, sessions }

A skill's use in Chat and Cowork unified on one day: `chat` holds its use
in chat conversations and `sessions` its use in Cowork sessions.



chat: [BetaAnalyticsSkillChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_conversation\_skill\_used\_count }

A skill's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

distinct\_conversation\_skill\_used\_count: number or null

Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



sessions: [BetaAnalyticsSkillChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

A skill's use in Cowork sessions recorded while members had Chat
and Cowork unified turned on.

distinct\_session\_skill\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillChatCoworkUnifiedSessionsMetrics object{ distinct\_session\_skill\_used\_count }

A skill's use in Cowork sessions recorded while members had Chat
and Cowork unified turned on.

distinct\_session\_skill\_used\_count: number or null

Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillChatMetrics object{ distinct\_conversation\_skill\_used\_count }

Claude.ai activity metrics for a single skill on a given day.

distinct\_conversation\_skill\_used\_count: number or null

Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillClaudeCodeMetrics object{ distinct\_session\_skill\_used\_count }

Claude Code activity metrics for a single skill on a given day.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillCoworkMetrics object{ distinct\_session\_skill\_used\_count }

Cowork activity metrics for a single skill on a given day.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillGroupBy = "product" or "rbac\_group\_id" or "user\_id"

A dimension to group skill activity by.

One of the following:

"product"

"rbac\_group\_id"

"user\_id"



BetaAnalyticsSkillOfficeMetrics object{ excel, outlook, powerpoint, word }

Office Agent activity metrics for a single skill on a given day, broken out by Office product.



excel: [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

Office Agent activity metrics for a single skill on a given day within one Office product.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



outlook: [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

Office Agent activity metrics for a single skill on a given day within one Office product.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



powerpoint: [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

Office Agent activity metrics for a single skill on a given day within one Office product.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



word: [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_session\_skill\_used\_count }

Office Agent activity metrics for a single skill on a given day within one Office product.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSkillOfficeProductMetrics object{ distinct\_session\_skill\_used\_count }

Office Agent activity metrics for a single skill on a given day within one Office product.

distinct\_session\_skill\_used\_count: number or null

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



BetaAnalyticsSpeed = "fast" or "standard"

One of the following:

"fast"

"standard"



BetaAnalyticsTimeBucketWidth = "1d" or "1h" or "1m"

One of the following:

"1d"

"1h"

"1m"



BetaAnalyticsTokenType = "cache\_creation.ephemeral\_1h\_input\_tokens" or "cache\_creation.ephemeral\_5m\_input\_tokens" or "cache\_read\_input\_tokens" or 2 more

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"



BetaAnalyticsToolActionCounts object{ accepted\_count, rejected\_count }

Accepted/rejected counts for a single Claude Code tool type.

accepted\_count: number

Number of tool proposals accepted

rejected\_count: number

Number of tool proposals rejected



BetaAnalyticsToolActions object{ edit\_tool, multi\_edit\_tool, notebook\_edit\_tool, write\_tool }

Per-tool accepted/rejected counts for Claude Code file modification tools.



edit\_tool: [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { accepted\_count, rejected\_count }

Accepted/rejected counts for a single Claude Code tool type.

accepted\_count: number

Number of tool proposals accepted

rejected\_count: number

Number of tool proposals rejected



multi\_edit\_tool: [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { accepted\_count, rejected\_count }

Accepted/rejected counts for a single Claude Code tool type.

accepted\_count: number

Number of tool proposals accepted

rejected\_count: number

Number of tool proposals rejected



notebook\_edit\_tool: [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { accepted\_count, rejected\_count }

Accepted/rejected counts for a single Claude Code tool type.

accepted\_count: number

Number of tool proposals accepted

rejected\_count: number

Number of tool proposals rejected



write\_tool: [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { accepted\_count, rejected\_count }

Accepted/rejected counts for a single Claude Code tool type.

accepted\_count: number

Number of tool proposals accepted

rejected\_count: number

Number of tool proposals rejected



BetaAnalyticsUsageBucketedResult object{ cache\_creation, cache\_read\_input\_tokens, claude\_tag\_category, 12 more }



cache\_creation: [BetaCacheCreation](https://platform.claude.com/docs/en/api/http/beta/messages) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

The number of input tokens for cache creation.



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

cache\_read\_input\_tokens: number

The number of input tokens read from the cache.



claude\_tag\_category: [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string or null

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



inference\_geo: "global" or "us" or null

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

model: string or null

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution or some flat fees.

output\_tokens: number

The number of output tokens generated.

product: string or null

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, `chat_cowork_unified`, `claude_meetings`, and `science`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead. `cc_security_autopatch` is work that Claude Security runs for the organization. Some unattributed usage is reported as "other".

rbac\_group\_id: string or null

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number or null

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).



server\_tool\_use: [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { web\_search\_requests }

Server-side tool usage metrics.

web\_search\_requests: number

The number of web search requests made.

slack\_channel\_id: string or null

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack, for some Claude Tag usage that has no channel recorded, and for usage recorded before channel attribution was enabled.



speed: "fast" or "standard" or null

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"

uncached\_input\_tokens: number

The number of uncached input tokens processed.



BetaAnalyticsUsageCostInferenceGeo = "global" or "us"

One of the following:

"global"

"us"



BetaAnalyticsUsageCostProductFilter = "chat" or "chat\_cowork\_unified" or "claude\_code" or 11 more

Publicly documented product surfaces. `claude_tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead.

One of the following:

"chat"

"chat\_cowork\_unified"

"claude\_code"

"claude\_console"

"claude\_design"

"claude\_in\_chrome"

"claude\_meetings"

"claude\_tag"

"cowork"

"managed\_agents\_api"

"message\_batches\_api"

"messages\_api"

"office\_agent"

"science"



BetaAnalyticsUsageCostSortOrder = "asc" or "desc"

One of the following:

"asc"

"desc"



BetaAnalyticsUsageReportTimeBucket object{ ending\_at, results, starting\_at }



ending\_at: string

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



results: array of [BetaAnalyticsUsageBucketedResult](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { cache\_creation, cache\_read\_input\_tokens, claude\_tag\_category, 12 more }

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).



cache\_creation: [BetaCacheCreation](https://platform.claude.com/docs/en/api/http/beta/messages) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

The number of input tokens for cache creation.



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

cache\_read\_input\_tokens: number

The number of input tokens read from the cache.



claude\_tag\_category: [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string or null

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



inference\_geo: "global" or "us" or null

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

model: string or null

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution or some flat fees.

output\_tokens: number

The number of output tokens generated.

product: string or null

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, `chat_cowork_unified`, `claude_meetings`, and `science`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead. `cc_security_autopatch` is work that Claude Security runs for the organization. Some unattributed usage is reported as "other".

rbac\_group\_id: string or null

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number or null

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).



server\_tool\_use: [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { web\_search\_requests }

Server-side tool usage metrics.

web\_search\_requests: number

The number of web search requests made.

slack\_channel\_id: string or null

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack, for some Claude Tag usage that has no channel recorded, and for usage recorded before channel attribution was enabled.



speed: "fast" or "standard" or null

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"

uncached\_input\_tokens: number

The number of uncached input tokens processed.



starting\_at: string

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time



BetaAnalyticsUsageUsersItem object{ actor, cache\_creation, cache\_read\_input\_tokens, 16 more }



actor: [BetaAnalyticsUserActor](https://platform.claude.com/docs/en/api/http/beta/organization/analytics)

The user this row's usage or cost is attributed to. Always a `user_actor`.

One of the following:



BetaAnalyticsUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

type: "user\_actor"

Actor type. Always `"user_actor"`.

deleted: boolean

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` and `name` follow the rules described on those fields. The `user_id` is still populated for reconciliation.

email\_address: string or null

The user's email address, including for most users who are no longer members of the organization or its associated organizations. Null when the account has been deleted and for system-minted service accounts, which have no person's mailbox behind them (check `name`). Can also be withheld (null) for a user who is no longer a member.

name: string or null

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users, unless `email_address` is withheld. The name is then null too. Rows for system-minted service accounts render the service name (for example, `"Claude Security"`) or null.

user\_id: string

Tagged user ID.



cache\_creation: [BetaCacheCreation](https://platform.claude.com/docs/en/api/http/beta/messages) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

The number of input tokens for cache creation.



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

cache\_read\_input\_tokens: number

The number of input tokens read from the cache.



claude\_tag\_category: [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string or null

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) or null

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



ending\_at: string or null

End of the row's UTC time bucket (exclusive), as an RFC 3339 timestamp; equal to `starting_at` plus one `bucket_width`. Null unless `bucket_width` is set.

formatdate-time



inference\_geo: "global" or "us" or null

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

model: string or null

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution or some flat fees.

output\_tokens: number

The number of output tokens generated.

product: string or null

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, `chat_cowork_unified`, `claude_meetings`, and `science`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only where Chat and Cowork unified is available. `claude_meetings` is work that Claude Meetings runs for the organization rather than for a user account. Some of that work is reported under `claude_code` instead, including work from before the organization's reports began to show `claude_meetings`. Other Claude Meetings usage, such as Claude using a member's connectors in a meeting, is reported as a member's own usage and not under `claude_meetings`. `science` is Claude Science. Use of the Claude Science plugin in chat and Cowork can be reported under `chat`, `cowork`, or `chat_cowork_unified` instead. `cc_security_autopatch` is work that Claude Security runs for the organization. Some unattributed usage is reported as "other".

rbac\_group\_id: string or null

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number or null

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).



server\_tool\_use: [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { web\_search\_requests }

Server-side tool usage metrics.

web\_search\_requests: number

The number of web search requests made.

slack\_channel\_id: string or null

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack, for some Claude Tag usage that has no channel recorded, and for usage recorded before channel attribution was enabled.



speed: "fast" or "standard" or null

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"



starting\_at: string or null

Start of the row's UTC time bucket (inclusive), as an RFC 3339 timestamp. Null unless `bucket_width` is set; without `bucket_width`, each row aggregates the requested range with `starting_at` and `ending_at` each rounded down to the hour.

formatdate-time

total\_tokens: number

Total token count across all token types. This is the value the default `order_by` (`total_tokens`) sorts on.

uncached\_input\_tokens: number

The number of uncached input tokens processed.



BetaAnalyticsUser object{ type: "user", id, email\_address }

A user in the organization, identified by tagged id and email address.



type: "user"

Object type. Always `user`.

defaultuser

id: string

Tagged user identifier (e.g. `user_...`)

email\_address: string

Email address of the user



BetaAnalyticsUserActivity object{ chat\_metrics, claude\_apps\_tagged\_request\_count, claude\_code\_metrics, 14 more }

Per-user activity data for a given day.



chat\_metrics: [BetaAnalyticsChatMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { connectors\_used\_count, distinct\_artifacts\_created\_count, distinct\_connectors\_used\_count, 9 more }

Claude.ai activity metrics for a single user on a given day.

claude\_apps\_tagged\_request\_count: number or null

Number of the user's requests to Claude models that ran under a tag, across all products. A request in a project counts if the project has a tag. Any other request counts if its chat or session has one. A recent day's count can still grow. Null if tags aren't available to the organization, the date range is over 31 days, rows are grouped, the request filters by `rbac_group_id` or `project_id`, or the counts can't be read.



claude\_code\_metrics: [BetaAnalyticsClaudeCodeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { core\_metrics, tool\_actions }

Claude Code activity metrics for a single user on a given day.

connector\_file\_download\_count: number or null

Number of completed connector file downloads by the user, into any product. File content that a connector takes or returns inside a tool call does not count, which leaves out the Google Drive, Gmail and Microsoft 365 connectors. A transfer on a day when the user had no other activity is not reported. Null if the organization has a customer-managed encryption key, on a row filtered by project, when no covered day was measured, and when the value cannot be read for the request. Counted from 2026-12-14; a date range that starts earlier covers only the days since.

connector\_file\_upload\_count: number or null

Number of completed connector file uploads by the user, from any product. File content that a connector takes or returns inside a tool call does not count, which leaves out the Google Drive, Gmail and Microsoft 365 connectors. A transfer on a day when the user had no other activity is not reported. Null if the organization has a customer-managed encryption key, on a row filtered by project, when no covered day was measured, and when the value cannot be read for the request. Counted from 2026-12-14; a date range that starts earlier covers only the days since.



cowork\_metrics: [BetaAnalyticsCoworkMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { action\_count, artifacts\_created\_count, connectors\_used\_count, 14 more }

Cowork activity metrics for a single user on a given day.



design\_metrics: [BetaAnalyticsDesignMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { distinct\_projects\_created\_count, distinct\_projects\_used\_count, distinct\_session\_count, message\_count }

Claude Design activity metrics for a single user on a given day.

distinct\_projects\_created\_count: number

Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

distinct\_projects\_used\_count: number or null

Number of distinct Claude Design projects the user worked in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

distinct\_session\_count: number or null

Number of distinct Claude Design sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent in Claude Design sessions

distinct\_user\_count: number or null

Number of distinct active users represented by this row. Only set for grouped rollups (`group_by[]`); null for per-user rows. In date-range mode, recomputed as an exact distinct count of the group's active members over the requested window, never a sum of per-day values.



office\_metrics: [BetaAnalyticsOfficeMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { excel, outlook, powerpoint, word }

Office Agent activity metrics for a single user on a given day, broken out by Office product.



science\_metrics: [BetaAnalyticsScienceMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { delegation\_count, distinct\_session\_count, message\_count, 2 more }

Claude Science activity metrics for a single user on a given day.

delegation\_count: number

Number of delegations (handoffs to a specialized agent) in Claude Science sessions

distinct\_session\_count: number or null

Number of distinct Claude Science sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

message\_count: number

Number of messages sent in Claude Science sessions

remote\_compute\_job\_count: number

Number of remote compute jobs launched from Claude Science sessions

skills\_used\_count: number

Total number of skill invocations in Claude Science sessions



user: [BetaAnalyticsUser](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { type: "user", id, email\_address } or null

The user this row describes. Null on rows aggregated across users.



type: "user"

Object type. Always `user`.

defaultuser

id: string

Tagged user identifier (e.g. `user_...`)

email\_address: string

Email address of the user

web\_search\_count: number

Number of web searches performed



chat\_cowork\_unified\_metrics: optional [BetaAnalyticsChatCoworkUnifiedMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { chat, sessions } or null

Activity recorded while the member had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into `chat` (chat activity) and `sessions` (Cowork activity). Omitted from the response where Chat and Cowork unified is not available.



claude\_tag\_metrics: optional [BetaAnalyticsClaudeTagMetrics](https://platform.claude.com/docs/en/api/http/beta/organization/analytics) { active\_day\_count, active\_message\_count } or null

Claude Tag activity in Slack by a user who has linked a Claude account. Activity by Slack users who have not linked an account appears only in the `/summaries` Claude Tag counts, so these rows do not add up to those counts. Omitted from the response on deployments that do not offer Claude Tag reporting.

active\_day\_count: number or null

1 on a day the user was active in Claude Tag in Slack, otherwise 0. Summed over the window in date-range mode, so it is the number of active days; on grouped rows, the total of each member's active days. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured.

active\_message\_count: number or null

Number of the user's Slack messages that made them active: @-mentions, direct messages, group direct message asks, and thread posts Claude answered. Other messages are not counted. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured.



last\_activity\_date: optional string or null

Most recent UTC day (YYYY-MM-DD) on which the user had any counted activity, within the requested window: equal to the requested `date` in single-day mode, and to the latest active day from `starting_date` (inclusive) to `ending_date` (exclusive) in date-range rollup mode — never a day earlier than the window start. On filtered requests (`filter[]`) only days matching the filter count: with `filter[]=rbac_group_id:{id}` it is the last day the user was active while a member of that group, consistent with the row's other metrics. On grouped (`group_by[]`) rows it is the latest day any member of the group was active (the requested `date` in single-day mode). Omitted from the response while last-activity reporting is not enabled for this organization.

formatdate

rbac\_group\_id: optional string or null

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

rbac\_group\_name: optional string or null

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.



BetaAnalyticsUserActor object{ type: "user\_actor", deleted, email\_address, 2 more }

type: "user\_actor"

Actor type. Always `"user_actor"`.

deleted: boolean

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` and `name` follow the rules described on those fields. The `user_id` is still populated for reconciliation.

email\_address: string or null

The user's email address, including for most users who are no longer members of the organization or its associated organizations. Null when the account has been deleted and for system-minted service accounts, which have no person's mailbox behind them (check `name`). Can also be withheld (null) for a user who is no longer a member.

name: string or null

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users, unless `email_address` is withheld. The name is then null too. Rows for system-minted service accounts render the service name (for example, `"Claude Security"`) or null.

user\_id: string

Tagged user ID.

BetaAnalyticsUserGroupBy = "rbac\_group\_id"

A dimension to group user activity by.

#### Analytics[Summaries](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/summaries)

##### [Get Activity Summaries](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/summaries/list)

GET/v1/organizations/analytics/summaries

Get organization-wide activity summaries for a date range.

#### Analytics[Users](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/users)

##### [List User Activity](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/users/list)

GET/v1/organizations/analytics/users

Get per-user activity for a given day, with cursor-based pagination.

#### AnalyticsAppsChat[Projects](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/apps/chat/projects)

##### [Get Chat Project Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/apps/chat/projects/list)

GET/v1/organizations/analytics/apps/chat/projects

Get per-project activity for a given day, with cursor-based pagination.

#### Analytics[Projects](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/projects)

##### [Get Project Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/projects/list)

GET/v1/organizations/analytics/projects

Get per-project activity for a given day, with cursor-based pagination.

#### Analytics[Connectors](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/connectors)

##### [Get Connector Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/connectors/list)

GET/v1/organizations/analytics/connectors

Get per-connector usage for a given day, with cursor-based pagination.

#### Analytics[Plugins](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/plugins)

##### [Get Plugin Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/plugins/list)

GET/v1/organizations/analytics/plugins

Get per-plugin install + invocation usage for a given day, with pagination.

#### Analytics[Skills](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/skills)

##### [Get Skill Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/skills/list)

GET/v1/organizations/analytics/skills

Get per-skill usage for a given day, with cursor-based pagination.

#### Analytics[Artifacts](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/artifacts)

##### [Get Artifact Activity](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/artifacts/list)

GET/v1/organizations/analytics/artifacts

Get artifact-creation activity for a given day, broken out by MIME type.

#### Analytics[Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/usage)

##### [Get Token Usage By Dimension](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/usage/list)

GET/v1/organizations/analytics/usage

Requires `anthropic-beta: analytics-usage-cost-2026-08-24`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Get token usage across a date range, broken out by dimension.

#### Analytics[Cost](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/cost)

##### [Get Cost By Dimension](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/cost/list)

GET/v1/organizations/analytics/cost

Requires `anthropic-beta: analytics-usage-cost-2026-08-24`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Get cost in USD across a date range, broken out by dimension.

#### Analytics[Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/usage_report)

##### [Get Token Usage Over Time](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/usage_report/list)

GET/v1/organizations/analytics/usage\_report

[Legacy] Get token usage over time across a date range.

#### Analytics[User Usage Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_usage_report)

##### [Get Per-User Token Usage](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_usage_report/list)

GET/v1/organizations/analytics/user\_usage\_report

[Legacy] Get per-user token usage across a date range.

#### Analytics[Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/cost_report)

##### [Get Cost Over Time](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/cost_report/list)

GET/v1/organizations/analytics/cost\_report

[Legacy] Get cost in USD over time across a date range.

#### Analytics[User Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_cost_report)

##### [Get Per-User Cost](https://platform.claude.com/docs/en/api/http/beta/organization/analytics/user_cost_report/list)

GET/v1/organizations/analytics/user\_cost\_report

[Legacy] Get per-user cost in USD across a date range.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fbeta%2Forganization%2Fanalytics+so+that+I+can+ask+you+questions+about+it&surface=chat)[Open as Markdown](https://platform.claude.com/docs/en/api/beta/organization/analytics.md)Share pageLink copied
