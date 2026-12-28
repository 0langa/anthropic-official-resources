# Analytics

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/analytics).

##### Models



type BetaAnalyticsArtifactActivity struct { ArtifactType; ArtifactsCreatedCount; DistinctUserCount; /\* 6 more \*/ }

Artifact-creation activity for one (`artifact_type`, `is_shared`) bucket
on a given day.

Artifacts form a small finite cube — the canonical MIME type (8 values incl.
`other`) crossed with shared-vs-private — so the response is the full set of
non-empty buckets, not a ranked/paginated list. Claude Code and Cowork
artifacts report under `text/html` and are counted from 2026-08-17
onward; earlier days contain claude.ai chat artifacts only. With
`group_by[]=product` / `user_id` / `rbac_group_id` each row is further
split by the flat group keys and counts are scoped to that cut.

ArtifactType string

Canonical artifact MIME type (e.g. `text/markdown`, `application/vnd.ant.react`, `image/svg+xml`), or `other`. Claude Code and Cowork artifacts report as `text/html`.

ArtifactsCreatedCount int64

Number of artifacts created in this bucket on the requested day

DistinctUserCount int64

Number of distinct users who created artifacts in this bucket on the requested day

IsShared bool

Whether the artifacts in this bucket have ever been shared (a Claude Code / Cowork artifact is shared once anyone beyond its creator may open it: named members, the whole organization, or anyone with the link).

PublishedArtifactsCreatedCount int64

Number of those artifacts that have been published (for Claude Code / Cowork artifacts: open to anyone with the link); never exceeds `artifacts_created_count`

Product string Optional

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

RBACGroupID string Optional

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

RBACGroupName string Optional

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

UserID string Optional

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



type BetaAnalyticsChatCoworkUnifiedChatMetrics struct { ConnectorsUsedCount; DistinctArtifactsCreatedCount; DistinctConnectorsUsedCount; /\* 9 more \*/ }

Chat activity recorded while members had Chat and Cowork unified turned
on.

ConnectorsUsedCount int64

Same measure as `chat_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

DistinctArtifactsCreatedCount int64

Same measure as `chat_metrics.distinct_artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

DistinctConnectorsUsedCount int64

Same measure as `chat_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctConversationCount int64

Same measure as `chat_metrics.distinct_conversation_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctFilesUploadedCount int64

Same measure as `chat_metrics.distinct_files_uploaded_count`, for activity recorded while members had Chat and Cowork unified turned on. It counts uploaded files as well as files Claude created and images returned by Claude's tools, such as screenshots. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctProjectsCreatedCount int64

Same measure as `chat_metrics.distinct_projects_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

DistinctProjectsUsedCount int64

Same measure as `chat_metrics.distinct_projects_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSharedArtifactsViewedCount int64

Always null: shared-artifact views are not currently measured.

DistinctSkillsUsedCount int64

Same measure as `chat_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Same measure as `chat_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

SharedConversationsViewedCount int64

Same measure as `chat_metrics.shared_conversations_viewed_count`, for activity recorded while members had Chat and Cowork unified turned on.

ThinkingMessageCount int64

Same measure as `chat_metrics.thinking_message_count`, for activity recorded while members had Chat and Cowork unified turned on.



type BetaAnalyticsChatCoworkUnifiedSessionsMetrics struct { ActionCount; ArtifactsCreatedCount; ConnectorsUsedCount; /\* 14 more \*/ }

Cowork session activity recorded while members had Chat and Cowork
unified turned on.

ActionCount int64

Same measure as `cowork_metrics.action_count`, for activity recorded while members had Chat and Cowork unified turned on.

ArtifactsCreatedCount int64

Same measure as `cowork_metrics.artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

ConnectorsUsedCount int64

Same measure as `cowork_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

DispatchTurnCount int64

Same measure as `cowork_metrics.dispatch_turn_count`, for activity recorded while members had Chat and Cowork unified turned on.

DistinctConnectorsUsedCount int64

Same measure as `cowork_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctPluginsUsedCount int64

Same measure as `cowork_metrics.distinct_plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Same measure as `cowork_metrics.distinct_session_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Same measure as `cowork_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

EditToolCount int64

Same measure as `cowork_metrics.edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

FileEditCount int64

Same measure as `cowork_metrics.file_edit_count`, for activity recorded while members had Chat and Cowork unified turned on.

MessageCount int64

Same measure as `cowork_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

MultiEditToolCount int64

Same measure as `cowork_metrics.multi_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. Claude no longer has a multi-edit tool, so expect 0 when not null; each edit is now a separate Edit tool call, counted in `edit_tool_count` and `file_edit_count`.

NotebookEditToolCount int64

Same measure as `cowork_metrics.notebook_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

PluginsUsedCount int64

Same measure as `cowork_metrics.plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

SessionsWithFileEditsCount int64

Same measure as `cowork_metrics.sessions_with_file_edits_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

SkillsUsedCount int64

Same measure as `cowork_metrics.skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

WriteToolCount int64

Same measure as `cowork_metrics.write_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.



type BetaAnalyticsChatMetrics struct { ConnectorsUsedCount; DistinctArtifactsCreatedCount; DistinctConnectorsUsedCount; /\* 9 more \*/ }

Claude.ai activity metrics for a single user on a given day.

ConnectorsUsedCount int64

Number of MCP connector invocations.

DistinctArtifactsCreatedCount int64

Number of distinct artifacts created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

DistinctConnectorsUsedCount int64

Distinct claude.ai connectors this user used. Excludes calls whose connector could not be identified and all calls from organizations with zero data retention. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctConversationCount int64

Number of distinct conversations the user participated in. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctFilesUploadedCount int64

Number of distinct files uploaded. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctProjectsCreatedCount int64

Number of distinct projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

DistinctProjectsUsedCount int64

Number of distinct projects used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSharedArtifactsViewedCount int64

Number of distinct shared artifacts the user viewed. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent

SharedConversationsViewedCount int64

Number of times the user opened a shared conversation in a project

ThinkingMessageCount int64

Number of messages that used extended thinking



type BetaAnalyticsClaudeCodeMetrics struct { CoreMetrics; ToolActions }

Claude Code activity metrics for a single user on a given day.



CoreMetrics [BetaAnalyticsCoreCodeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Core Claude Code activity metrics for a single user on a given day.

ArtifactsCreatedCount int64

Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

CommitCount int64

Number of commits made via Claude Code

DistinctSessionCount int64

Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count.



LinesOfCode [BetaAnalyticsLinesOfCode](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Lines of code added and removed via Claude Code.

AddedCount int64

Lines of code added

RemovedCount int64

Lines of code removed

PullRequestCount int64

Number of pull requests created via Claude Code



ToolActions [BetaAnalyticsToolActions](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Per-tool accepted/rejected counts for Claude Code file modification tools.



EditTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



MultiEditTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



NotebookEditTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



WriteTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



type BetaAnalyticsClaudeTagCategory string

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"



type BetaAnalyticsConnectorActivity struct { ChatMetrics; ClaudeCodeMetrics; ConnectorName; /\* 14 more \*/ }

Per-connector activity data for a given day.



ChatMetrics [BetaAnalyticsConnectorChatMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude.ai activity metrics for a single connector on a given day.

DistinctConversationConnectorUsedCount int64

Number of distinct conversations in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



ClaudeCodeMetrics [BetaAnalyticsConnectorClaudeCodeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Code activity metrics for a single connector on a given day.

DistinctSessionConnectorUsedCount int64

Number of distinct Claude Code sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

ConnectorName string

Name of the connector. Some rows carry an opaque connector id here instead of a readable name; `connector_display_name` holds the resolved name for those rows.



CoworkMetrics [BetaAnalyticsConnectorCoworkMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cowork activity metrics for a single connector on a given day.

DistinctSessionConnectorUsedCount int64

Number of distinct Cowork sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctUserCount int64

Number of distinct users who used the connector on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.



OfficeMetrics [BetaAnalyticsConnectorOfficeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day, broken out by Office product.



Excel [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Outlook [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Powerpoint [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Word [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



ChatCoworkUnifiedMetrics BetaAnalyticsConnectorActivityChatCoworkUnifiedMetrics Optional

Connector use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response on deployments that do not offer Chat and Cowork unified.



Chat [BetaAnalyticsConnectorChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

A connector's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

DistinctConversationConnectorUsedCount int64

Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Sessions [BetaAnalyticsConnectorChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

A connector's use in Cowork sessions recorded while members had
Chat and Cowork unified turned on.

DistinctSessionConnectorUsedCount int64

Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

ConnectorDisplayName string Optional

Human-readable display name for rows whose `connector_name` is an opaque connector id rather than a readable name, resolved at request time from the organization's connectors (including connectors that have since been removed). `connector_name` remains the row's stable key for sorting and pagination, and `filter[]=connector_name:{value}` also matches these rows by display name. Display names are not unique, and the same connector's claude.ai usage can appear under a separate row with a readable `connector_name`. Null when `connector_name` is already a readable name, when the id cannot be resolved to one of the organization's connectors, or when display-name resolution is not enabled for this organization.

IndividualAuthDistinctUserCount int64 Optional

Number of distinct users whose use of this connector on the requested day ran on their own individual credential, connected through their own consent flow. Companion bucket to `managed_auth_distinct_user_count`, which carries the measurement, attribution, and null rules. Users whose requests used no stored credential count in neither bucket.

ManagedAuthDistinctUserCount int64 Optional

Number of distinct users whose use of this connector on the requested day ran on Enterprise Managed Auth (an organization-managed credential provisioned through the organization's identity provider), read from the token record each request used. Null, never 0, when managed-auth reporting is not enabled for the organization, the value cannot be attributed to the row, no credentialed requests and no managed-token mint events (a managed credential being provisioned for a user's use of the connector) were observed that day, or the day predates 2026-07-01, the first day the backing data exists (forward-only data, no backfill). When credentialed requests or mint events were observed and attributed, both managed-auth fields populate, reporting 0 for a bucket with no users; the two counts are independent, not a partition — a user whose requests that day used both kinds of credential counts in both. Mint events carry user but not surface attribution, so they count as observed auth activity on `user_id` and `rbac_group_id` cuts — attributed to the user the credential was provisioned for — but never on a cut that references `product` (group or filter). Date-range rollup mode (`starting_date`/`ending_date`) computes both fields exactly over the window — distinct users with at least one qualifying day — when the whole window starts on or after 2026-07-01, with the null-versus-0 and mint-event rules applying with the window in place of the day; a range starting earlier reports every managed-auth field as null, never a partial-window value.

Product string Optional

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

RBACGroupID string Optional

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

RBACGroupName string Optional

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

ReadCallCount int64 Optional

Number of connector tool calls on the requested day whose trusted read-only annotation marked them read-only. Call count, not distinct users. Every call recorded on a classified surface lands in exactly one of `read_call_count`, `write_call_count`, or `unclassified_call_count`, so the three sum to the day's classified calls. Classification is forward-only per surface: claude.ai from 2026-06-01, Claude Code from 2026-05-30, Claude in Office from 2026-05-29, Cowork from 2026-06-02 (Cowork clients predating annotation forwarding land in `unclassified_call_count`). Null, never 0, when the value cannot be stated: the read/write split is not enabled for this organization, or the day predates 2026-05-29. For a date-range total, sum the per-day values, but treat a window that extends before 2026-05-29 as null rather than summing only its covered days — date-range rollup mode (`starting_date`/`ending_date`) applies both rules server-side.

UnclassifiedCallCount int64 Optional

Number of connector tool calls on the requested day with no trusted read-only annotation — the annotation is optional in the MCP spec and is discarded when connector access controls are active, so unclassified calls are common. This field shows how much of the day's classified activity the read/write split actually covers. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.

UserID string Optional

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

WriteCallCount int64 Optional

Number of connector tool calls on the requested day whose trusted read-only annotation marked them not read-only. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.



type BetaAnalyticsConnectorChatCoworkUnifiedChatMetrics struct { DistinctConversationConnectorUsedCount }

A connector's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

DistinctConversationConnectorUsedCount int64

Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsConnectorChatCoworkUnifiedSessionsMetrics struct { DistinctSessionConnectorUsedCount }

A connector's use in Cowork sessions recorded while members had
Chat and Cowork unified turned on.

DistinctSessionConnectorUsedCount int64

Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsConnectorChatMetrics struct { DistinctConversationConnectorUsedCount }

Claude.ai activity metrics for a single connector on a given day.

DistinctConversationConnectorUsedCount int64

Number of distinct conversations in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsConnectorClaudeCodeMetrics struct { DistinctSessionConnectorUsedCount }

Claude Code activity metrics for a single connector on a given day.

DistinctSessionConnectorUsedCount int64

Number of distinct Claude Code sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsConnectorCoworkMetrics struct { DistinctSessionConnectorUsedCount }

Cowork activity metrics for a single connector on a given day.

DistinctSessionConnectorUsedCount int64

Number of distinct Cowork sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsConnectorOfficeMetrics struct { Excel; Outlook; Powerpoint; Word }

Office Agent activity metrics for a single connector on a given day, broken out by Office product.



Excel [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Outlook [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Powerpoint [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Word [BetaAnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsConnectorOfficeProductMetrics struct { DistinctSessionConnectorUsedCount }

Office Agent activity metrics for a single connector on a given day within one Office product.

DistinctSessionConnectorUsedCount int64

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsContextWindow string

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



type BetaAnalyticsCoreCodeMetrics struct { ArtifactsCreatedCount; CommitCount; DistinctSessionCount; /\* 2 more \*/ }

Core Claude Code activity metrics for a single user on a given day.

ArtifactsCreatedCount int64

Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

CommitCount int64

Number of commits made via Claude Code

DistinctSessionCount int64

Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count.



LinesOfCode [BetaAnalyticsLinesOfCode](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Lines of code added and removed via Claude Code.

AddedCount int64

Lines of code added

RemovedCount int64

Lines of code removed

PullRequestCount int64

Number of pull requests created via Claude Code



type BetaAnalyticsCostBucketedResult struct { Amount; ClaudeTagCategory; ClaudeTagUserID; /\* 12 more \*/ }

Amount string

Amount (post-discount, pre-credit) in fractional cents.



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



CostType [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

One of the following:

const BetaAnalyticsCostTypeCodeExecution [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "code\_execution"

const BetaAnalyticsCostTypeTokens [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "tokens"

const BetaAnalyticsCostTypeWebSearch [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "web\_search"



Currency string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



InferenceGeo BetaAnalyticsCostBucketedResultInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsCostBucketedResultInferenceGeoGlobal BetaAnalyticsCostBucketedResultInferenceGeo = "global"

const BetaAnalyticsCostBucketedResultInferenceGeoUs BetaAnalyticsCostBucketedResultInferenceGeo = "us"

ListAmount string

List-price amount (pre-discount) in fractional cents.

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsCostBucketedResultSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsCostBucketedResultSpeedFast BetaAnalyticsCostBucketedResultSpeed = "fast"

const BetaAnalyticsCostBucketedResultSpeedStandard BetaAnalyticsCostBucketedResultSpeed = "standard"



TokenType [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.

One of the following:

const BetaAnalyticsTokenTypeCacheCreationEphemeral1hInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_1h\_input\_tokens"

const BetaAnalyticsTokenTypeCacheCreationEphemeral5mInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_5m\_input\_tokens"

const BetaAnalyticsTokenTypeCacheReadInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_read\_input\_tokens"

const BetaAnalyticsTokenTypeOutputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "output\_tokens"

const BetaAnalyticsTokenTypeUncachedInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "uncached\_input\_tokens"



type BetaAnalyticsCostReportTimeBucket struct { EndingAt; Results; StartingAt }



EndingAt Time

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



Results [][BetaAnalyticsCostBucketedResult](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).

Amount string

Amount (post-discount, pre-credit) in fractional cents.



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



CostType [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

One of the following:

const BetaAnalyticsCostTypeCodeExecution [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "code\_execution"

const BetaAnalyticsCostTypeTokens [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "tokens"

const BetaAnalyticsCostTypeWebSearch [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "web\_search"



Currency string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



InferenceGeo BetaAnalyticsCostBucketedResultInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsCostBucketedResultInferenceGeoGlobal BetaAnalyticsCostBucketedResultInferenceGeo = "global"

const BetaAnalyticsCostBucketedResultInferenceGeoUs BetaAnalyticsCostBucketedResultInferenceGeo = "us"

ListAmount string

List-price amount (pre-discount) in fractional cents.

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsCostBucketedResultSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsCostBucketedResultSpeedFast BetaAnalyticsCostBucketedResultSpeed = "fast"

const BetaAnalyticsCostBucketedResultSpeedStandard BetaAnalyticsCostBucketedResultSpeed = "standard"



TokenType [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.

One of the following:

const BetaAnalyticsTokenTypeCacheCreationEphemeral1hInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_1h\_input\_tokens"

const BetaAnalyticsTokenTypeCacheCreationEphemeral5mInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_5m\_input\_tokens"

const BetaAnalyticsTokenTypeCacheReadInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_read\_input\_tokens"

const BetaAnalyticsTokenTypeOutputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "output\_tokens"

const BetaAnalyticsTokenTypeUncachedInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "uncached\_input\_tokens"



StartingAt Time

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time



type BetaAnalyticsCostType string

One of the following:

const BetaAnalyticsCostTypeCodeExecution [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "code\_execution"

const BetaAnalyticsCostTypeTokens [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "tokens"

const BetaAnalyticsCostTypeWebSearch [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "web\_search"



type BetaAnalyticsCostUsersItem struct { Actor; Amount; ClaudeTagCategory; /\* 15 more \*/ }



Actor [BetaAnalyticsUserActor](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

The user this row's usage or cost is attributed to. Always a `user_actor`.

Type UserActor

Actor type. Always `"user_actor"`.

Deleted bool

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` stays populated for removed users and is null when the account has been deleted. `name` follows the rules described on that field. The `user_id` is still populated for reconciliation.

EmailAddress string

The user's email address, including for users who are no longer members of the organization or its associated organizations. Null when the account has been deleted (check `deleted`) and for system-minted service accounts, which have no person's mailbox behind them (check `name`).

Name string

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users. Rows for system-minted service accounts render the service name (for example, `"Claude Security"` for usage by Anthropic's security-patching service) or null.

UserID string

Tagged user ID.

Amount string

Amount (post-discount, pre-credit) in fractional cents (minor units).



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



CostType [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cost component breakdown; null when returning the combined total.

One of the following:

const BetaAnalyticsCostTypeCodeExecution [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "code\_execution"

const BetaAnalyticsCostTypeTokens [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "tokens"

const BetaAnalyticsCostTypeWebSearch [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "web\_search"



Currency string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



EndingAt Time

End of the row's UTC time bucket (exclusive), as an RFC 3339 timestamp; equal to `starting_at` plus one `bucket_width`. Null unless `bucket_width` is set.

formatdate-time



InferenceGeo BetaAnalyticsCostUsersItemInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsCostUsersItemInferenceGeoGlobal BetaAnalyticsCostUsersItemInferenceGeo = "global"

const BetaAnalyticsCostUsersItemInferenceGeoUs BetaAnalyticsCostUsersItemInferenceGeo = "us"

ListAmount string

List-price amount (pre-discount) in fractional cents.

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsCostUsersItemSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsCostUsersItemSpeedFast BetaAnalyticsCostUsersItemSpeed = "fast"

const BetaAnalyticsCostUsersItemSpeedStandard BetaAnalyticsCostUsersItemSpeed = "standard"



StartingAt Time

Start of the row's UTC time bucket (inclusive), as an RFC 3339 timestamp. Null unless `bucket_width` is set; without `bucket_width`, each row aggregates the full requested range.

formatdate-time



TokenType [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Token type when `cost_type` is `tokens`; null otherwise.

One of the following:

const BetaAnalyticsTokenTypeCacheCreationEphemeral1hInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_1h\_input\_tokens"

const BetaAnalyticsTokenTypeCacheCreationEphemeral5mInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_5m\_input\_tokens"

const BetaAnalyticsTokenTypeCacheReadInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_read\_input\_tokens"

const BetaAnalyticsTokenTypeOutputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "output\_tokens"

const BetaAnalyticsTokenTypeUncachedInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "uncached\_input\_tokens"



type BetaAnalyticsCoworkMetrics struct { ActionCount; ArtifactsCreatedCount; ConnectorsUsedCount; /\* 14 more \*/ }

Cowork activity metrics for a single user on a given day.

ActionCount int64

Number of tool actions completed in Cowork sessions

ArtifactsCreatedCount int64

Number of artifacts created in Cowork sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

ConnectorsUsedCount int64

Total number of connector invocations in Cowork sessions

DispatchTurnCount int64

Number of Dispatch (background agent) turns completed

DistinctConnectorsUsedCount int64

Number of distinct connectors used in Cowork sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Cowork sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used in Cowork sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent in Cowork sessions

SkillsUsedCount int64

Total number of skill invocations in Cowork sessions

DistinctPluginsUsedCount int64 Optional

Number of distinct plugins used in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

EditToolCount int64 Optional

Number of successful Edit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

FileEditCount int64 Optional

Number of successful file-edit tool calls (Edit, MultiEdit, Write, NotebookEdit) in Cowork sessions. Null, never 0, while the file-edit metrics are not enabled for this organization.

MultiEditToolCount int64 Optional

Number of successful MultiEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

NotebookEditToolCount int64 Optional

Number of successful NotebookEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

PluginsUsedCount int64 Optional

Total number of plugin invocations in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization.

SessionsWithFileEditsCount int64 Optional

Number of distinct Cowork sessions with at least one successful file-edit tool call. Null while the file-edit metrics are not enabled for this organization. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

WriteToolCount int64 Optional

Number of successful Write tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.



type BetaAnalyticsDesignMetrics struct { DistinctProjectsCreatedCount; DistinctProjectsUsedCount; DistinctSessionCount; MessageCount }

Claude Design activity metrics for a single user on a given day.

DistinctProjectsCreatedCount int64

Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

DistinctProjectsUsedCount int64

Number of distinct Claude Design projects the user worked in. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Claude Design sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent in Claude Design sessions



type BetaAnalyticsInferenceGeoFilter string

One of the following:

const BetaAnalyticsInferenceGeoFilterGlobal [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "global"

const BetaAnalyticsInferenceGeoFilterNotAvailable [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "not\_available"

const BetaAnalyticsInferenceGeoFilterUs [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "us"



type BetaAnalyticsLinesOfCode struct { AddedCount; RemovedCount }

Lines of code added and removed via Claude Code.

AddedCount int64

Lines of code added

RemovedCount int64

Lines of code removed



type BetaAnalyticsOfficeMetrics struct { Excel; Outlook; Powerpoint; Word }

Office Agent activity metrics for a single user on a given day, broken out by Office product.



Excel [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single user on a given day within one Office product.

ConnectorsUsedCount int64

Number of MCP connector invocations

DistinctConnectorsUsedCount int64

Number of distinct MCP connectors used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Office Agent sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent

SkillsUsedCount int64

Number of skill invocations



Outlook [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single user on a given day within one Office product.

ConnectorsUsedCount int64

Number of MCP connector invocations

DistinctConnectorsUsedCount int64

Number of distinct MCP connectors used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Office Agent sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent

SkillsUsedCount int64

Number of skill invocations



Powerpoint [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single user on a given day within one Office product.

ConnectorsUsedCount int64

Number of MCP connector invocations

DistinctConnectorsUsedCount int64

Number of distinct MCP connectors used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Office Agent sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent

SkillsUsedCount int64

Number of skill invocations



Word [BetaAnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single user on a given day within one Office product.

ConnectorsUsedCount int64

Number of MCP connector invocations

DistinctConnectorsUsedCount int64

Number of distinct MCP connectors used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Office Agent sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent

SkillsUsedCount int64

Number of skill invocations



type BetaAnalyticsOfficeProductMetrics struct { ConnectorsUsedCount; DistinctConnectorsUsedCount; DistinctSessionCount; /\* 3 more \*/ }

Office Agent activity metrics for a single user on a given day within one Office product.

ConnectorsUsedCount int64

Number of MCP connector invocations

DistinctConnectorsUsedCount int64

Number of distinct MCP connectors used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Office Agent sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSkillsUsedCount int64

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent

SkillsUsedCount int64

Number of skill invocations



type BetaAnalyticsPluginActivity struct { ClaudeCodeMetrics; CoworkMetrics; DistinctUserCount; /\* 9 more \*/ }

Per-plugin install + invocation activity for a given day.

With `group_by[]=user_id` / `rbac_group_id` / `product` (`cowork`,
`claude_code` and `chat_cowork_unified` only on this endpoint) each row is
one (plugin, user), (plugin, group), or (plugin, product) cut: the flat
`user_id` / `rbac_group_id` / `product` keys carry the cut and the counts
are scoped to it.



ClaudeCodeMetrics [BetaAnalyticsPluginClaudeCodeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Code activity metrics for a single plugin on a given day.

DistinctSessionPluginUsedCount int64

Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



CoworkMetrics [BetaAnalyticsPluginCoworkMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cowork activity metrics for a single plugin on a given day.

DistinctSessionPluginUsedCount int64

Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.

DistinctUserCount int64

Number of distinct users with recorded install or invocation activity for the plugin on the requested day (install-only users count), or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

InstallCount int64

Number of distinct users who installed the plugin on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

InvocationCount int64

Number of plugin invocations on the requested day

PluginName string

Name of the plugin



ChatCoworkUnifiedMetrics BetaAnalyticsPluginActivityChatCoworkUnifiedMetrics Optional

Plugin use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on. A count is null in date-range mode where it cannot be computed. Omitted from the response on deployments that do not offer Chat and Cowork unified.

DistinctSessionPluginUsedCount int64

Same measure as `cowork_metrics.distinct_session_plugin_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Null on aggregated rows where a distinct count cannot be computed.

PluginID string Optional

Stable plugin identifier when available (e.g. `serena@claude-plugins-official`). Null for third-party Claude Code plugins (redacted at the source) and Cowork slash commands that carry only a hashed id.

Product string Optional

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

RBACGroupID string Optional

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

RBACGroupName string Optional

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

UserID string Optional

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



type BetaAnalyticsPluginClaudeCodeMetrics struct { DistinctSessionPluginUsedCount }

Claude Code activity metrics for a single plugin on a given day.

DistinctSessionPluginUsedCount int64

Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsPluginCoworkMetrics struct { DistinctSessionPluginUsedCount }

Cowork activity metrics for a single plugin on a given day.

DistinctSessionPluginUsedCount int64

Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsProductFilter string

Publicly documented product surfaces. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified.

One of the following:

const BetaAnalyticsProductFilterChat [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "chat"

const BetaAnalyticsProductFilterChatCoworkUnified [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "chat\_cowork\_unified"

const BetaAnalyticsProductFilterClaudeTag [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude-tag"

const BetaAnalyticsProductFilterClaudeCode [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude\_code"

const BetaAnalyticsProductFilterClaudeDesign [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude\_design"

const BetaAnalyticsProductFilterClaudeInChrome [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude\_in\_chrome"

const BetaAnalyticsProductFilterCowork [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cowork"

const BetaAnalyticsProductFilterOfficeAgent [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "office\_agent"



type BetaAnalyticsProjectActivity struct { DistinctUserCount; MessageCount; ProjectID; /\* 8 more \*/ }

Per-project activity data for a given day.

DistinctUserCount int64

Number of distinct users who used the project on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

MessageCount int64

Number of messages sent in the project on the requested day

ProjectID string

Tagged project identifier (e.g. `claude_proj_...`)

ProjectName string

Name of the project



CreatedAt Time Optional

Project creation timestamp in RFC 3339 format. Null if the project was deleted before attribution was recorded.

formatdate-time



CreatedBy [BetaAnalyticsUser](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) Optional

User who created the project. Null if the project was deleted before attribution was recorded, or if the creator's account no longer exists.



Type User

Object type. Always `user`.

defaultuser

ID string

Tagged user identifier (e.g. `user_...`)

EmailAddress string

Email address of the user

DistinctConversationCount int64 Optional

Number of distinct conversations in the project. Null on aggregated rows where a distinct count cannot be computed.

Product string Optional

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

RBACGroupID string Optional

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

RBACGroupName string Optional

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

UserID string Optional

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



type BetaAnalyticsScienceMetrics struct { DelegationCount; DistinctSessionCount; MessageCount; /\* 2 more \*/ }

Claude Science activity metrics for a single user on a given day.

DelegationCount int64

Number of delegations (handoffs to a specialized agent) in Claude Science sessions

DistinctSessionCount int64

Number of distinct Claude Science sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent in Claude Science sessions

RemoteComputeJobCount int64

Number of remote compute jobs launched from Claude Science sessions

SkillsUsedCount int64

Total number of skill invocations in Claude Science sessions



type BetaAnalyticsServerToolUse struct { WebSearchRequests }

WebSearchRequests int64

The number of web search requests made.



type BetaAnalyticsSingleDayActivitySummary struct { AssignedSeatCount; CoworkDailyActiveUserCount; CoworkMonthlyActiveUserCount; /\* 29 more \*/ }

Per-day entry in the /summaries response.

AssignedSeatCount int64

Number of seats currently assigned to members. Null when the response is scoped to an RBAC group — seat assignment is org-wide and has no per-group analogue.

CoworkDailyActiveUserCount int64

Number of users with Cowork activity on the requested day

CoworkMonthlyActiveUserCount int64

Number of users with Cowork activity in the 30-day rolling window

CoworkWeeklyActiveUserCount int64

Number of users with Cowork activity in the 7-day rolling window

DailyActiveUserCount int64

Number of users with token consumption on the requested day

DailyAdoptionRate float64

Percentage of assigned seats with activity on the requested day (`DAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.



EndingAt Time

End of the aggregation period (exclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-16T00:00:00Z`).

formatdate-time

MonthlyActiveUserCount int64

Number of users with token consumption in the 30-day rolling window

MonthlyAdoptionRate float64

Percentage of assigned seats with activity in the 30-day rolling window (`MAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

PendingInviteCount int64

Number of pending invitations to join the organization. Null when the response is scoped to an RBAC group.



StartingAt Time

Start of the aggregation period (inclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-15T00:00:00Z`).

formatdate-time

WeeklyActiveUserCount int64

Number of users with token consumption in the 7-day rolling window

WeeklyAdoptionRate float64

Percentage of assigned seats with activity in the 7-day rolling window (`WAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

ChatCoworkUnifiedDailyActiveUserCount int64 Optional

Number of users with activity in Chat and Cowork unified on the requested day. Omitted from the response on deployments that do not offer Chat and Cowork unified.

ChatCoworkUnifiedMonthlyActiveUserCount int64 Optional

Number of users with activity in Chat and Cowork unified in the 28-day rolling window (30 days when the request filters by `rbac_group_id`). Omitted from the response on deployments that do not offer Chat and Cowork unified.

ChatCoworkUnifiedWeeklyActiveUserCount int64 Optional

Number of users with activity in Chat and Cowork unified in the 7-day rolling window. Omitted from the response on deployments that do not offer Chat and Cowork unified.

ChatDailyActiveUserCount int64 Optional

Number of users with claude.ai (chat) activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

ChatMonthlyActiveUserCount int64 Optional

Number of users with claude.ai (chat) activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ChatWeeklyActiveUserCount int64 Optional

Number of users with claude.ai (chat) activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ClaudeCodeDailyActiveUserCount int64 Optional

Number of users with Claude Code activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

ClaudeCodeMonthlyActiveUserCount int64 Optional

Number of users with Claude Code activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ClaudeCodeWeeklyActiveUserCount int64 Optional

Number of users with Claude Code activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ClaudeDesignDailyActiveUserCount int64 Optional

Number of users with Claude Design activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

ClaudeDesignMonthlyActiveUserCount int64 Optional

Number of users with Claude Design activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ClaudeDesignWeeklyActiveUserCount int64 Optional

Number of users with Claude Design activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

OfficeAgentDailyActiveUserCount int64 Optional

Number of users with Claude in Office activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

OfficeAgentMonthlyActiveUserCount int64 Optional

Number of users with Claude in Office activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

OfficeAgentWeeklyActiveUserCount int64 Optional

Number of users with Claude in Office activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ScienceDailyActiveUserCount int64 Optional

Number of users with Claude Science activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

ScienceEntitledUserCount int64 Optional

Number of users with a Claude Science seat entitlement (per-seat RBAC) at the time of the daily snapshot. The funnel top; independent of the org-level Claude Science toggle. Null when the response is scoped to an RBAC group — entitlement is org-wide and has no per-group analogue. Omitted from the response while the per-product breakdown is not enabled for this organization.

ScienceMonthlyActiveUserCount int64 Optional

Number of users with Claude Science activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

ScienceWeeklyActiveUserCount int64 Optional

Number of users with Claude Science activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.



type BetaAnalyticsSkillActivity struct { ChatMetrics; ClaudeCodeMetrics; CoworkMetrics; /\* 15 more \*/ }

Per-skill activity data for a given day.



ChatMetrics [BetaAnalyticsSkillChatMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude.ai activity metrics for a single skill on a given day.

DistinctConversationSkillUsedCount int64

Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



ClaudeCodeMetrics [BetaAnalyticsSkillClaudeCodeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Code activity metrics for a single skill on a given day.

DistinctSessionSkillUsedCount int64

Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



CoworkMetrics [BetaAnalyticsSkillCoworkMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cowork activity metrics for a single skill on a given day.

DistinctSessionSkillUsedCount int64

Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctUserCount int64

Number of distinct users who used the skill on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted.



OfficeMetrics [BetaAnalyticsSkillOfficeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single skill on a given day, broken out by Office product.

SkillName string

Name of the skill

AttributedListPrice string Optional

List-price (rate-card) value of the member requests attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD), from Claude Code, Cowork, and Office Agent request-level attribution — the value of requests that involved the skill, not the skill's incremental cost. Unlike `estimated_overage_spend` this reflects usage value regardless of how it was funded — seat-covered usage counts — but it is undiscounted and does not tie to billed spend or the organization's spend reporting. claude.ai chat usage carries no request-level attribution and contributes nothing: the field is null on `chat` product rows and on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start), and on ungrouped rows it covers the Claude Code + Cowork + Office Agent share only (null when no attributable usage exists). Also null under the same conditions as `estimated_overage_spend` (spend reporting not enabled for this organization, `office_agent` product cuts before the 2026-06-18 data-start). "0" means attributable usage existed but none was attributed to this skill. Addable across days: date-range rollup mode returns the window's sum. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.



ChatCoworkUnifiedMetrics BetaAnalyticsSkillActivityChatCoworkUnifiedMetrics Optional

Skill use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response on deployments that do not offer Chat and Cowork unified.



Chat [BetaAnalyticsSkillChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

A skill's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

DistinctConversationSkillUsedCount int64

Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Sessions [BetaAnalyticsSkillChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

A skill's use in Cowork sessions recorded while members had Chat
and Cowork unified turned on.

DistinctSessionSkillUsedCount int64

Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

Currency string Optional

Currency for this row's monetary fields (`estimated_overage_spend` and `attributed_list_price`), as an uppercase ISO-4217 code. Always "USD" when either amount is populated; null whenever both amounts are null.

EnableCount int64 Optional

Distinct accounts that enabled this skill on the requested day (claude.ai only — the skill analog of plugin `install_count`). The count is org-wide: null when enable reporting is not enabled for this organization, or when the request scopes to `user_id` / `rbac_group_id` / `product` via `group_by[]` or `filter[]` (an org-wide count would be misleading on per-cut rows). A distinct count, not an event count: summing across days double-counts members who enable the skill on more than one day, so it is also null in date-range rollup mode (`starting_date`/`ending_date`).

EstimatedOverageSpend string Optional

Estimated overage spend attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD; "1250" is $12.50, fractional cents possible) — an allocation of each member's daily post-discount, pre-credit metered overage spend (the same cost basis as the organization's spend reporting and the Cost & Usage API, so per-skill figures are directly comparable; spend with no skill attribution — including any member-day without skill invocations — is not represented, so skill rows sum to at most those totals) across the skills the member used. Overage only: usage covered by included seat allowances bills nothing and allocates $0 here — see `attributed_list_price` for the funding-independent usage-value companion. Claude Code, Cowork, and Office Agent spend use request-level skill attribution; claude.ai chat spend is approximated proportionally to skill-invoking messages. An estimate, not a billing number — and the cost of the requests/messages that involved the skill, not the skill's incremental cost (the same request would still have cost something without the skill active). "0" means no overage spend was attributed; null when spend reporting is not enabled for this organization, on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start). Addable across days: date-range rollup mode (`starting_date`/`ending_date`) returns the window's sum. With `group_by[]=user_id` each row carries the user's own attributed spend. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.

InvocationCount int64 Optional

Total number of times this skill was invoked on the requested day (the skill analog of plugin `invocation_count`). Unlike `distinct_user_count` — which answers '# of users' — this is the true '# of uses'. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Null when invocation reporting is not enabled for this organization. Sum across a date range for total uses in the window — date-range rollup mode (`starting_date`/`ending_date`) returns this sum directly.

Product string Optional

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

RBACGroupID string Optional

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

RBACGroupName string Optional

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.



ShareStatus BetaAnalyticsSkillActivityShareStatus Optional

Skill share status (claude.ai only): one of `private`, `organization`, or `public`. Null for skills used only in Claude Code or Office (no per-skill share-status concept) and when share-status reporting is not yet available for the organization. Filterable via `filter[]=share_status:{value}`.

One of the following:

const BetaAnalyticsSkillActivityShareStatusOrganization BetaAnalyticsSkillActivityShareStatus = "organization"

const BetaAnalyticsSkillActivityShareStatusPrivate BetaAnalyticsSkillActivityShareStatus = "private"

const BetaAnalyticsSkillActivityShareStatusPublic BetaAnalyticsSkillActivityShareStatus = "public"

SkillDisplayName string Optional

Human-readable display name for rows whose `skill_name` is an opaque skill id (user/organization skill types and plugin-delivered skills, whose user-defined names usage reports generally withhold). Organization-shared skills and skills delivered by the organization's own plugins (its plugin marketplaces and its library) resolve; plugin skill names are shown without their 'plugin:' prefix. The literal 'unknown' bucket row gets a fixed 'Unknown skill' label. For a member's own skill (private or personal-plugin) it is null, except when the skill's owner used it from Claude Code or Cowork in the requested period: then it shows the name that client reported at the time. Apart from that, the names of members' own skills are not disclosed to analytics-key holders. Also null for Anthropic-provided plugin skills (not resolved), for an organization skill or plugin whose name can no longer be found (for example, one since deleted), when `skill_name` is already a display name, or when display-name resolution is not enabled for this organization.

UserID string Optional

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



type BetaAnalyticsSkillChatCoworkUnifiedChatMetrics struct { DistinctConversationSkillUsedCount }

A skill's use in chat conversations recorded while members had
Chat and Cowork unified turned on.

DistinctConversationSkillUsedCount int64

Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsSkillChatCoworkUnifiedSessionsMetrics struct { DistinctSessionSkillUsedCount }

A skill's use in Cowork sessions recorded while members had Chat
and Cowork unified turned on.

DistinctSessionSkillUsedCount int64

Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsSkillChatMetrics struct { DistinctConversationSkillUsedCount }

Claude.ai activity metrics for a single skill on a given day.

DistinctConversationSkillUsedCount int64

Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsSkillClaudeCodeMetrics struct { DistinctSessionSkillUsedCount }

Claude Code activity metrics for a single skill on a given day.

DistinctSessionSkillUsedCount int64

Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsSkillCoworkMetrics struct { DistinctSessionSkillUsedCount }

Cowork activity metrics for a single skill on a given day.

DistinctSessionSkillUsedCount int64

Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsSkillOfficeMetrics struct { Excel; Outlook; Powerpoint; Word }

Office Agent activity metrics for a single skill on a given day, broken out by Office product.



Excel [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single skill on a given day within one Office product.

DistinctSessionSkillUsedCount int64

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Outlook [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single skill on a given day within one Office product.

DistinctSessionSkillUsedCount int64

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Powerpoint [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single skill on a given day within one Office product.

DistinctSessionSkillUsedCount int64

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



Word [BetaAnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single skill on a given day within one Office product.

DistinctSessionSkillUsedCount int64

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsSkillOfficeProductMetrics struct { DistinctSessionSkillUsedCount }

Office Agent activity metrics for a single skill on a given day within one Office product.

DistinctSessionSkillUsedCount int64

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



type BetaAnalyticsTokenType string

One of the following:

const BetaAnalyticsTokenTypeCacheCreationEphemeral1hInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_1h\_input\_tokens"

const BetaAnalyticsTokenTypeCacheCreationEphemeral5mInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_5m\_input\_tokens"

const BetaAnalyticsTokenTypeCacheReadInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_read\_input\_tokens"

const BetaAnalyticsTokenTypeOutputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "output\_tokens"

const BetaAnalyticsTokenTypeUncachedInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "uncached\_input\_tokens"



type BetaAnalyticsToolActionCounts struct { AcceptedCount; RejectedCount }

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



type BetaAnalyticsToolActions struct { EditTool; MultiEditTool; NotebookEditTool; WriteTool }

Per-tool accepted/rejected counts for Claude Code file modification tools.



EditTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



MultiEditTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



NotebookEditTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



WriteTool [BetaAnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Accepted/rejected counts for a single Claude Code tool type.

AcceptedCount int64

Number of tool proposals accepted

RejectedCount int64

Number of tool proposals rejected



type BetaAnalyticsUsageBucketedResult struct { CacheCreation; CacheReadInputTokens; ClaudeTagCategory; /\* 12 more \*/ }



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The number of input tokens for cache creation.



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

CacheReadInputTokens int64

The number of input tokens read from the cache.



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



InferenceGeo BetaAnalyticsUsageBucketedResultInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsUsageBucketedResultInferenceGeoGlobal BetaAnalyticsUsageBucketedResultInferenceGeo = "global"

const BetaAnalyticsUsageBucketedResultInferenceGeoUs BetaAnalyticsUsageBucketedResultInferenceGeo = "us"

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

OutputTokens int64

The number of output tokens generated.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).



ServerToolUse [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Server-side tool usage metrics.

WebSearchRequests int64

The number of web search requests made.

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsUsageBucketedResultSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsUsageBucketedResultSpeedFast BetaAnalyticsUsageBucketedResultSpeed = "fast"

const BetaAnalyticsUsageBucketedResultSpeedStandard BetaAnalyticsUsageBucketedResultSpeed = "standard"

UncachedInputTokens int64

The number of uncached input tokens processed.



type BetaAnalyticsUsageReportTimeBucket struct { EndingAt; Results; StartingAt }



EndingAt Time

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



Results [][BetaAnalyticsUsageBucketedResult](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The number of input tokens for cache creation.



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

CacheReadInputTokens int64

The number of input tokens read from the cache.



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



InferenceGeo BetaAnalyticsUsageBucketedResultInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsUsageBucketedResultInferenceGeoGlobal BetaAnalyticsUsageBucketedResultInferenceGeo = "global"

const BetaAnalyticsUsageBucketedResultInferenceGeoUs BetaAnalyticsUsageBucketedResultInferenceGeo = "us"

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

OutputTokens int64

The number of output tokens generated.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).



ServerToolUse [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Server-side tool usage metrics.

WebSearchRequests int64

The number of web search requests made.

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsUsageBucketedResultSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsUsageBucketedResultSpeedFast BetaAnalyticsUsageBucketedResultSpeed = "fast"

const BetaAnalyticsUsageBucketedResultSpeedStandard BetaAnalyticsUsageBucketedResultSpeed = "standard"

UncachedInputTokens int64

The number of uncached input tokens processed.



StartingAt Time

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time



type BetaAnalyticsUsageUsersItem struct { Actor; CacheCreation; CacheReadInputTokens; /\* 16 more \*/ }



Actor [BetaAnalyticsUserActor](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

The user this row's usage or cost is attributed to. Always a `user_actor`.

Type UserActor

Actor type. Always `"user_actor"`.

Deleted bool

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` stays populated for removed users and is null when the account has been deleted. `name` follows the rules described on that field. The `user_id` is still populated for reconciliation.

EmailAddress string

The user's email address, including for users who are no longer members of the organization or its associated organizations. Null when the account has been deleted (check `deleted`) and for system-minted service accounts, which have no person's mailbox behind them (check `name`).

Name string

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users. Rows for system-minted service accounts render the service name (for example, `"Claude Security"` for usage by Anthropic's security-patching service) or null.

UserID string

Tagged user ID.



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The number of input tokens for cache creation.



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

CacheReadInputTokens int64

The number of input tokens read from the cache.



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



EndingAt Time

End of the row's UTC time bucket (exclusive), as an RFC 3339 timestamp; equal to `starting_at` plus one `bucket_width`. Null unless `bucket_width` is set.

formatdate-time



InferenceGeo BetaAnalyticsUsageUsersItemInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsUsageUsersItemInferenceGeoGlobal BetaAnalyticsUsageUsersItemInferenceGeo = "global"

const BetaAnalyticsUsageUsersItemInferenceGeoUs BetaAnalyticsUsageUsersItemInferenceGeo = "us"

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

OutputTokens int64

The number of output tokens generated.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).



ServerToolUse [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Server-side tool usage metrics.

WebSearchRequests int64

The number of web search requests made.

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsUsageUsersItemSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsUsageUsersItemSpeedFast BetaAnalyticsUsageUsersItemSpeed = "fast"

const BetaAnalyticsUsageUsersItemSpeedStandard BetaAnalyticsUsageUsersItemSpeed = "standard"



StartingAt Time

Start of the row's UTC time bucket (inclusive), as an RFC 3339 timestamp. Null unless `bucket_width` is set; without `bucket_width`, each row aggregates the full requested range.

formatdate-time

TotalTokens int64

Total token count across all token types. This is the value the default `order_by` (`total_tokens`) sorts on.

UncachedInputTokens int64

The number of uncached input tokens processed.



type BetaAnalyticsUser struct { Type: "user"; ID; EmailAddress }

A user in the organization, identified by tagged id and email address.



Type User

Object type. Always `user`.

defaultuser

ID string

Tagged user identifier (e.g. `user_...`)

EmailAddress string

Email address of the user



type BetaAnalyticsUserActivity struct { ChatMetrics; ClaudeCodeMetrics; CoworkMetrics; /\* 10 more \*/ }

Per-user activity data for a given day.



ChatMetrics [BetaAnalyticsChatMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude.ai activity metrics for a single user on a given day.



ClaudeCodeMetrics [BetaAnalyticsClaudeCodeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Code activity metrics for a single user on a given day.



CoworkMetrics [BetaAnalyticsCoworkMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cowork activity metrics for a single user on a given day.



DesignMetrics [BetaAnalyticsDesignMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Design activity metrics for a single user on a given day.

DistinctProjectsCreatedCount int64

Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

DistinctProjectsUsedCount int64

Number of distinct Claude Design projects the user worked in. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

DistinctSessionCount int64

Number of distinct Claude Design sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent in Claude Design sessions



OfficeMetrics [BetaAnalyticsOfficeMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Office Agent activity metrics for a single user on a given day, broken out by Office product.



ScienceMetrics [BetaAnalyticsScienceMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Science activity metrics for a single user on a given day.

DelegationCount int64

Number of delegations (handoffs to a specialized agent) in Claude Science sessions

DistinctSessionCount int64

Number of distinct Claude Science sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

MessageCount int64

Number of messages sent in Claude Science sessions

RemoteComputeJobCount int64

Number of remote compute jobs launched from Claude Science sessions

SkillsUsedCount int64

Total number of skill invocations in Claude Science sessions

WebSearchCount int64

Number of web searches performed



ChatCoworkUnifiedMetrics BetaAnalyticsUserActivityChatCoworkUnifiedMetrics Optional

Activity recorded while the member had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into `chat` (chat activity) and `sessions` (Cowork activity). Omitted from the response on deployments that do not offer Chat and Cowork unified.



Chat [BetaAnalyticsChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Chat activity recorded while members had Chat and Cowork unified turned
on.



Sessions [BetaAnalyticsChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cowork session activity recorded while members had Chat and Cowork
unified turned on.

DistinctUserCount int64 Optional

Number of distinct active users represented by this row. Only set for grouped rollups (`group_by[]`); null for per-user rows. In date-range mode, recomputed as an exact distinct count of the group's active members over the requested window, never a sum of per-day values.



LastActivityDate Time Optional

Most recent UTC day (YYYY-MM-DD) on which the user had any counted activity, within the requested window: equal to the requested `date` in single-day mode, and to the latest active day from `starting_date` (inclusive) to `ending_date` (exclusive) in date-range rollup mode — never a day earlier than the window start. On filtered requests (`filter[]`) only days matching the filter count: with `filter[]=rbac_group_id:{id}` it is the last day the user was active while a member of that group, consistent with the row's other metrics. On grouped (`group_by[]`) rows it is the latest day any member of the group was active (the requested `date` in single-day mode). Omitted from the response while last-activity reporting is not enabled for this organization.

formatdate

RBACGroupID string Optional

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

RBACGroupName string Optional

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.



User [BetaAnalyticsUser](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) Optional

The user this row describes. Null on rows aggregated across users.



Type User

Object type. Always `user`.

defaultuser

ID string

Tagged user identifier (e.g. `user_...`)

EmailAddress string

Email address of the user



type BetaAnalyticsUserActor struct { Type: "user\_actor"; Deleted; EmailAddress; /\* 2 more \*/ }

Type UserActor

Actor type. Always `"user_actor"`.

Deleted bool

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` stays populated for removed users and is null when the account has been deleted. `name` follows the rules described on that field. The `user_id` is still populated for reconciliation.

EmailAddress string

The user's email address, including for users who are no longer members of the organization or its associated organizations. Null when the account has been deleted (check `deleted`) and for system-minted service accounts, which have no person's mailbox behind them (check `name`).

Name string

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users. Rows for system-minted service accounts render the service name (for example, `"Claude Security"` for usage by Anthropic's security-patching service) or null.

UserID string

Tagged user ID.

#### Analytics[Summaries](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/summaries?version=2023-06-01)

##### [Get Activity Summaries](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/summaries/list?version=2023-06-01)

client.Beta.Organization.Analytics.Summaries.List(ctx, query) (\*PageCursor[[BetaAnalyticsSingleDayActivitySummary](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/summaries

Get organization-wide activity summaries for a date range.

#### Analytics[Users](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/users?version=2023-06-01)

##### [List User Activity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/users/list?version=2023-06-01)

client.Beta.Organization.Analytics.Users.List(ctx, query) (\*PageCursor[[BetaAnalyticsUserActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/users

Get per-user activity for a given day, with cursor-based pagination.

#### AnalyticsAppsChat[Projects](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat/projects?version=2023-06-01)

##### [Get Chat Project Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat/projects/list?version=2023-06-01)

client.Beta.Organization.Analytics.Apps.Chat.Projects.List(ctx, query) (\*PageCursor[[BetaAnalyticsProjectActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/apps/chat/projects

Get per-project activity for a given day, with cursor-based pagination.

#### Analytics[Connectors](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/connectors?version=2023-06-01)

##### [Get Connector Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/connectors/list?version=2023-06-01)

client.Beta.Organization.Analytics.Connectors.List(ctx, query) (\*PageCursor[[BetaAnalyticsConnectorActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/connectors

Get per-connector usage for a given day, with cursor-based pagination.

#### Analytics[Plugins](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/plugins?version=2023-06-01)

##### [Get Plugin Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/plugins/list?version=2023-06-01)

client.Beta.Organization.Analytics.Plugins.List(ctx, query) (\*PageCursor[[BetaAnalyticsPluginActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/plugins

Get per-plugin install + invocation usage for a given day, with pagination.

#### Analytics[Skills](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/skills?version=2023-06-01)

##### [Get Skill Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/skills/list?version=2023-06-01)

client.Beta.Organization.Analytics.Skills.List(ctx, query) (\*PageCursor[[BetaAnalyticsSkillActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/skills

Get per-skill usage for a given day, with cursor-based pagination.

#### Analytics[Artifacts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/artifacts?version=2023-06-01)

##### [Get Artifact Activity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/artifacts/list?version=2023-06-01)

client.Beta.Organization.Analytics.Artifacts.List(ctx, query) (\*PageCursor[[BetaAnalyticsArtifactActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/artifacts

Get artifact-creation activity for a given day, broken out by MIME type.

#### Analytics[Usage Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/usage_report?version=2023-06-01)

##### [Get Token Usage Over Time](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/usage_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.UsageReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsUsageReportTimeBucket](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/usage\_report

Get token usage over time across a date range.

#### Analytics[User Usage Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_usage_report?version=2023-06-01)

##### [Get Per-User Token Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_usage_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.UserUsageReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsUsageUsersItem](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/user\_usage\_report

Get per-user token usage across a date range.

#### Analytics[Cost Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report?version=2023-06-01)

##### [Get Cost Over Time](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.CostReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsCostReportTimeBucket](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/cost\_report

Get cost in USD over time across a date range.

#### Analytics[User Cost Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_cost_report?version=2023-06-01)

##### [Get Per-User Cost](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_cost_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.UserCostReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsCostUsersItem](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/user\_cost\_report

Get per-user cost in USD across a date range.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fanalytics+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
