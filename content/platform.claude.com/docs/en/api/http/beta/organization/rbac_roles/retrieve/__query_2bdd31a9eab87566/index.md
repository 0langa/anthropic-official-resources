# Get RBAC Role

Retrieve an RBAC Role by ID.

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/retrieve).

Retrieve an RBAC Role by ID.

The RBAC Roles API is available to Claude Enterprise organizations only.

##### Path parameters

rbac\_role\_id: string

ID of the RBAC Role.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



BetaRBACRole object{ type: "rbac\_role", id, created\_at, 3 more }



type: "rbac\_role"

Object type.

For RBAC Roles, this is always `"rbac_role"`.

defaultrbac\_role

id: string

ID of the RBAC Role.



created\_at: string

RFC 3339 datetime string indicating when the RBAC Role was created.

formatdate-time

display\_name: string

Name of the RBAC Role. For a role created by Anthropic, this name can differ from the label claude.ai shows, and Anthropic may change the name. To keep a lasting reference to a role, store its `id`.



updated\_at: string

RFC 3339 datetime string indicating when the RBAC Role was last updated.

formatdate-time



name: string⁠Deprecated

Deprecated: use `display_name` instead. Name of the RBAC Role; always the same value as `display_name`.

Use `display_name` instead; `name` always has the same value.

Get RBAC Role

cURL

```
curl https://api.anthropic.com/v1/organizations/rbac_roles/$RBAC_ROLE_ID \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "Project Editor",
  "name": "Project Editor",
  "type": "rbac_role",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

##### Response examples

Response 200



```
{
  "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
  "created_at": "2024-10-30T23:58:27.427722Z",
  "display_name": "Project Editor",
  "name": "Project Editor",
  "type": "rbac_role",
  "updated_at": "2024-10-30T23:58:27.427722Z"
}
```

Get RBAC Role/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frbac_roles%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
