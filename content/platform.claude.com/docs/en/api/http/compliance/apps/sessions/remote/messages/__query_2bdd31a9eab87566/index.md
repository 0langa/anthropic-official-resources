

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Messages

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages).

##### Endpoints

##### [Retrieve remote session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/remote/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/remote/{claude\_remote\_session\_id}/messages

Retrieve one remote session's transcript: user prompts, assistant
responses, and tool calls and results. Thinking blocks and images are
not included. Some notes for the assistant that Claude's apps add to a user's
message, without showing them to the user, are withheld: such a `text` block
is returned empty with `added_as_context: true`. Other added text is returned
in full.

##### Models



MessageListResponse object{ id, content, content\_unavailable, 4 more }

A single entry in a remote session transcript.

`content` is a discriminated union of `text`, `tool_use`, `tool_result`
and `control` blocks.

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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fsessions%2Fremote%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
