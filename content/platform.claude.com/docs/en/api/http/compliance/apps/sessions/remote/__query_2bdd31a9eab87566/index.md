

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Remote

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote).

##### Endpoints

##### [List remote sessions](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote

List remote sessions (Cowork sessions that run in Anthropic-managed
cloud environments) across the organizations the key may read.

##### Models



RemoteListResponse object{ id, agent\_id, claude\_project\_id, 11 more }

Metadata for one remote session, as returned in the list response
and in the messages response's `session` field.

Carries session attributes only, not transcript content. Use the
messages endpoint to retrieve a session's transcript.

id: string

Remote session identifier

agent\_id: string or null

Identifier of the automated agent that owns the session. Null for user-owned sessions. At most one of `user` and `agent_id` is set.

claude\_project\_id: string or null

ID of the project the session is bound to, as the projects endpoints return it. Null when the session has no project binding.



created\_at: string

When the session was created (RFC 3339, UTC)

formatdate-time

organization\_uuid: string

UUID of the organization the session belongs to

product\_surface: string or null

The Claude product the session was created from. Currently `cowork_remote`, for Cowork sessions started on claude.ai web or mobile, `claude_tag`, for Claude Tag sessions started in Slack, `claude_in_slack_legacy`, for sessions of the earlier Claude in Slack app, and `claude_projects`, for the sessions of a project whose `is_coordinated` is true. More values will appear as other surfaces launch, so treat any unrecognized value as an unclassified surface rather than an error. Null for sessions created before this field was recorded, for surfaces that do not stamp it, and for unrecognized tag values.

scheduled\_task\_id: string or null

ID of the scheduled task whose run started the session, prefixed `trig_`. The task may no longer exist. Null when no task is recorded, even if a task started or ran in the session.



scheduled\_task\_trigger: "api" or "github\_event" or "on\_demand" or "scheduled" or null

What started the scheduled task's run that created the session: its schedule (`scheduled`), a GitHub event (`github_event`), a call to the task's endpoint (`api`) or a request to run it now (`on_demand`). More values may be added. Set only on sessions returned as the user's chat. Null when not known, and always on the list endpoint.

One of the following:

"api"

"github\_event"

"on\_demand"

"scheduled"



slack: object{ channel\_id, thread\_id, workspace\_id } or null

A Claude Tag session's Slack conversation: the thread, channel or direct message that the session serves now, or null while that is a thread with no first message yet; otherwise the most recent thread that it served; otherwise the whole channel that it was created for. A whole direct message is not named once its session stops serving it. Null for a session whose `product_surface` is not `claude_tag`, for every session while the list is not narrowed to the products that it serves, and where no conversation is recorded, so null does not show that the session served none. It can change, or become null, while the session exists, and that alone does not move `updated_at`. Always null on the messages endpoint.

channel\_id: string

Slack's identifier of the channel, e.g. `C0456EFGH`, or of the direct message, e.g. `D0789JKLM`.

thread\_id: string or null

Slack's identifier of the thread: the `ts` of its first message, e.g. `1700000000.000100`, which Slack and the Activity Feed name `thread_ts`. It is unique only within `channel_id`. Null when the conversation is a whole channel or direct message.

workspace\_id: string or null

Slack's identifier of the workspace, e.g. `T0123ABCD`, or of the Slack Enterprise Grid, e.g. `E0123ABCD`, where the conversation is recorded under the Grid and not one of its workspaces. Some older workspace identifiers also begin with `E`. Null when neither is recorded.



started\_by\_user: object{ id, email\_address } or null

The user who initiated an agent-owned session (for example, by mentioning Claude in Slack or via a scheduled trigger). Null for user-owned sessions — where the session's `user` started it — and for agent sessions with no human initiator. For initiators no longer a member of an organization the key may read, the object is populated with `email_address` null.

id: string

User identifier

email\_address: string or null

User's email address. Null when the user is no longer a member of an organization the key may read — `id` remains set so attribution is preserved. The messages endpoint does not resolve email addresses; this field is always null there.

status: string

Session lifecycle state. One of `active`, `paused`, `archived`, or `failed` — the lifecycle states the owning product surface exposes — plus `pending`, a brief transient state that resolves before any transcript content exists. The list endpoint includes `pending`; the messages endpoint returns 404 for it. Deleted sessions are not returned on either endpoint. Treat unrecognized values as an unknown state rather than an error.

tags: map[string]

The tags set on the session itself, as each tag key's text mapped to its value's text. Empty when the session has no tags, while it is in a project, or when its tags aren't served. It can also be empty for a session stored under a customer-managed key, or if the organization's data is kept for a limited time, so empty doesn't always mean that the session has no tags.



updated\_at: string

When the session was last modified (RFC 3339, UTC)

formatdate-time



user: object{ id, email\_address } or null

The user who owns the session. Null for sessions owned by an automated agent rather than a user. At most one of `user` and `agent_id` is set. For users no longer a member of an organization the key may read, the object is populated with `email_address` null.

id: string

User identifier

email\_address: string or null

User's email address. Null when the user is no longer a member of an organization the key may read — `id` remains set so attribution is preserved. The messages endpoint does not resolve email addresses; this field is always null there.

#### Remote[Messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages?version=2023-06-01)

##### [Retrieve remote session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote/{claude\_remote\_session\_id}/messages

Retrieve one remote session's transcript: user prompts, assistant
responses, and tool calls and results. Thinking blocks and images are
not included. Some notes for the assistant that Claude's apps add to a user's
message, without showing them to the user, are withheld: such a `text` block
is returned empty with `added_as_context: true`. Other added text is returned
in full.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fsessions%2Fremote+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
