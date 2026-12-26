

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Delete Code Artifact

Permanently deletes a Code Artifact and all its versions. This is a
destructive operation that cannot be undone. A 200 response means the
deletion is initiated and the Artifact is claimed; content removal
completes asynchronously.

DELETE/v1/compliance/apps/code/artifacts/{artifact\_id}

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/code/artifacts/delete).

Permanently deletes a Code Artifact and all its versions. This is a
destructive operation that cannot be undone. A 200 response means the
deletion is initiated and the Artifact is claimed; content removal
completes asynchronously.

Returns 404 for Artifacts that don't exist or belong to another parent
organization. Returns 404 on a repeated delete of an already-deleted
Artifact. Returns 403 with error code `deletion_not_allowed` in place of the 404
when the server cannot delete in every organization that the key reaches.

##### Path parameters

artifact\_id: string

The Artifact ID (tagged ID, e.g., cart\_abc123)

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns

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

Delete Code Artifact

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/code/artifacts/$ARTIFACT_ID \
    -X DELETE \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "code_artifact_id": "cart_xyz789",
  "id": "cart_xyz789",
  "type": "code_artifact_deleted"
}
```

##### Response examples

Response 200



```
{
  "code_artifact_id": "cart_xyz789",
  "id": "cart_xyz789",
  "type": "code_artifact_deleted"
}
```

Delete Code Artifact/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fcode%2Fartifacts%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
