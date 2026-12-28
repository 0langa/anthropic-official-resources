# Analytics

API versionAPI version: 2023-06-01

LanguageLanguage: PHP



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/beta/organization/analytics).

##### Models



class [AnalyticsArtifactActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $artifactType; $artifactsCreatedCount; $distinctUserCount; /\* 6 more \*/ }

string artifactType

Canonical artifact MIME type (e.g. `text/markdown`, `application/vnd.ant.react`, `image/svg+xml`), or `other`. Claude Code and Cowork artifacts report as `text/html`.

int artifactsCreatedCount

Number of artifacts created in this bucket on the requested day

int distinctUserCount

Number of distinct users who created artifacts in this bucket on the requested day

bool isShared

Whether the artifacts in this bucket have ever been shared (a Claude Code / Cowork artifact is shared once anyone beyond its creator may open it: named members, the whole organization, or anyone with the link).

int publishedArtifactsCreatedCount

Number of those artifacts that have been published (for Claude Code / Cowork artifacts: open to anyone with the link); never exceeds `artifacts_created_count`

?string product

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

?string rbacGroupID

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

?string rbacGroupName

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

?string userID

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



class [AnalyticsChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $connectorsUsedCount; $distinctArtifactsCreatedCount; $distinctConnectorsUsedCount; /\* 9 more \*/ }

int connectorsUsedCount

Same measure as `chat_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

int distinctArtifactsCreatedCount

Same measure as `chat_metrics.distinct_artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

?int distinctConnectorsUsedCount

Same measure as `chat_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctConversationCount

Same measure as `chat_metrics.distinct_conversation_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctFilesUploadedCount

Same measure as `chat_metrics.distinct_files_uploaded_count`, for activity recorded while members had Chat and Cowork unified turned on. It counts uploaded files as well as files Claude created and images returned by Claude's tools, such as screenshots. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int distinctProjectsCreatedCount

Same measure as `chat_metrics.distinct_projects_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

?int distinctProjectsUsedCount

Same measure as `chat_metrics.distinct_projects_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSharedArtifactsViewedCount

Always null: shared-artifact views are not currently measured.

?int distinctSkillsUsedCount

Same measure as `chat_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int messageCount

Same measure as `chat_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

int sharedConversationsViewedCount

Same measure as `chat_metrics.shared_conversations_viewed_count`, for activity recorded while members had Chat and Cowork unified turned on.

int thinkingMessageCount

Same measure as `chat_metrics.thinking_message_count`, for activity recorded while members had Chat and Cowork unified turned on.



class [AnalyticsChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $actionCount; $artifactsCreatedCount; $connectorsUsedCount; /\* 14 more \*/ }

int actionCount

Same measure as `cowork_metrics.action_count`, for activity recorded while members had Chat and Cowork unified turned on.

int artifactsCreatedCount

Same measure as `cowork_metrics.artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

int connectorsUsedCount

Same measure as `cowork_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

int dispatchTurnCount

Same measure as `cowork_metrics.dispatch_turn_count`, for activity recorded while members had Chat and Cowork unified turned on.

?int distinctConnectorsUsedCount

Same measure as `cowork_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctPluginsUsedCount

Same measure as `cowork_metrics.distinct_plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSessionCount

Same measure as `cowork_metrics.distinct_session_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSkillsUsedCount

Same measure as `cowork_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int editToolCount

Same measure as `cowork_metrics.edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

?int fileEditCount

Same measure as `cowork_metrics.file_edit_count`, for activity recorded while members had Chat and Cowork unified turned on.

int messageCount

Same measure as `cowork_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

?int multiEditToolCount

Same measure as `cowork_metrics.multi_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. Claude no longer has a multi-edit tool, so expect 0 when not null; each edit is now a separate Edit tool call, counted in `edit_tool_count` and `file_edit_count`.

?int notebookEditToolCount

Same measure as `cowork_metrics.notebook_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

?int pluginsUsedCount

Same measure as `cowork_metrics.plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

?int sessionsWithFileEditsCount

Same measure as `cowork_metrics.sessions_with_file_edits_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int skillsUsedCount

Same measure as `cowork_metrics.skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

?int writeToolCount

Same measure as `cowork_metrics.write_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.



class [AnalyticsChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $connectorsUsedCount; $distinctArtifactsCreatedCount; $distinctConnectorsUsedCount; /\* 9 more \*/ }

int connectorsUsedCount

Number of MCP connector invocations.

int distinctArtifactsCreatedCount

Number of distinct artifacts created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

?int distinctConnectorsUsedCount

Distinct claude.ai connectors this user used. Excludes calls whose connector could not be identified and all calls from organizations with zero data retention. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctConversationCount

Number of distinct conversations the user participated in. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctFilesUploadedCount

Number of distinct files uploaded. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int distinctProjectsCreatedCount

Number of distinct projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

?int distinctProjectsUsedCount

Number of distinct projects used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSharedArtifactsViewedCount

Number of distinct shared artifacts the user viewed. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSkillsUsedCount

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int messageCount

Number of messages sent

int sharedConversationsViewedCount

Number of times the user opened a shared conversation in a project

int thinkingMessageCount

Number of messages that used extended thinking



class [AnalyticsClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $coreMetrics; $toolActions; }

[AnalyticsCoreCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) coreMetrics

Core Claude Code activity metrics for a single user on a given day.

[AnalyticsToolActions](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) toolActions

Per-tool accepted/rejected counts for Claude Code file modification tools.



enum [AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"



class [AnalyticsConnectorActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $chatMetrics; $claudeCodeMetrics; $connectorName; /\* 14 more \*/ }

[AnalyticsConnectorChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) chatMetrics

Claude.ai activity metrics for a single connector on a given day.

[AnalyticsConnectorClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeCodeMetrics

Claude Code activity metrics for a single connector on a given day.

string connectorName

Name of the connector. Some rows carry an opaque connector id here instead of a readable name; `connector_display_name` holds the resolved name for those rows.

[AnalyticsConnectorCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) coworkMetrics

Cowork activity metrics for a single connector on a given day.

int distinctUserCount

Number of distinct users who used the connector on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

[AnalyticsConnectorOfficeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) officeMetrics

Office Agent activity metrics for a single connector on a given day, broken out by Office product.

?ChatCoworkUnifiedMetrics chatCoworkUnifiedMetrics

Connector use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response on deployments that do not offer Chat and Cowork unified.

?string connectorDisplayName

Human-readable display name for rows whose `connector_name` is an opaque connector id rather than a readable name, resolved at request time from the organization's connectors (including connectors that have since been removed). `connector_name` remains the row's stable key for sorting and pagination, and `filter[]=connector_name:{value}` also matches these rows by display name. Display names are not unique, and the same connector's claude.ai usage can appear under a separate row with a readable `connector_name`. Null when `connector_name` is already a readable name, when the id cannot be resolved to one of the organization's connectors, or when display-name resolution is not enabled for this organization.

?int individualAuthDistinctUserCount

Number of distinct users whose use of this connector on the requested day ran on their own individual credential, connected through their own consent flow. Companion bucket to `managed_auth_distinct_user_count`, which carries the measurement, attribution, and null rules. Users whose requests used no stored credential count in neither bucket.

?int managedAuthDistinctUserCount

Number of distinct users whose use of this connector on the requested day ran on Enterprise Managed Auth (an organization-managed credential provisioned through the organization's identity provider), read from the token record each request used. Null, never 0, when managed-auth reporting is not enabled for the organization, the value cannot be attributed to the row, no credentialed requests and no managed-token mint events (a managed credential being provisioned for a user's use of the connector) were observed that day, or the day predates 2026-07-01, the first day the backing data exists (forward-only data, no backfill). When credentialed requests or mint events were observed and attributed, both managed-auth fields populate, reporting 0 for a bucket with no users; the two counts are independent, not a partition — a user whose requests that day used both kinds of credential counts in both. Mint events carry user but not surface attribution, so they count as observed auth activity on `user_id` and `rbac_group_id` cuts — attributed to the user the credential was provisioned for — but never on a cut that references `product` (group or filter). Date-range rollup mode (`starting_date`/`ending_date`) computes both fields exactly over the window — distinct users with at least one qualifying day — when the whole window starts on or after 2026-07-01, with the null-versus-0 and mint-event rules applying with the window in place of the day; a range starting earlier reports every managed-auth field as null, never a partial-window value.

?string product

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

?string rbacGroupID

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

?string rbacGroupName

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

?int readCallCount

Number of connector tool calls on the requested day whose trusted read-only annotation marked them read-only. Call count, not distinct users. Every call recorded on a classified surface lands in exactly one of `read_call_count`, `write_call_count`, or `unclassified_call_count`, so the three sum to the day's classified calls. Classification is forward-only per surface: claude.ai from 2026-06-01, Claude Code from 2026-05-30, Claude in Office from 2026-05-29, Cowork from 2026-06-02 (Cowork clients predating annotation forwarding land in `unclassified_call_count`). Null, never 0, when the value cannot be stated: the read/write split is not enabled for this organization, or the day predates 2026-05-29. For a date-range total, sum the per-day values, but treat a window that extends before 2026-05-29 as null rather than summing only its covered days — date-range rollup mode (`starting_date`/`ending_date`) applies both rules server-side.

?int unclassifiedCallCount

Number of connector tool calls on the requested day with no trusted read-only annotation — the annotation is optional in the MCP spec and is discarded when connector access controls are active, so unclassified calls are common. This field shows how much of the day's classified activity the read/write split actually covers. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.

?string userID

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

?int writeCallCount

Number of connector tool calls on the requested day whose trusted read-only annotation marked them not read-only. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.



class [AnalyticsConnectorChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctConversationConnectorUsedCount; }

?int distinctConversationConnectorUsedCount

Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsConnectorChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionConnectorUsedCount; }

?int distinctSessionConnectorUsedCount

Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsConnectorChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctConversationConnectorUsedCount; }

?int distinctConversationConnectorUsedCount

Number of distinct conversations in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsConnectorClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionConnectorUsedCount; }

?int distinctSessionConnectorUsedCount

Number of distinct Claude Code sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsConnectorCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionConnectorUsedCount; }

?int distinctSessionConnectorUsedCount

Number of distinct Cowork sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsConnectorOfficeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $excel; $outlook; $powerpoint; $word; }

[AnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) excel

Office Agent activity metrics for a single connector on a given day within one Office product.

[AnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) outlook

Office Agent activity metrics for a single connector on a given day within one Office product.

[AnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) powerpoint

Office Agent activity metrics for a single connector on a given day within one Office product.

[AnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) word

Office Agent activity metrics for a single connector on a given day within one Office product.



class [AnalyticsConnectorOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionConnectorUsedCount; }

?int distinctSessionConnectorUsedCount

Number of distinct Office Agent sessions in which the connector was used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



enum [AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)

One of the following:

"0-200k"

"200k-1M"



class [AnalyticsCoreCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $artifactsCreatedCount; $commitCount; $distinctSessionCount; /\* 2 more \*/ }

int artifactsCreatedCount

Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

int commitCount

Number of commits made via Claude Code

?int distinctSessionCount

Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count.

[AnalyticsLinesOfCode](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) linesOfCode

Lines of code added and removed via Claude Code.

int pullRequestCount

Number of pull requests created via Claude Code



class [AnalyticsCostBucketedResult](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $amount; $claudeTagCategory; $claudeTagUserID; /\* 12 more \*/ }

string amount

Amount (post-discount, pre-credit) in fractional cents.

?[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeTagCategory

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

?string claudeTagUserID

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.

?[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) contextWindow

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

?[AnalyticsCostType](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) costType

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

string currency

Currency code for the cost amount. Currently always `"USD"`.

?InferenceGeo inferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

string listAmount

List-price amount (pre-discount) in fractional cents.

?string model

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

?string product

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

?string rbacGroupID

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

?int requests

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

?string slackChannelID

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).

?Speed speed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

?[AnalyticsTokenType](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) tokenType

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.



class [AnalyticsCostReportTimeBucket](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $endingAt; $results; $startingAt; }

\Datetime endingAt

End of the time bucket (exclusive) in RFC 3339 format.

list<[AnalyticsCostBucketedResult](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> results

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).

\Datetime startingAt

Start of the time bucket (inclusive) in RFC 3339 format.



enum [AnalyticsCostType](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)

One of the following:

"code\_execution"

"tokens"

"web\_search"



class [AnalyticsCostUsersItem](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $actor; $amount; $claudeTagCategory; /\* 15 more \*/ }

[AnalyticsUserActor](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) actor

The user this row's usage or cost is attributed to. Always a `user_actor`.

string amount

Amount (post-discount, pre-credit) in fractional cents (minor units).

?[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeTagCategory

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

?string claudeTagUserID

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.

?[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) contextWindow

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

?[AnalyticsCostType](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) costType

Cost component breakdown; null when returning the combined total.

string currency

Currency code for the cost amount. Currently always `"USD"`.

?\Datetime endingAt

End of the row's UTC time bucket (exclusive), as an RFC 3339 timestamp; equal to `starting_at` plus one `bucket_width`. Null unless `bucket_width` is set.

?InferenceGeo inferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

string listAmount

List-price amount (pre-discount) in fractional cents.

?string model

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

?string product

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

?string rbacGroupID

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

?int requests

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

?string slackChannelID

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).

?Speed speed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

?\Datetime startingAt

Start of the row's UTC time bucket (inclusive), as an RFC 3339 timestamp. Null unless `bucket_width` is set; without `bucket_width`, each row aggregates the full requested range.

?[AnalyticsTokenType](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) tokenType

Token type when `cost_type` is `tokens`; null otherwise.



class [AnalyticsCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $actionCount; $artifactsCreatedCount; $connectorsUsedCount; /\* 14 more \*/ }

int actionCount

Number of tool actions completed in Cowork sessions

int artifactsCreatedCount

Number of artifacts created in Cowork sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

int connectorsUsedCount

Total number of connector invocations in Cowork sessions

int dispatchTurnCount

Number of Dispatch (background agent) turns completed

?int distinctConnectorsUsedCount

Number of distinct connectors used in Cowork sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSessionCount

Number of distinct Cowork sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSkillsUsedCount

Number of distinct skills used in Cowork sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int messageCount

Number of messages sent in Cowork sessions

int skillsUsedCount

Total number of skill invocations in Cowork sessions

?int distinctPluginsUsedCount

Number of distinct plugins used in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int editToolCount

Number of successful Edit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

?int fileEditCount

Number of successful file-edit tool calls (Edit, MultiEdit, Write, NotebookEdit) in Cowork sessions. Null, never 0, while the file-edit metrics are not enabled for this organization.

?int multiEditToolCount

Number of successful MultiEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

?int notebookEditToolCount

Number of successful NotebookEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

?int pluginsUsedCount

Total number of plugin invocations in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization.

?int sessionsWithFileEditsCount

Number of distinct Cowork sessions with at least one successful file-edit tool call. Null while the file-edit metrics are not enabled for this organization. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int writeToolCount

Number of successful Write tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.



class [AnalyticsDesignMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctProjectsCreatedCount; $distinctProjectsUsedCount; $distinctSessionCount; $messageCount; }

int distinctProjectsCreatedCount

Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

?int distinctProjectsUsedCount

Number of distinct Claude Design projects the user worked in. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSessionCount

Number of distinct Claude Design sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int messageCount

Number of messages sent in Claude Design sessions



enum [AnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)

One of the following:

"global"

"not\_available"

"us"



class [AnalyticsLinesOfCode](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $addedCount; $removedCount; }

int addedCount

Lines of code added

int removedCount

Lines of code removed



class [AnalyticsOfficeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $excel; $outlook; $powerpoint; $word; }

[AnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) excel

Office Agent activity metrics for a single user on a given day within one Office product.

[AnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) outlook

Office Agent activity metrics for a single user on a given day within one Office product.

[AnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) powerpoint

Office Agent activity metrics for a single user on a given day within one Office product.

[AnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) word

Office Agent activity metrics for a single user on a given day within one Office product.



class [AnalyticsOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $connectorsUsedCount; $distinctConnectorsUsedCount; $distinctSessionCount; /\* 3 more \*/ }

int connectorsUsedCount

Number of MCP connector invocations

?int distinctConnectorsUsedCount

Number of distinct MCP connectors used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSessionCount

Number of distinct Office Agent sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

?int distinctSkillsUsedCount

Number of distinct skills used. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int messageCount

Number of messages sent

int skillsUsedCount

Number of skill invocations



class [AnalyticsPluginActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $claudeCodeMetrics; $coworkMetrics; $distinctUserCount; /\* 9 more \*/ }

[AnalyticsPluginClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeCodeMetrics

Claude Code activity metrics for a single plugin on a given day.

[AnalyticsPluginCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) coworkMetrics

Cowork activity metrics for a single plugin on a given day.

int distinctUserCount

Number of distinct users with recorded install or invocation activity for the plugin on the requested day (install-only users count), or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

?int installCount

Number of distinct users who installed the plugin on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

int invocationCount

Number of plugin invocations on the requested day

string pluginName

Name of the plugin

?ChatCoworkUnifiedMetrics chatCoworkUnifiedMetrics

Plugin use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on. A count is null in date-range mode where it cannot be computed. Omitted from the response on deployments that do not offer Chat and Cowork unified.

?string pluginID

Stable plugin identifier when available (e.g. `serena@claude-plugins-official`). Null for third-party Claude Code plugins (redacted at the source) and Cowork slash commands that carry only a hashed id.

?string product

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

?string rbacGroupID

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

?string rbacGroupName

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

?string userID

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



class [AnalyticsPluginClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionPluginUsedCount; }

?int distinctSessionPluginUsedCount

Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsPluginCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionPluginUsedCount; }

?int distinctSessionPluginUsedCount

Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.



enum [AnalyticsProductFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)

One of the following:

"chat"

"chat\_cowork\_unified"

"claude-tag"

"claude\_code"

"claude\_design"

"claude\_in\_chrome"

"cowork"

"office\_agent"



class [AnalyticsProjectActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctUserCount; $messageCount; $projectID; /\* 8 more \*/ }

int distinctUserCount

Number of distinct users who used the project on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values.

int messageCount

Number of messages sent in the project on the requested day

string projectID

Tagged project identifier (e.g. `claude_proj_...`)

string projectName

Name of the project

?\Datetime createdAt

Project creation timestamp in RFC 3339 format. Null if the project was deleted before attribution was recorded.

?[AnalyticsUser](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) createdBy

User who created the project. Null if the project was deleted before attribution was recorded, or if the creator's account no longer exists.

?int distinctConversationCount

Number of distinct conversations in the project. Null on aggregated rows where a distinct count cannot be computed.

?string product

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

?string rbacGroupID

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

?string rbacGroupName

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

?string userID

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



class [AnalyticsScienceMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $delegationCount; $distinctSessionCount; $messageCount; /\* 2 more \*/ }

int delegationCount

Number of delegations (handoffs to a specialized agent) in Claude Science sessions

?int distinctSessionCount

Number of distinct Claude Science sessions. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

int messageCount

Number of messages sent in Claude Science sessions

int remoteComputeJobCount

Number of remote compute jobs launched from Claude Science sessions

int skillsUsedCount

Total number of skill invocations in Claude Science sessions



class [AnalyticsServerToolUse](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $webSearchRequests; }

int webSearchRequests

The number of web search requests made.



class [AnalyticsSingleDayActivitySummary](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $assignedSeatCount; $coworkDailyActiveUserCount; $coworkMonthlyActiveUserCount; /\* 29 more \*/ }

?int assignedSeatCount

Number of seats currently assigned to members. Null when the response is scoped to an RBAC group — seat assignment is org-wide and has no per-group analogue.

int coworkDailyActiveUserCount

Number of users with Cowork activity on the requested day

int coworkMonthlyActiveUserCount

Number of users with Cowork activity in the 30-day rolling window

int coworkWeeklyActiveUserCount

Number of users with Cowork activity in the 7-day rolling window

int dailyActiveUserCount

Number of users with token consumption on the requested day

?float dailyAdoptionRate

Percentage of assigned seats with activity on the requested day (`DAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

\Datetime endingAt

End of the aggregation period (exclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-16T00:00:00Z`).

int monthlyActiveUserCount

Number of users with token consumption in the 30-day rolling window

?float monthlyAdoptionRate

Percentage of assigned seats with activity in the 30-day rolling window (`MAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

?int pendingInviteCount

Number of pending invitations to join the organization. Null when the response is scoped to an RBAC group.

\Datetime startingAt

Start of the aggregation period (inclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-15T00:00:00Z`).

int weeklyActiveUserCount

Number of users with token consumption in the 7-day rolling window

?float weeklyAdoptionRate

Percentage of assigned seats with activity in the 7-day rolling window (`WAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

?int chatCoworkUnifiedDailyActiveUserCount

Number of users with activity in Chat and Cowork unified on the requested day. Omitted from the response on deployments that do not offer Chat and Cowork unified.

?int chatCoworkUnifiedMonthlyActiveUserCount

Number of users with activity in Chat and Cowork unified in the 28-day rolling window (30 days when the request filters by `rbac_group_id`). Omitted from the response on deployments that do not offer Chat and Cowork unified.

?int chatCoworkUnifiedWeeklyActiveUserCount

Number of users with activity in Chat and Cowork unified in the 7-day rolling window. Omitted from the response on deployments that do not offer Chat and Cowork unified.

?int chatDailyActiveUserCount

Number of users with claude.ai (chat) activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int chatMonthlyActiveUserCount

Number of users with claude.ai (chat) activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int chatWeeklyActiveUserCount

Number of users with claude.ai (chat) activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int claudeCodeDailyActiveUserCount

Number of users with Claude Code activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int claudeCodeMonthlyActiveUserCount

Number of users with Claude Code activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int claudeCodeWeeklyActiveUserCount

Number of users with Claude Code activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int claudeDesignDailyActiveUserCount

Number of users with Claude Design activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int claudeDesignMonthlyActiveUserCount

Number of users with Claude Design activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int claudeDesignWeeklyActiveUserCount

Number of users with Claude Design activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int officeAgentDailyActiveUserCount

Number of users with Claude in Office activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int officeAgentMonthlyActiveUserCount

Number of users with Claude in Office activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int officeAgentWeeklyActiveUserCount

Number of users with Claude in Office activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int scienceDailyActiveUserCount

Number of users with Claude Science activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int scienceEntitledUserCount

Number of users with a Claude Science seat entitlement (per-seat RBAC) at the time of the daily snapshot. The funnel top; independent of the org-level Claude Science toggle. Null when the response is scoped to an RBAC group — entitlement is org-wide and has no per-group analogue. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int scienceMonthlyActiveUserCount

Number of users with Claude Science activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

?int scienceWeeklyActiveUserCount

Number of users with Claude Science activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.



class [AnalyticsSkillActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $chatMetrics; $claudeCodeMetrics; $coworkMetrics; /\* 15 more \*/ }

[AnalyticsSkillChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) chatMetrics

Claude.ai activity metrics for a single skill on a given day.

[AnalyticsSkillClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeCodeMetrics

Claude Code activity metrics for a single skill on a given day.

[AnalyticsSkillCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) coworkMetrics

Cowork activity metrics for a single skill on a given day.

int distinctUserCount

Number of distinct users who used the skill on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window's per-member daily rows, never a sum of per-day values. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted.

[AnalyticsSkillOfficeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) officeMetrics

Office Agent activity metrics for a single skill on a given day, broken out by Office product.

string skillName

Name of the skill

?string attributedListPrice

List-price (rate-card) value of the member requests attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD), from Claude Code, Cowork, and Office Agent request-level attribution — the value of requests that involved the skill, not the skill's incremental cost. Unlike `estimated_overage_spend` this reflects usage value regardless of how it was funded — seat-covered usage counts — but it is undiscounted and does not tie to billed spend or the organization's spend reporting. claude.ai chat usage carries no request-level attribution and contributes nothing: the field is null on `chat` product rows and on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start), and on ungrouped rows it covers the Claude Code + Cowork + Office Agent share only (null when no attributable usage exists). Also null under the same conditions as `estimated_overage_spend` (spend reporting not enabled for this organization, `office_agent` product cuts before the 2026-06-18 data-start). "0" means attributable usage existed but none was attributed to this skill. Addable across days: date-range rollup mode returns the window's sum. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.

?ChatCoworkUnifiedMetrics chatCoworkUnifiedMetrics

Skill use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response on deployments that do not offer Chat and Cowork unified.

?string currency

Currency for this row's monetary fields (`estimated_overage_spend` and `attributed_list_price`), as an uppercase ISO-4217 code. Always "USD" when either amount is populated; null whenever both amounts are null.

?int enableCount

Distinct accounts that enabled this skill on the requested day (claude.ai only — the skill analog of plugin `install_count`). The count is org-wide: null when enable reporting is not enabled for this organization, or when the request scopes to `user_id` / `rbac_group_id` / `product` via `group_by[]` or `filter[]` (an org-wide count would be misleading on per-cut rows). A distinct count, not an event count: summing across days double-counts members who enable the skill on more than one day, so it is also null in date-range rollup mode (`starting_date`/`ending_date`).

?string estimatedOverageSpend

Estimated overage spend attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD; "1250" is $12.50, fractional cents possible) — an allocation of each member's daily post-discount, pre-credit metered overage spend (the same cost basis as the organization's spend reporting and the Cost & Usage API, so per-skill figures are directly comparable; spend with no skill attribution — including any member-day without skill invocations — is not represented, so skill rows sum to at most those totals) across the skills the member used. Overage only: usage covered by included seat allowances bills nothing and allocates $0 here — see `attributed_list_price` for the funding-independent usage-value companion. Claude Code, Cowork, and Office Agent spend use request-level skill attribution; claude.ai chat spend is approximated proportionally to skill-invoking messages. An estimate, not a billing number — and the cost of the requests/messages that involved the skill, not the skill's incremental cost (the same request would still have cost something without the skill active). "0" means no overage spend was attributed; null when spend reporting is not enabled for this organization, on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start). Addable across days: date-range rollup mode (`starting_date`/`ending_date`) returns the window's sum. With `group_by[]=user_id` each row carries the user's own attributed spend. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.

?int invocationCount

Total number of times this skill was invoked on the requested day (the skill analog of plugin `invocation_count`). Unlike `distinct_user_count` — which answers '# of users' — this is the true '# of uses'. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Null when invocation reporting is not enabled for this organization. Sum across a date range for total uses in the window — date-range rollup mode (`starting_date`/`ending_date`) returns this sum directly.

?string product

Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

?string rbacGroupID

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

?string rbacGroupName

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

?ShareStatus shareStatus

Skill share status (claude.ai only): one of `private`, `organization`, or `public`. Null for skills used only in Claude Code or Office (no per-skill share-status concept) and when share-status reporting is not yet available for the organization. Filterable via `filter[]=share_status:{value}`.

?string skillDisplayName

Human-readable display name for rows whose `skill_name` is an opaque skill id (user/organization skill types and plugin-delivered skills, whose user-defined names usage reports generally withhold). Organization-shared skills and skills delivered by the organization's own plugins (its plugin marketplaces and its library) resolve; plugin skill names are shown without their 'plugin:' prefix. The literal 'unknown' bucket row gets a fixed 'Unknown skill' label. For a member's own skill (private or personal-plugin) it is null, except when the skill's owner used it from Claude Code or Cowork in the requested period: then it shows the name that client reported at the time. Apart from that, the names of members' own skills are not disclosed to analytics-key holders. Also null for Anthropic-provided plugin skills (not resolved), for an organization skill or plugin whose name can no longer be found (for example, one since deleted), when `skill_name` is already a display name, or when display-name resolution is not enabled for this organization.

?string userID

Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.



class [AnalyticsSkillChatCoworkUnifiedChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctConversationSkillUsedCount; }

?int distinctConversationSkillUsedCount

Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsSkillChatCoworkUnifiedSessionsMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionSkillUsedCount; }

?int distinctSessionSkillUsedCount

Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsSkillChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctConversationSkillUsedCount; }

?int distinctConversationSkillUsedCount

Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsSkillClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionSkillUsedCount; }

?int distinctSessionSkillUsedCount

Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsSkillCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionSkillUsedCount; }

?int distinctSessionSkillUsedCount

Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



class [AnalyticsSkillOfficeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $excel; $outlook; $powerpoint; $word; }

[AnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) excel

Office Agent activity metrics for a single skill on a given day within one Office product.

[AnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) outlook

Office Agent activity metrics for a single skill on a given day within one Office product.

[AnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) powerpoint

Office Agent activity metrics for a single skill on a given day within one Office product.

[AnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) word

Office Agent activity metrics for a single skill on a given day within one Office product.



class [AnalyticsSkillOfficeProductMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $distinctSessionSkillUsedCount; }

?int distinctSessionSkillUsedCount

Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (HLL, typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.



enum [AnalyticsTokenType](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"



class [AnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $acceptedCount; $rejectedCount; }

int acceptedCount

Number of tool proposals accepted

int rejectedCount

Number of tool proposals rejected



class [AnalyticsToolActions](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $editTool; $multiEditTool; $notebookEditTool; $writeTool; }

[AnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) editTool

Accepted/rejected counts for a single Claude Code tool type.

[AnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) multiEditTool

Accepted/rejected counts for a single Claude Code tool type.

[AnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) notebookEditTool

Accepted/rejected counts for a single Claude Code tool type.

[AnalyticsToolActionCounts](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) writeTool

Accepted/rejected counts for a single Claude Code tool type.



class [AnalyticsUsageBucketedResult](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $cacheCreation; $cacheReadInputTokens; $claudeTagCategory; /\* 12 more \*/ }

[BetaCacheCreation](https://platform.claude.com/docs/en/api/php/beta/messages?version=2023-06-01) cacheCreation

The number of input tokens for cache creation.

int cacheReadInputTokens

The number of input tokens read from the cache.

?[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeTagCategory

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

?string claudeTagUserID

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.

?[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) contextWindow

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

?InferenceGeo inferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

?string model

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

int outputTokens

The number of output tokens generated.

?string product

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

?string rbacGroupID

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

?int requests

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

[AnalyticsServerToolUse](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) serverToolUse

Server-side tool usage metrics.

?string slackChannelID

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).

?Speed speed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

int uncachedInputTokens

The number of uncached input tokens processed.



class [AnalyticsUsageReportTimeBucket](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $endingAt; $results; $startingAt; }

\Datetime endingAt

End of the time bucket (exclusive) in RFC 3339 format.

list<[AnalyticsUsageBucketedResult](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> results

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).

\Datetime startingAt

Start of the time bucket (inclusive) in RFC 3339 format.



class [AnalyticsUsageUsersItem](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $actor; $cacheCreation; $cacheReadInputTokens; /\* 16 more \*/ }

[AnalyticsUserActor](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) actor

The user this row's usage or cost is attributed to. Always a `user_actor`.

[BetaCacheCreation](https://platform.claude.com/docs/en/api/php/beta/messages?version=2023-06-01) cacheCreation

The number of input tokens for cache creation.

int cacheReadInputTokens

The number of input tokens read from the cache.

?[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeTagCategory

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

?string claudeTagUserID

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.

?[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) contextWindow

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

?\Datetime endingAt

End of the row's UTC time bucket (exclusive), as an RFC 3339 timestamp; equal to `starting_at` plus one `bucket_width`. Null unless `bucket_width` is set.

?InferenceGeo inferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

?string model

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

int outputTokens

The number of output tokens generated.

?string product

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

?string rbacGroupID

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

?int requests

Number of API requests in this row's scope. For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

[AnalyticsServerToolUse](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) serverToolUse

Server-side tool usage metrics.

?string slackChannelID

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).

?Speed speed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

?\Datetime startingAt

Start of the row's UTC time bucket (inclusive), as an RFC 3339 timestamp. Null unless `bucket_width` is set; without `bucket_width`, each row aggregates the full requested range.

int totalTokens

Total token count across all token types. This is the value the default `order_by` (`total_tokens`) sorts on.

int uncachedInputTokens

The number of uncached input tokens processed.



class [AnalyticsUser](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $type = 'user'; $id; $emailAddress; }

"user" type

Object type. Always `user`.

string id

Tagged user identifier (e.g. `user_...`)

string emailAddress

Email address of the user



class [AnalyticsUserActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $chatMetrics; $claudeCodeMetrics; $coworkMetrics; /\* 10 more \*/ }

[AnalyticsChatMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) chatMetrics

Claude.ai activity metrics for a single user on a given day.

[AnalyticsClaudeCodeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) claudeCodeMetrics

Claude Code activity metrics for a single user on a given day.

[AnalyticsCoworkMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) coworkMetrics

Cowork activity metrics for a single user on a given day.

[AnalyticsDesignMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) designMetrics

Claude Design activity metrics for a single user on a given day.

[AnalyticsOfficeMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) officeMetrics

Office Agent activity metrics for a single user on a given day, broken out by Office product.

[AnalyticsScienceMetrics](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) scienceMetrics

Claude Science activity metrics for a single user on a given day.

int webSearchCount

Number of web searches performed

?ChatCoworkUnifiedMetrics chatCoworkUnifiedMetrics

Activity recorded while the member had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into `chat` (chat activity) and `sessions` (Cowork activity). Omitted from the response on deployments that do not offer Chat and Cowork unified.

?int distinctUserCount

Number of distinct active users represented by this row. Only set for grouped rollups (`group_by[]`); null for per-user rows. In date-range mode, recomputed as an exact distinct count of the group's active members over the requested window, never a sum of per-day values.

?\Datetime lastActivityDate

Most recent UTC day (YYYY-MM-DD) on which the user had any counted activity, within the requested window: equal to the requested `date` in single-day mode, and to the latest active day from `starting_date` (inclusive) to `ending_date` (exclusive) in date-range rollup mode — never a day earlier than the window start. On filtered requests (`filter[]`) only days matching the filter count: with `filter[]=rbac_group_id:{id}` it is the last day the user was active while a member of that group, consistent with the row's other metrics. On grouped (`group_by[]`) rows it is the latest day any member of the group was active (the requested `date` in single-day mode). Omitted from the response while last-activity reporting is not enabled for this organization.

?string rbacGroupID

Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

?string rbacGroupName

Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

?[AnalyticsUser](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) user

The user this row describes. Null on rows aggregated across users.



class [AnalyticsUserActor](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01) { $type = 'user\_actor'; $deleted; $emailAddress; /\* 2 more \*/ }

"user\_actor" type

Actor type. Always `"user_actor"`.

bool deleted

True when the account has been deleted, or when the user is no longer a member of the organization or its associated organizations (for example, their membership was removed or they were deprovisioned via your identity provider). `email_address` stays populated for removed users and is null when the account has been deleted. `name` follows the rules described on that field. The `user_id` is still populated for reconciliation.

?string emailAddress

The user's email address, including for users who are no longer members of the organization or its associated organizations. Null when the account has been deleted (check `deleted`) and for system-minted service accounts, which have no person's mailbox behind them (check `name`).

?string name

The user's full name. Null when the user has not set a name. Returns `"Deleted User"` when the account itself has been deleted, or when the user is no longer a member of the organization or its associated organizations and the organization has chosen to hide the names of removed users. Otherwise, the name stays populated for removed users. Rows for system-minted service accounts render the service name (for example, `"Claude Security"` for usage by Anthropic's security-patching service) or null.

string userID

Tagged user ID.

#### Analytics[Summaries](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/summaries?version=2023-06-01)

##### [Get Activity Summaries](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/summaries/list?version=2023-06-01)

$client->beta->organization->analytics->summaries->list(\Datetime startingDate, ?\Datetime endingDate, ?list<string> filter, ?int limit, ?string page): PageCursor<[AnalyticsSingleDayActivitySummary](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/summaries

Get organization-wide activity summaries for a date range.

#### Analytics[Users](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/users?version=2023-06-01)

##### [List User Activity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/users/list?version=2023-06-01)

$client->beta->organization->analytics->users->list(?\Datetime date, ?\Datetime endingDate, ?list<string> filter, ?list<GroupBy> groupBy, ?int limit, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/users/list?version=2023-06-01) order, ?string orderBy, ?string page, ?\Datetime startingDate): PageCursor<[AnalyticsUserActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/users

Get per-user activity for a given day, with cursor-based pagination.

#### AnalyticsAppsChat[Projects](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/apps/chat/projects?version=2023-06-01)

##### [Get Chat Project Usage](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/apps/chat/projects/list?version=2023-06-01)

$client->beta->organization->analytics->apps->chat->projects->list(?\Datetime date, ?\Datetime endingDate, ?list<string> filter, ?list<GroupBy> groupBy, ?int limit, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/apps/chat/projects/list?version=2023-06-01) order, ?string orderBy, ?string page, ?\Datetime startingDate): PageCursor<[AnalyticsProjectActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/apps/chat/projects

Get per-project activity for a given day, with cursor-based pagination.

#### Analytics[Connectors](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/connectors?version=2023-06-01)

##### [Get Connector Usage](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/connectors/list?version=2023-06-01)

$client->beta->organization->analytics->connectors->list(?\Datetime date, ?\Datetime endingDate, ?list<string> filter, ?list<GroupBy> groupBy, ?int limit, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/connectors/list?version=2023-06-01) order, ?string orderBy, ?string page, ?\Datetime startingDate): PageCursor<[AnalyticsConnectorActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/connectors

Get per-connector usage for a given day, with cursor-based pagination.

#### Analytics[Plugins](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/plugins?version=2023-06-01)

##### [Get Plugin Usage](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/plugins/list?version=2023-06-01)

$client->beta->organization->analytics->plugins->list(?\Datetime date, ?\Datetime endingDate, ?list<string> filter, ?list<GroupBy> groupBy, ?int limit, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/plugins/list?version=2023-06-01) order, ?string orderBy, ?string page, ?\Datetime startingDate): PageCursor<[AnalyticsPluginActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/plugins

Get per-plugin install + invocation usage for a given day, with pagination.

#### Analytics[Skills](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/skills?version=2023-06-01)

##### [Get Skill Usage](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/skills/list?version=2023-06-01)

$client->beta->organization->analytics->skills->list(?\Datetime date, ?\Datetime endingDate, ?list<string> filter, ?list<GroupBy> groupBy, ?int limit, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/skills/list?version=2023-06-01) order, ?string orderBy, ?string page, ?\Datetime startingDate): PageCursor<[AnalyticsSkillActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/skills

Get per-skill usage for a given day, with cursor-based pagination.

#### Analytics[Artifacts](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/artifacts?version=2023-06-01)

##### [Get Artifact Activity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/artifacts/list?version=2023-06-01)

$client->beta->organization->analytics->artifacts->list(\Datetime date, ?list<string> filter, ?list<GroupBy> groupBy, ?int limit, ?string page): PageCursor<[AnalyticsArtifactActivity](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/artifacts

Get artifact-creation activity for a given day, broken out by MIME type.

#### Analytics[Usage Report](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/usage_report?version=2023-06-01)

##### [Get Token Usage Over Time](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/usage_report/list?version=2023-06-01)

$client->beta->organization->analytics->usageReport->list(\Datetime startingAt, ?[BucketWidth](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/usage_report/list?version=2023-06-01) bucketWidth, ?list<[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> claudeTagCategories, ?list<string> claudeTagUserIDs, ?list<[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> contextWindows, ?\Datetime endingAt, ?list<GroupBy> groupBy, ?list<[AnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> inferenceGeos, ?int limit, ?list<string> models, ?string page, ?list<[AnalyticsProductFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> products, ?list<string> rbacGroupIDs, ?list<string> slackChannelIDs, ?list<Speed> speeds, ?list<string> userIDs): ReportPageCursor<[AnalyticsUsageReportTimeBucket](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/usage\_report

Get token usage over time across a date range.

#### Analytics[User Usage Report](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_usage_report?version=2023-06-01)

##### [Get Per-User Token Usage](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_usage_report/list?version=2023-06-01)

$client->beta->organization->analytics->userUsageReport->list(\Datetime startingAt, ?[BucketWidth](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_usage_report/list?version=2023-06-01) bucketWidth, ?list<[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> claudeTagCategories, ?list<string> claudeTagUserIDs, ?list<[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> contextWindows, ?\Datetime endingAt, ?bool excludeDeletedUsers, ?list<GroupBy> groupBy, ?list<[AnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> inferenceGeos, ?int limit, ?list<string> models, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_usage_report/list?version=2023-06-01) order, ?[OrderBy](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_usage_report/list?version=2023-06-01) orderBy, ?string page, ?list<[AnalyticsProductFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> products, ?list<string> rbacGroupIDs, ?list<string> slackChannelIDs, ?list<Speed> speeds, ?list<string> userIDs): ReportPageCursor<[AnalyticsUsageUsersItem](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/user\_usage\_report

Get per-user token usage across a date range.

#### Analytics[Cost Report](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/cost_report?version=2023-06-01)

##### [Get Cost Over Time](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/cost_report/list?version=2023-06-01)

$client->beta->organization->analytics->costReport->list(\Datetime startingAt, ?[BucketWidth](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/cost_report/list?version=2023-06-01) bucketWidth, ?list<[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> claudeTagCategories, ?list<string> claudeTagUserIDs, ?list<[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> contextWindows, ?\Datetime endingAt, ?list<GroupBy> groupBy, ?list<[AnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> inferenceGeos, ?int limit, ?list<string> models, ?string page, ?list<[AnalyticsProductFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> products, ?list<string> rbacGroupIDs, ?list<string> slackChannelIDs, ?list<Speed> speeds, ?list<string> userIDs): ReportPageCursor<[AnalyticsCostReportTimeBucket](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/cost\_report

Get cost in USD over time across a date range.

#### Analytics[User Cost Report](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_cost_report?version=2023-06-01)

##### [Get Per-User Cost](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_cost_report/list?version=2023-06-01)

$client->beta->organization->analytics->userCostReport->list(\Datetime startingAt, ?[BucketWidth](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_cost_report/list?version=2023-06-01) bucketWidth, ?list<[AnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> claudeTagCategories, ?list<string> claudeTagUserIDs, ?list<[AnalyticsContextWindow](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> contextWindows, ?\Datetime endingAt, ?bool excludeDeletedUsers, ?list<GroupBy> groupBy, ?list<[AnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> inferenceGeos, ?int limit, ?list<string> models, ?[Order](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_cost_report/list?version=2023-06-01) order, ?[OrderBy](https://platform.claude.com/docs/en/api/php/beta/organization/analytics/user_cost_report/list?version=2023-06-01) orderBy, ?string page, ?list<[AnalyticsProductFilter](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)> products, ?list<string> rbacGroupIDs, ?list<string> slackChannelIDs, ?list<Speed> speeds, ?list<string> userIDs): ReportPageCursor<[AnalyticsCostUsersItem](https://platform.claude.com/docs/en/api/php/beta/organization/analytics?version=2023-06-01)>

GET/v1/organizations/analytics/user\_cost\_report

Get per-user cost in USD across a date range.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fbeta%2Forganization%2Fanalytics+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
