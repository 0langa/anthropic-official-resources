

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Messages

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/messages).

##### Endpoints

##### [Retrieve local session messages](https://platform.claude.com/docs/en/api/http/compliance/apps/sessions/local/messages/list?version=2023-06-01)

GET/v1/compliance/apps/sessions/local/{local\_session\_id}/messages

Read one local session's transcript, oldest-first by default.

##### Models



MessageListResponse object{ type: "compliance\_local\_session\_message", id, content, 4 more }

A single user or assistant turn in a local session transcript.



type: "compliance\_local\_session\_message"

defaultcompliance\_local\_session\_message

id: string

Message identifier, prefixed `clsm_`. Stable for as long as the message's turn is retained: identifiers of retained turns do not change as older turns age out of the organization's retention period. The `retention_elapsed` placeholder's identifier is distinct from every retained turn's and changes only when further turns age out.



content: array of Text or ToolUse or ToolResult

Content blocks within the message, discriminated on `type` (`text` / `tool_use` / `tool_result`: the same discriminator values as the claude.ai chat-messages endpoint; the tool variants omit `integration_name` and `mcp_server_url`, and `text` carries `truncated`). Extended-thinking content is never included. The request's `system` field is never included; a presence-only marker message is emitted when it was set. The request's `tools[]` definitions are never included as transcript messages. Project-level instructions (such as CLAUDE.md files) appear in the message stream as a user-role context block and are included. Empty when `provenance.type` is `content_unavailable`.

One of the following:



Text object{ type: "text", text, truncated }

Text content block.



type: "text"

defaulttext

text: string

Text content from the user or the assistant



truncated: boolean

True when `text` was shortened by the server's fixed per-string bound (approximately 1 MiB), or when ancillary content the block carried (such as citations) was omitted, or when this block stands in for a non-text block whose content is not shown, or when it is an explanatory marker the server inserted (its text enclosed in square brackets, e.g. prefacing client-asserted history). There is no request parameter that raises the per-string bound.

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

Arguments passed to the tool, as a JSON-encoded string. May be shortened (see the `truncated` field); a truncated value is cut mid-document and is not valid JSON.

name: string

Name of the tool invoked



truncated: boolean

True when `input` was shortened. Pass `tool_use_input_max_bytes=-1` to request the server maximum.

defaultfalse



ToolResult object{ type: "tool\_result", content, is\_error, 3 more }

Result returned by a tool invocation.



type: "tool\_result"

defaulttool\_result



content: array of object{ type: "text", text }

Text content returned by the tool. Non-text item types are omitted and signalled via `truncated` with an in-band item-count marker.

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

True when one or more text items in `content` were shortened or non-text items were omitted. Pass `tool_result_max_bytes=-1` to request the server maximum.

defaultfalse



created\_at: string

When the message was recorded (RFC 3339, UTC)

formatdate-time

model: string or null

The model that served this assistant turn, as reported in the `model` field of the underlying Messages API response. Null on user messages and on any assistant message whose `provenance` is set: client-asserted history and synthetic markers were not produced by a model during this session, and for unavailable content the serving model is not known.



provenance: ContentUnavailable or ClientAsserted or SyntheticMarker or null

Where this turn's content came from, discriminated on `type`. Null (the common case) means verified content: on an assistant message, content Claude produced during this session; on a user message, content the client sent in a user turn, not necessarily written by a person. `content_unavailable`: the turn's content cannot be returned and `content` is empty; `reason` says why. `client_asserted`: assistant content the client supplied as conversation history; `content` shows what the model received but its authorship is not verified; never on user-role messages. `synthetic_marker`: a transcript marker the endpoint generated rather than content either party sent during the session. Both `client_asserted` and `synthetic_marker` can result from normal request or client processing, not only client modification. Callers should tolerate unrecognized `type` values.

One of the following:



ContentUnavailable object{ type: "content\_unavailable", reason }

The turn's content cannot be returned; `content` is empty.



type: "content\_unavailable"

defaultcontent\_unavailable

reason: string

Why this turn's content cannot be returned, e.g. `not_captured` (the content was not captured for compliance retrieval), `client_aborted` (the client closed the connection or cancelled the request before the response completed, so the response was not captured for this turn; any partial output already streamed to the client is not included; assistant-role turns only), `cmek_key_revoked` (the content is encrypted under the organization's customer-managed key and that key is unavailable), `retention_elapsed` (the content lies past the organization's retention boundary; on the placeholder standing in for every pre-boundary turn), or `oversize` (the message exceeds the server's per-message size bound even after per-block truncation). Callers should tolerate unrecognized values. `not_captured` is not proof that no record was stored: content withheld by the storage layer's fail-closed access policies carries the same reason and is deliberately indistinguishable from content that was never captured.



ClientAsserted object{ type: "client\_asserted" }

Assistant content the client supplied as conversation history
rather than produced by Claude during this session. `content` shows
what the model received but its authorship is not verified; this can
result from normal request or client processing, not only client
modification. Never on user-role messages.



type: "client\_asserted"

defaultclient\_asserted



SyntheticMarker object{ type: "synthetic\_marker" }

A transcript marker generated by the endpoint rather than sent by
either party during the session. Marker messages indicate that the
prompt history diverged from what was captured, that the request's
`system` field was present but is not shown, or that earlier turns
that a request re-sent as history were withheld because they cannot
be dated against the child organization's data-retention period
(only for organizations with a finite retention period; the request's
new user input after its last assistant turn is not affected). The
marker's text names the cause. Markers that report a mismatch with
captured history can result from normal request or client processing,
not only client modification.



type: "synthetic\_marker"

defaultsynthetic\_marker



role: "assistant" or "user"

Message role (`user` or `assistant`)

One of the following:

"assistant"

"user"

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fsessions%2Flocal%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
