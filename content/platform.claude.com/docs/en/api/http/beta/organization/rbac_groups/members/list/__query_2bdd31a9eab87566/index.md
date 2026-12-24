# List RBAC Group Members

List members of an RBAC Group.

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members/list).

List members of an RBAC Group.

The RBAC Groups API is available to Claude Enterprise organizations only.

##### Path parameters

rbac\_group\_id: string

ID of the RBAC Group.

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

data: array of [BetaRBACGroupMember](https://platform.claude.com/docs/en/api/http/beta/organization/rbac_groups/members?version=2023-06-01) { type: "rbac\_group\_member", created\_at, email, 3 more }



type: "rbac\_group\_member"

Object type.

For RBAC Group Members, this is always `"rbac_group_member"`.

defaultrbac\_group\_member



created\_at: string

RFC 3339 timestamp of when the User was added to the RBAC Group.

formatdate-time

email: string

Email of the User.

rbac\_group\_id: string

ID of the RBAC Group.

user\_id: string

ID of the User.



group\_id: string⁠Deprecated

Deprecated: use `rbac_group_id` instead. ID of the RBAC Group; always the same value as `rbac_group_id`.

Use `rbac_group_id` instead; `group_id` always has the same value.

has\_more: boolean

Indicates if there are more results in the requested page direction.

next\_page: string or null

Token to provide in as `page` in the subsequent request to retrieve the next page of data.

List RBAC Group Members

cURL

```
curl https://api.anthropic.com/v1/organizations/rbac_groups/$RBAC_GROUP_ID/members \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "created_at": "2024-10-30T23:58:27.427722Z",
      "email": "user@emaildomain.com",
      "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "type": "rbac_group_member",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    }
  ],
  "has_more": false,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19ncm91cF8wMSJ9"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "created_at": "2024-10-30T23:58:27.427722Z",
      "email": "user@emaildomain.com",
      "group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
      "type": "rbac_group_member",
      "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
    }
  ],
  "has_more": false,
  "next_page": "eyJjdXJzb3IiOiAicmJhY19ncm91cF8wMSJ9"
}
```

List RBAC Group Members/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frbac_groups%2Fmembers%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
