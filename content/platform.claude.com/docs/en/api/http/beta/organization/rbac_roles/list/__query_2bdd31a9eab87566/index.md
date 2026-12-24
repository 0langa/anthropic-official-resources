# List RBAC Roles

List RBAC Roles in the organization.

GET/v1/organizations/rbac\_roles

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles/list).

List RBAC Roles in the organization.

The RBAC Roles API is available to Claude Enterprise organizations only.

##### Query parameters



limit: optional number

Number of items to return per page.

Defaults to `20`. Ranges from `1` to `1000`.

default20

minimum1

maximum1000

page: optional string

Optionally set to the `next_page` token from the previous response.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



data: array of [BetaRBACRole](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_roles?version=2023-06-01) { type: "rbac\_role", id, created\_at, 3 more }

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

has\_more: boolean

Indicates whether there are more results beyond this page.

next\_page: string or null

Opaque cursor for the next page. Pass as the `page` parameter on the next
request.

List RBAC Roles

cURL

```
curl https://api.anthropic.com/v1/organizations/rbac_roles \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "Project Editor",
      "name": "Project Editor",
      "type": "rbac_role",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "id": "rbac_role_016J8xVtKpDq3Wy9ZmN2hR4s",
      "created_at": "2024-10-30T23:58:27.427722Z",
      "display_name": "Project Editor",
      "name": "Project Editor",
      "type": "rbac_role",
      "updated_at": "2024-10-30T23:58:27.427722Z"
    }
  ],
  "has_more": true,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19yb2xlXzAxIn0"
}
```

List RBAC Roles/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frbac_roles%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
