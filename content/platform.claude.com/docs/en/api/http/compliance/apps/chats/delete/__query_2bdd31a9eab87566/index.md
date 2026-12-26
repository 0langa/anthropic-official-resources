

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Delete chat

Permanently deletes a chat and all associated messages and
files. This is a destructive operation that cannot be undone.

DELETE/v1/compliance/apps/chats/{claude\_chat\_id}

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/chats/delete).

Permanently deletes a chat and all associated messages and
files. This is a destructive operation that cannot be undone.

A chat's remote sessions are deleted first. If that deletion cannot be
confirmed, the request returns a 503 with error code
`chat_delete_remote_sessions_unconfirmed` and leaves the chat unchanged.
You can retry the request.

##### Path parameters

claude\_chat\_id: string

The chat ID (tagged ID, e.g., claude\_chat\_abc123)

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



type: optional "claude\_chat\_deleted"

Constant string confirming deletion

defaultclaude\_chat\_deleted

claude\_chat\_id: string

The ID of the Claude chat that was deleted



id: string⁠Deprecated

Use `claude_chat_id` instead; it has the same value.

Use `claude_chat_id` instead; `id` always has the same value.

Delete chat

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/chats/$CLAUDE_CHAT_ID \
    -X DELETE \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "claude_chat_id": "claude_chat_abc123",
  "id": "claude_chat_abc123",
  "type": "claude_chat_deleted"
}
```

##### Response examples

Response 200



```
{
  "claude_chat_id": "claude_chat_abc123",
  "id": "claude_chat_abc123",
  "type": "claude_chat_deleted"
}
```

Delete chat/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fchats%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
