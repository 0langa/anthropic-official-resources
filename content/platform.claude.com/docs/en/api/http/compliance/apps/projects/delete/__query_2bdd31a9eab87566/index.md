

To enable the Compliance API, see the setup guide.

[Set up the Compliance API](https://platform.claude.com/docs/en/manage-claude/compliance-api-access)

# Delete project

Delete a project for compliance purposes.

DELETE/v1/compliance/apps/projects/{project\_id}

API versionAPI version: 2023-06-01



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/compliance/apps/projects/delete).

Delete a project for compliance purposes.

Hard-deletes the project and all its associated data including:

- All project documents and files
- All role assignments
- Knowledge base (if RAG is enabled)
- Sync sources

Project must have no attached chats - returns 409 if chats exist.

##### Path parameters

project\_id: string

The project ID, as the list endpoint returns it (e.g., claude\_proj\_abc123)

##### Headers



"anthropic-version": string

The version of the Claude API to use. Send an available version on every request. A request that sends any other value, including an empty one, returns a 400 error. This endpoint treats a request that omits this header as version `2023-06-01`; some other Compliance API endpoints return a 400 error instead.

See [API versions](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01) for the available versions.

"x-api-key": optional string

##### Returns



type: optional "claude\_project\_deleted"

Constant string confirming deletion.

defaultclaude\_project\_deleted

claude\_project\_id: string

The ID of the Claude project that was deleted



id: string⁠Deprecated

Use `claude_project_id` instead; it has the same value.

Use `claude_project_id` instead; `id` always has the same value.

Delete project

cURL

```
curl https://api.anthropic.com/v1/compliance/apps/projects/$PROJECT_ID \
    -X DELETE \
    -H 'anthropic-version: 2026-10-21' \
    -H "Authorization: Bearer $ANTHROPIC_COMPLIANCE_API_KEY"
```

Response 200



```
{
  "id": "id",
  "claude_project_id": "claude_project_id",
  "type": "claude_project_deleted"
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "claude_project_id": "claude_project_id",
  "type": "claude_project_deleted"
}
```

Delete project/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fcompliance%2Fapps%2Fprojects%2Fdelete+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
