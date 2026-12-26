

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Retrieve remote session messages

GET/v1/compliance/apps/sessions/remote/{claude\_remote\_session\_id}/messages

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages/list).

Retrieve one remote session's transcript: user prompts, assistant
responses, and tool calls and results. Thinking blocks and images are
not included. Some notes for the assistant that Claude's apps add to a user's
message, without showing them to the user, are withheld: such a `text` block
is returned empty with `added_as_context: true`. Other added text is returned
in full.

For some products, a session is returned as the messages of the user's chat
instead. Message text that the product did not show the user is left out. See
`truncated` and `content_unavailable`. An entry can also stand for input
outside the chat, such as a task or a reaction. Of a voice call, only what was
saved to the chat is returned. Such a session can gain messages without its
`updated_at` changing, so read it again periodically.

Such a session can also hold the assistant's tool calls, whether or not the
user saw them. A call is an `assistant` entry with `tool_use` blocks, and has
the arguments that the assistant asked for, before any change by the user. Its
result is a `user` entry with `tool_result` blocks and `sent_by_user_id` null,
and can include sensitive data and other people's messages. A block whose
arguments or result are withheld has `truncated` true, and an `assistant`
entry with `content_unavailable` true can stand for withheld calls. Entries
with `role` `control` hold permission requests and answers. Calls and
approvals can be incomplete, and neither an `allow` nor a result proves that a
call ran.

Messages are returned oldest first by default; pass `order=desc` to
reverse. Pagination uses the same `page`/`next_page` scheme as the
list endpoint, with at most `limit` messages per page (default 100,
maximum 1000); keep paginating until `next_page` is null.
`tool_use_input_max_bytes` and `tool_result_max_bytes` cap how many
bytes of each tool-use input and each tool-result text item are
returned; a block shortened by either cap carries `truncated: true`.

The response embeds the session's metadata under `session` alongside
the paginated `data` array. On this endpoint `session.user.email_address`
and `session.started_by_user` are always null; read them from the list
endpoint instead.

Returns 404 while the session is still `pending`, for deleted sessions,
and for sessions outside the organizations the key may read. A
malformed session identifier returns 400.

Returns 403 with the `error_code` `organization_compliance_restricted` in
`error.details` when the session's organization, or the key's own
organization, has compliance settings that do not allow its remote
sessions to be read through the Compliance API. A retry does not help
until those settings change.

##### Path parameters

claude\_remote\_session\_id: string

The remote session identifier (`cse_...`) to retrieve

##### Query parameters



limit: optional number

Maximum results (default: 100, max: 1000)

default100

minimum1

maximum1000



order: optional "asc" or "desc"

Sort direction. `asc` (oldest-first) or `desc`.

defaultasc

One of the following:

"asc"

"desc"

page: optional string

Opaque pagination token from a previous response's `next_page` field. Pass this to retrieve the next page of results. Clients should treat this value as an opaque string and not attempt to parse or interpret its contents, as the format may change without notice.



tool\_result\_max\_bytes: optional number

Truncate each text item inside a tool result to at most this many bytes (cut on a code-point boundary). Pass `-1` to request the server maximum. `0` is not a valid value.

default10000

minimum-1

maximum2147483647



tool\_use\_input\_max\_bytes: optional number

Truncate each tool-use input to at most this many bytes (cut on a code-point boundary so the result is valid UTF-8). Pass `-1` to request the server maximum. `0` is not a valid value.

default10000

minimum-1

maximum2147483647

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



data: array of object{ id, content, content\_unavailable, 4 more }

Transcript turns for this page, ordered by transcript position. `created_at` is a commit timestamp and may tie or invert under concurrent writes; do not re-sort by it.

id: string

Unique identifier for the message, e.g. `csev_abc123`



content: array of Text or ToolUse or ToolResult or Control

Content blocks within the message

One of the following:



Text object{ type: "text", added\_as\_context, text, truncated }

Text content block.



type: "text"

defaulttext



added\_as\_context: boolean

True when the server recognized this text block, by its exact wording, as a note that a Claude app adds to a user's message for the assistant, and withheld it: `text` is then empty. The match is on the text alone, so it does not prove that an app wrote the block. False does not mean that the user typed the text: other added text, including some of the apps' notes, is exported in full. Always false on assistant messages.

defaultfalse

text: string

Text content from the user or the assistant. Empty when the text is withheld: see `added_as_context`.



truncated: boolean

True when `text` exceeded the server-defined maximum (approximately 1 MiB) and was shortened, or is Claude Code's placeholder for content too large to store. On a session that is returned as the messages of the user's chat, also true when part of the message is left out: for example its files, the words before an edit, or wording that an app added for the assistant. In such a `user` message, a paragraph that is exactly `[…]` can stand for words left out. Not every omission has one, and a user can type one, so read this field, not the mark. False does not show that the text is all that the assistant received.

defaultfalse



ToolUse object{ type: "tool\_use", id, input, 2 more }

Tool invocation requested by the assistant.



type: "tool\_use"

defaulttool\_use

id: string or null

Tool-use ID, e.g. 'toolu\_01AbC...'

input: string

Arguments passed to the tool, as a JSON-encoded string. May be shortened — see the `truncated` field

name: string

Name of the tool invoked



truncated: boolean

True when `input` was shortened. Pass `tool_use_input_max_bytes=-1` to request full content, subject to the server-side maximum. Also true when the arguments are withheld, whatever limit the request sets.

defaultfalse



ToolResult object{ type: "tool\_result", content, is\_error, 3 more }

Result returned by a tool invocation.



type: "tool\_result"

defaulttool\_result



content: array of object{ type: "text", text }

Text content returned by the tool. Non-text item types are omitted.



type: "text"

defaulttext

text: string

Text returned by the tool

is\_error: boolean

True when the tool reported an error

name: string

Name of the tool that produced this result

tool\_use\_id: string or null

ID of the tool\_use block this result responds to



truncated: boolean

True when one or more text items in `content` were shortened, or `content` is Claude Code's placeholder for content too large to store. Pass `tool_result_max_bytes=-1` to request the full content of shortened items, subject to the server-side maximum. Also true when the result is withheld, whatever limit the request sets.

defaultfalse



Control object{ type: "control", approval\_basis, caller\_permission\_mode, 13 more }

A control event in a remote session, such as a permission request for a tool
call, an answer to one, or a request about a tool call on the user's own computer.
Carries identifiers and decisions only, not the tool's input or output. More
values may be added to `subtype`, `decided_by`, `scope`, `reason`,
`approval_basis`, `caller_permission_mode` and `code`.



type: "control"

defaultcontrol

approval\_basis: string or null

For `remote_tool_call`: how the request was allowed. `attested` (the server matched the call to an approval from the user's Claude app), `carried` (it was sent as allowed on another basis, which does not show whether a person approved the call) or `ask` (it was not sent as allowed, which includes a request to decline a call or to say what became of it). Null when the server sent the request as the session wrote it; `decision` and `caller_permission_mode` are then null too.

caller\_permission\_mode: string or null

For `remote_tool_call`: the permission mode that the server sent with the request, e.g. `default`, `plan` or `acceptEdits`. It can differ from the session's own. A session that bypasses permissions shows `auto` or a stricter mode.

code: string or null

For `remote_tool_result`: why the server refused the request. `no_approval` (it found no approval that matches), `policy_refused` (a policy, setting or limit does not allow it), `trusted_device_required` (it did not confirm that the session is on a trusted device), `unbound` (it did not confirm that the session has a linked computer), `tool_host_no_live_grant`, `bind_surface` or `not_served` (it could not send the request by this route, and the session can have another), `serving_disabled` (it was not sending requests at the time, or the request was canceled), or `invalid_request` or `unsupported_protocol` (it could not read the request).



decided\_by: "none" or "service" or "user" or null

For `permission_response`: who answered. `user` (sent from the session owner's signed-in Claude app, which does not show that a person was present), `service` (Anthropic decided) or `none` (nobody answered). Null when not known.

One of the following:

"none"

"service"

"user"



decision: "allow" or "deny" or null

For `permission_response`: `allow` or `deny`, or null when the server cannot tell what the answer decided. For `remote_tool_call`: `allow` when the request was sent as allowed, `deny` when the session reported that the call was declined, and otherwise null. Null on other events.

One of the following:

"allow"

"deny"

host: string or null

For `remote_tool_call` and `remote_tool_result`: the name of the computer that the call was for, as the session reported it, or `unknown` on a `remote_tool_result` whose request named none.

input\_sha256: string or null

For `remote_tool_call`: a SHA-256 hash of the arguments sent with the request, in hexadecimal. Equal arguments have equal hashes. A request to say what became of a call may not have that call's arguments.



reason: "error" or "expired" or "no\_user\_present" or 3 more or null

For `permission_response`: why the call was denied. `expired` (nobody answered in time), `no_user_present` (nobody was there to ask), `error` (the request could not be shown or answered), `policy` (a rule or setting refused the call), `stopped` (the turn was stopped) or `other`. Null on an allow, and when not known.

One of the following:

"error"

"expired"

"no\_user\_present"

"other"

"policy"

"stopped"

replay: boolean or null

True on a copy of an earlier event. Null otherwise, or when not known.

request\_id: string or null

Identifier shared by a request and its answers. Null when not known or withheld.



scope: "always" or "once" or "other" or 2 more or null

For `permission_response`: how far an allow reaches. `once` (this call), `session` (later calls of the tool in this session), `site` (later calls for one website), `always` (the user's other sessions too) or `other` (more than this call, in another way). Null on a deny, and when not known.

One of the following:

"always"

"once"

"other"

"session"

"site"

subtype: string

`permission_request` (a request for permission to call a tool), `permission_response` (an answer to one), `remote_tool_call` (the server sent the user's computer a request to make a tool call, to decline it, or to say what became of it) or `remote_tool_result` (the server refused such a request). A call can have several of the last two, and none shows whether the computer ran it. A block with another value can have further fields. Keep it rather than treating it as an error.

tool\_name: string or null

Name of the tool the event concerns. On a `remote_tool_call`, it is the name on the computer, which can differ from the `tool_use` block's `name`. Null when not known or withheld.

tool\_use\_id: string or null

ID of the `tool_use` block this event concerns, e.g. 'toolu\_01AbC...'. That block may not be returned. Null when not known or withheld.



truncated: boolean

Always false. Every content block has this field.

defaultfalse



content\_unavailable: boolean

True when the stored content could not be returned — it could not be decrypted, or it exceeded the server's per-event size bound. `content` is empty in that case; this distinguishes 'no content' from 'content withheld'. Also true on an entry that is not a message and stands in for stored records this endpoint does not return, and, on a session that is returned as the messages of the user's chat, on a message whose text is withheld and on an entry that stands for withheld tool calls.

defaultfalse



created\_at: string

When the message was recorded (RFC 3339, UTC)

formatdate-time



delivery: PollEvent or SessionNotice or QueuedNotification or Unknown or null

Set on a message the session received outside its own turns, except as noted below; null on every other entry. This is the attribution for a delivered message: key on these fields, not on the message's first text line, which is written for people reading the transcript. An entry that holds several events has one text block per event; `delivery` describes the first event that names a sender. A delivered message whose content is withheld for size keeps its `delivery`. If its content could not be read, a `poll_event` has `delivery` null; other types carry only `type`, with every other field null, or, if stored before 2026-08-17 UTC, may have `delivery` null. Every value was recorded by the server when it delivered the message, never taken from the message text. More types may be added; treat a `type` you do not recognize as `unknown`.

One of the following:



PollEvent object{ type: "poll\_event", authority, event\_kind, 2 more }

An event delivered to the session, with or without a Poll tool call: another
person's Slack message, another bot's post, a wake-up, or an event from a
source the session subscribed to.



type: "poll\_event"

defaultpoll\_event



authority: "human\_other" or "human\_principal" or "peer\_agent" or "world\_event" or null

How the session treats the event, as the server classed it. It does not say who sent the event: a Claude session's Slack post is `world_event`. The values are `human_principal` (a person the server trusts to direct the session on its user's behalf), `human_other` (a person not treated as directing the session for this event), `peer_agent` (treated as another agent) and `world_event` (treated as something the session observed rather than was sent). Null when the server recorded none, or a class this version of the API does not list.

One of the following:

"human\_other"

"human\_principal"

"peer\_agent"

"world\_event"

event\_kind: string or null

What kind of event was delivered, for example `slack_message`.



sender: SlackUser or SlackBot or SubscribedSource or 2 more or null

Who sent the event. Null when the server recorded no single sender: for example a wake-up, reactions from several people, or some bot posts.

One of the following:



SlackUser object{ type: "slack\_user", user\_id }

A Slack user account: usually a person, though an app's bot user has one too.
On an edit or deletion, it is the message's author.



type: "slack\_user"

defaultslack\_user

user\_id: string

The account's Slack user ID.



SlackBot object{ type: "slack\_bot", bot\_id }

A bot on Slack.



type: "slack\_bot"

defaultslack\_bot

bot\_id: string

Its Slack ID.



SubscribedSource object{ type: "subscribed\_source", name }

A source the session subscribed to.



type: "subscribed\_source"

defaultsubscribed\_source

name: string

The source's name.



Server object{ type: "server" }

The server itself sent the event.



type: "server"

defaultserver



Unknown object{ type: "unknown" }

A sender this version of the API does not describe yet.



type: "unknown"

defaultunknown

sent\_at: string or null

When the event was sent (RFC 3339, as the server recorded it): when the Slack message was posted, or when an event from a subscribed source was delivered. Null when the server recorded no time.



SessionNotice object{ type: "session\_notice", notice\_class, sender\_session\_id }

A notice from another remote session or from the server.



type: "session\_notice"

defaultsession\_notice

notice\_class: string or null

What kind of notice it is, for example `session_message`.

sender\_session\_id: string or null

The sending remote session's identifier, prefixed `cse_`. Null when the server recorded no sender or the recorded sender is not a session identifier.



QueuedNotification object{ type: "queued\_notification", origin, queued\_at }

A notification placed in the session's notification queue, such as a
pull-request comment, whether or not the session has read it.



type: "queued\_notification"

defaultqueued\_notification

origin: string or null

Where the notification came from, for example `github_webhook`.

queued\_at: string or null

When the notification was queued (RFC 3339, as the server recorded it). Null when the server recorded no time.



Unknown object{ type: "unknown" }

A message delivered in a way this version of the API does not describe yet.



type: "unknown"

defaultunknown



role: "assistant" or "control" or "user"

Entry role: `user`, `assistant`, or `control` for a control event, such as a permission request, an answer to one, or a request about a tool call on the user's own computer. A `control` entry can hold other blocks too.

One of the following:

"assistant"

"control"

"user"

sent\_by\_user\_id: string or null

Identifier of the human account that sent this turn on an agent-owned session. Often null on user-owned sessions, and null there does not mean that the session's `user` sent the turn. Can also be null on an agent-owned session, where several people may take part, when the turn cannot be attributed to one human account (for example, no sender was recorded). On an entry for a permission request or answer, set only where `decided_by` is `user`.

next\_page: string or null

Opaque page token; pass as `page` to retrieve the next page. Null when no rows exist after this page. Treat this value as opaque; do not parse or store it long-term, as the format may change without notice.



session: object{ id, agent\_id, claude\_project\_id, 11 more }

Session metadata. `started_by_user`, `user.email_address`, `claude_project_id`, and `slack` are always null on this endpoint.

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

Retrieve remote session messages

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/sessions/remote/$CLAUDE_REMOTE_SESSION_ID/messages \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "id",
      "content": [
        {
          "added_as_context": true,
          "text": "text",
          "truncated": true,
          "type": "text"
        }
      ],
      "content_unavailable": true,
      "created_at": "2019-12-27T18:11:19.117Z",
      "delivery": {
        "authority": "human_other",
        "event_kind": "event_kind",
        "sender": {
          "type": "slack_user",
          "user_id": "user_id"
        },
        "sent_at": "sent_at",
        "type": "poll_event"
      },
      "role": "assistant",
      "sent_by_user_id": "sent_by_user_id"
    }
  ],
  "next_page": "next_page",
  "session": {
    "id": "id",
    "agent_id": "agent_id",
    "claude_project_id": "claude_project_id",
    "created_at": "2019-12-27T18:11:19.117Z",
    "organization_uuid": "organization_uuid",
    "product_surface": "product_surface",
    "scheduled_task_id": "scheduled_task_id",
    "scheduled_task_trigger": "api",
    "slack": {
      "channel_id": "channel_id",
      "thread_id": "thread_id",
      "workspace_id": "workspace_id"
    },
    "started_by_user": {
      "id": "id",
      "email_address": "email_address"
    },
    "status": "status",
    "tags": {
      "foo": "string"
    },
    "updated_at": "2019-12-27T18:11:19.117Z",
    "user": {
      "id": "id",
      "email_address": "email_address"
    }
  }
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "id",
      "content": [
        {
          "added_as_context": true,
          "text": "text",
          "truncated": true,
          "type": "text"
        }
      ],
      "content_unavailable": true,
      "created_at": "2019-12-27T18:11:19.117Z",
      "delivery": {
        "authority": "human_other",
        "event_kind": "event_kind",
        "sender": {
          "type": "slack_user",
          "user_id": "user_id"
        },
        "sent_at": "sent_at",
        "type": "poll_event"
      },
      "role": "assistant",
      "sent_by_user_id": "sent_by_user_id"
    }
  ],
  "next_page": "next_page",
  "session": {
    "id": "id",
    "agent_id": "agent_id",
    "claude_project_id": "claude_project_id",
    "created_at": "2019-12-27T18:11:19.117Z",
    "organization_uuid": "organization_uuid",
    "product_surface": "product_surface",
    "scheduled_task_id": "scheduled_task_id",
    "scheduled_task_trigger": "api",
    "slack": {
      "channel_id": "channel_id",
      "thread_id": "thread_id",
      "workspace_id": "workspace_id"
    },
    "started_by_user": {
      "id": "id",
      "email_address": "email_address"
    },
    "status": "status",
    "tags": {
      "foo": "string"
    },
    "updated_at": "2019-12-27T18:11:19.117Z",
    "user": {
      "id": "id",
      "email_address": "email_address"
    }
  }
}
```

Retrieve remote session messages/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fsessions%2Fremote%2Fmessages%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
